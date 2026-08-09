"""
1goli Search Service — Pure SQL-Level Vector Similarity Search & Multilingual Embeddings
Powered by:
  - Embeddings: 'sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2' (384 dimensions)
  - Vector Execution: Native PostgreSQL SQL Engine (public.sql_cosine_similarity / pgvector <=>)
  - Security: Executed under dedicated 'onegoli_app_user' database role.

Catalog embeddings are generated ONCE at ingestion time and stored in the database.
Only the user query vector is generated live at request time.
"""

import json
import os
import re
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from sqlalchemy import text
from sentence_transformers import SentenceTransformer

from .database import CatalogProduct, Inventory

# Global singleton instance of pretrained neural model
_MODEL_NAME = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
_NEURAL_MODEL: Optional[SentenceTransformer] = None


def get_neural_embedding_model() -> SentenceTransformer:
    global _NEURAL_MODEL
    if _NEURAL_MODEL is None:
        try:
            _NEURAL_MODEL = SentenceTransformer(_MODEL_NAME)
        except Exception as e:
            # Fallback to local directory if offline/cached
            local_path = "models/all-MiniLM-L6-v2"
            if os.path.exists(local_path):
                _NEURAL_MODEL = SentenceTransformer(local_path)
            else:
                raise e
    return _NEURAL_MODEL


def generate_neural_embedding(text_content: str) -> List[float]:
    """
    Generates a genuine 384-dimensional continuous dense vector embedding from raw text
    using the pretrained multilingual transformer model with L2 normalization.
    """
    model = get_neural_embedding_model()
    # Normalize embeddings to unit sphere for direct dot-product / cosine distance
    vec = model.encode([text_content], normalize_embeddings=True)[0]
    return vec.tolist()


class DatabaseSemanticSearchEngine:
    """
    Production Hybrid Semantic Search Engine:
    Executes dense vector similarity 100% inside PostgreSQL SQL engine,
    combined with indication token scoring and inventory offer resolution.
    """

    def search(
        self,
        db: Session,
        query: str,
        pincode: str = "110001",
        enabled_categories: Optional[List[str]] = None,
        limit: int = 10
    ) -> List[Dict[str, Any]]:
        q_raw = query.strip()
        if not q_raw:
            return []

        # 1. LIVE EMBEDDING: Generate query embedding vector on the fly (384 floats)
        query_vector = generate_neural_embedding(q_raw)
        vec_str = "[" + ",".join(str(x) for x in query_vector) + "]"

        # 2. NATIVE PGVECTOR SEARCH: Executed with HNSW Index (<=> Cosine Distance)
        # Category filtering and vector ordering are evaluated directly in PostgreSQL
        has_cat_filter = bool(enabled_categories and len(enabled_categories) > 0)
        cat_filter_param = enabled_categories if has_cat_filter else ["homeopathy"]

        sql_query = text("""
            SELECT 
                p.id,
                p.name,
                p.hindi_name,
                p.brand,
                p.category,
                p.best_price,
                p.mrp,
                ROUND(((p.mrp - p.best_price) / NULLIF(p.mrp, 0) * 100)::numeric, 0) AS discount_percent,
                p.image,
                p.requires_prescription,
                p.indicative_uses,
                p.symptoms_hindi,
                (1.0 - (p.embedding_vec <=> CAST(:query_vec AS vector))) AS cosine_similarity
            FROM catalog_products p
            WHERE p.embedding_vec IS NOT NULL
              AND (:has_filter = FALSE OR p.category = ANY(:categories))
            ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
            LIMIT :limit;
        """)

        # Execute query inside PostgreSQL
        rows = db.execute(
            sql_query,
            {
                "query_vec": vec_str,
                "has_filter": has_cat_filter,
                "categories": cat_filter_param,
                "limit": limit
            }
        ).fetchall()

        if not rows:
            return []

        q_tokens = set(re.findall(r'\w+', q_raw.lower()))
        results = []

        for row in rows:
            pid = row[0]
            name = row[1]
            hindi_name = row[2]
            brand = row[3]
            category = row[4]
            best_price = row[5]
            mrp = row[6]
            discount_percent = row[7]
            image = row[8]
            requires_prescription = row[9]
            indicative_uses = row[10] or ""
            symptoms_hindi = row[11] or ""
            sql_cosine = float(row[12])

            # Compute symptom/indication keyword relevance
            target_text = f"{name} {hindi_name} {brand} {indicative_uses} {symptoms_hindi}".lower()
            token_matches = sum(1 for t in q_tokens if t in target_text)
            lexical_score = token_matches / max(len(q_tokens), 1)

            # Combined hybrid score (70% SQL Neural Semantic + 30% Indication Keyword match)
            hybrid_score = (0.7 * max(sql_cosine, 0.0)) + (0.3 * lexical_score)

            # Query real-time inventory offers
            inv_records = db.query(Inventory).filter(Inventory.product_id == pid).all()
            sellers_count = len(inv_records)
            if inv_records:
                best_price = min([i.price for i in inv_records])
                mrp = inv_records[0].mrp
                discount_percent = inv_records[0].discount_percent

            match_reason = f"SQL neural match ({sql_cosine:.4f})"
            if token_matches > 0:
                match_reason += f" with symptom/indication relevance"

            results.append({
                "product_id": pid,
                "name": name,
                "hindi_name": hindi_name,
                "brand": brand,
                "category": category,
                "best_price": best_price,
                "mrp": mrp,
                "discount_percent": discount_percent,
                "total_sellers": sellers_count,
                "cosine_similarity": round(sql_cosine, 4),
                "lexical_score": round(lexical_score, 4),
                "hybrid_score": round(hybrid_score, 4),
                "match_reason": match_reason,
                "image": image,
                "requires_prescription": requires_prescription
            })

        # Rank by hybrid score
        results.sort(key=lambda x: x["hybrid_score"], reverse=True)
        return results
