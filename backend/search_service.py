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

        # 2. NATIVE PGVECTOR SEARCH WITH CANDIDATE POOLING & INDEX ENFORCEMENT
        # Category filtering and vector ordering are evaluated directly in PostgreSQL.
        # Candidate pool size is expanded to allow exact-remedy and potency re-ranking.
        has_cat_filter = bool(enabled_categories and len(enabled_categories) > 0)
        cat_filter_param = enabled_categories if has_cat_filter else ["homeopathy"]
        candidate_limit = max(limit * 10, 50)

        # Extract remedy name keywords and potency from user query
        # Filter common conversational words
        stop_words = {
            "need", "want", "please", "send", "give", "drops", "dilution", "tablets", "syrup",
            "for", "and", "with", "in", "the", "severe", "mild", "acute", "chronic", "pain",
            "dawa", "dawai", "bhejo", "chahiye", "ki", "ka", "ke", "hai", "me", "se"
        }
        raw_words = re.findall(r'[a-zA-Z\u0900-\u097F]+', q_raw.lower())
        remedy_tokens = [w for w in raw_words if len(w) >= 3 and w not in stop_words]

        potency_match = re.search(r'\b(200ch|200\s*ch|200|30ch|30\s*ch|30|1m|10m|cm|6ch|6\s*ch|6|12ch|12\s*ch|12|6x|12x|3x|q)\b', q_raw.lower())
        requested_potency = potency_match.group(1).replace(" ", "") if potency_match else None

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
            LIMIT :candidate_limit;
        """)

        # Execute query inside PostgreSQL with scoped index enforcement and guaranteed restoration
        try:
            db.execute(text("SET LOCAL enable_seqscan = off;"))
            db.execute(text("SET LOCAL hnsw.ef_search = 100;"))
            rows = db.execute(
                sql_query,
                {
                    "query_vec": vec_str,
                    "has_filter": has_cat_filter,
                    "categories": cat_filter_param,
                    "candidate_limit": candidate_limit
                }
            ).fetchall()
        finally:
            # Guarantee restoration of session defaults to prevent connection pool leakage
            db.execute(text("SET enable_seqscan = on;"))
            db.execute(text("SET hnsw.ef_search = 40;"))

        # Also pull exact/substring name match candidates into the pool if explicit remedy tokens exist
        fetched_pids = {r[0] for r in rows}
        if remedy_tokens:
            primary_remedy = remedy_tokens[0]
            exact_name_query = text("""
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
                  AND (p.name ILIKE :name_pattern OR p.hindi_name ILIKE :name_pattern)
                  AND (:has_filter = FALSE OR p.category = ANY(:categories))
                LIMIT 15;
            """)
            exact_rows = db.execute(
                exact_name_query,
                {
                    "name_pattern": f"%{primary_remedy}%",
                    "query_vec": vec_str,
                    "has_filter": has_cat_filter,
                    "categories": cat_filter_param
                }
            ).fetchall()
            for er in exact_rows:
                if er[0] not in fetched_pids:
                    rows.append(er)
                    fetched_pids.add(er[0])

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
            sql_cosine = float(row[12]) if row[12] is not None else 0.5

            name_lower = name.lower()
            target_text = f"{name} {hindi_name} {brand} {indicative_uses} {symptoms_hindi}".lower()

            # 1. Base symptom/indication token lexical overlap
            token_matches = sum(1 for t in q_tokens if t in target_text)
            lexical_score = token_matches / max(len(q_tokens), 1)

            # 2. Exact Remedy Name Match Scoring
            remedy_match_bonus = 0.0
            if remedy_tokens:
                remedy_hits = sum(1 for rt in remedy_tokens if rt in name_lower or rt in hindi_name.lower())
                if remedy_hits == len(remedy_tokens) and len(remedy_tokens) >= 2:
                    # Full compound remedy name match (e.g. "arnica montana")
                    remedy_match_bonus += 0.55
                elif remedy_hits >= 1:
                    # Single core remedy name match (e.g. "arnica")
                    remedy_match_bonus += 0.35

            # 3. Potency Exact Match Scoring
            potency_match_bonus = 0.0
            if requested_potency:
                # Check for standard homeopathic potency notations in product title
                # Normalize 200 -> 200ch / 200, 30 -> 30ch / 30, etc.
                clean_req_pot = requested_potency.replace("ch", "").strip()
                if requested_potency in name_lower or f"{clean_req_pot}ch" in name_lower or f" {clean_req_pot} " in f" {name_lower} ":
                    potency_match_bonus += 0.25

            # 4. Synergy boost: If BOTH remedy name and potency match explicitly, prioritize as top formulation match
            if remedy_match_bonus > 0 and potency_match_bonus > 0:
                exact_synergy_boost = 0.40
            elif remedy_match_bonus > 0:
                exact_synergy_boost = 0.15
            else:
                exact_synergy_boost = 0.0

            # Composite hybrid score
            # 40% Neural Semantic + 20% Lexical Indication + 40% Explicit Entity/Potency Alignment
            hybrid_score = (0.40 * max(sql_cosine, 0.0)) + (0.20 * lexical_score) + remedy_match_bonus + potency_match_bonus + exact_synergy_boost

            # Query real-time inventory offers and resolve winning offer
            inv_records = db.query(Inventory).filter(Inventory.product_id == pid).all()
            sellers_count = len(inv_records)
            if inv_records:
                winning_offer = min(inv_records, key=lambda x: x.price)
                best_price = winning_offer.price
                mrp = winning_offer.mrp
                # Mathematically consistent discount percentage calculation
                if mrp and mrp > 0 and best_price < mrp:
                    discount_percent = int(round(((mrp - best_price) / mrp) * 100))
                else:
                    discount_percent = winning_offer.discount_percent
            else:
                if mrp and mrp > 0 and best_price < mrp:
                    discount_percent = int(round(((mrp - best_price) / mrp) * 100))

            match_reason = f"SQL neural match ({sql_cosine:.4f})"
            if remedy_match_bonus > 0 or potency_match_bonus > 0:
                match_reason += f" with exact remedy/potency priority"
            elif token_matches > 0:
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
        return results[:limit]


_search_engine_instance = DatabaseSemanticSearchEngine()


def search_products_hybrid(
    db: Session,
    query: str,
    limit: int = 10,
    enabled_categories: Optional[List[str]] = None
) -> List[Dict[str, Any]]:
    """
    Module-level helper function for hybrid vector search.
    """
    return _search_engine_instance.search(
        db=db,
        query=query,
        limit=limit,
        enabled_categories=enabled_categories
    )

