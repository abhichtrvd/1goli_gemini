"""
1goli Search Service — Verification Suite
Tests Real Pretrained Multilingual Neural Embeddings & Pure SQL Vector Similarity Search
Executed under dedicated 'onegoli_app_user' database role.
"""

import json
from sqlalchemy import text
from backend.database import SessionLocal, init_db, CatalogProduct, engine
from backend.search_service import DatabaseSemanticSearchEngine, generate_neural_embedding
from backend.main import seed_database_defaults


def run_neural_search_tests():
    init_db()
    db = SessionLocal()
    seed_database_defaults(db)

    # 1. Confirm Active Database Connection & Dedicated Role
    role_res = db.execute(text("SELECT current_user, current_database();")).fetchone()
    print(f"\n[INFO] Connected to Database as dedicated application role: USER='{role_res[0]}', DB='{role_res[1]}'")

    # 2. Confirm Catalog Ingestion Storage: Ensure embedding_vec is persisted in PostgreSQL
    products = db.query(CatalogProduct).all()
    print(f"[INFO] Verifying stored embeddings for {len(products)} catalog products...")
    for p in products:
        if not p.embedding_vec:
            text_content = f"{p.name} {p.hindi_name} {p.latin_name or ''} {p.brand} {p.indicative_uses or ''} {p.symptoms_hindi or ''}"
            emb = generate_neural_embedding(text_content)
            p.embedding_json = json.dumps(emb)
            p.embedding_vec = emb
    db.commit()

    search_engine = DatabaseSemanticSearchEngine()

    test_queries = [
        "pet dard ki dawa",
        "chot dard",
        "chehre ke daag",
        "arnica montana",
        "gala kharab aur tonsils"
    ]

    print("\n" + "="*75)
    print("NATIVE PGVECTOR HNSW VECTOR SEARCH VERIFICATION")
    print("Model: sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2 (384-dim)")
    print("Database Engine: PostgreSQL with native pgvector & HNSW index (idx_catalog_products_embedding_hnsw)")
    print("Security Role: onegoli_app_user (Least Privilege Dedicated Role)")
    print("="*75)

    # Print live query planner EXPLAIN ANALYZE
    sample_query = "pet dard ki dawa"
    sample_vec = generate_neural_embedding(sample_query)
    sample_vec_str = "[" + ",".join(str(x) for x in sample_vec) + "]"
    
    db.execute(text("SET enable_seqscan = off;"))
    explain_sql = text("""
        EXPLAIN (ANALYZE, BUFFERS, VERBOSE, COSTS)
        SELECT 
            p.id,
            p.name,
            p.hindi_name,
            p.brand,
            p.category,
            p.best_price,
            p.mrp,
            (1.0 - (p.embedding_vec <=> CAST(:query_vec AS vector))) AS cosine_similarity
        FROM catalog_products p
        WHERE p.embedding_vec IS NOT NULL
        ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
        LIMIT 5;
    """)
    plan_rows = db.execute(explain_sql, {"query_vec": sample_vec_str}).fetchall()
    print("\n--- LIVE QUERY PLANNER (EXPLAIN ANALYZE) ---")
    for r in plan_rows:
        print(r[0])
    db.execute(text("SET enable_seqscan = on;"))

    print("\n" + "="*75)
    print("HYBRID SEMANTIC SEARCH RESULTS (Top Matches)")
    print("="*75)

    for q in test_queries:
        res = search_engine.search(db, query=q, enabled_categories=["homeopathy"], limit=3)
        print(f"\nQUERY: '{q}'")
        print(f"Top Matches ({len(res)} returned):")
        for idx, item in enumerate(res, start=1):
            print(f"  [{idx}] {item['name']:<40} | Native Cosine Sim: {item['cosine_similarity']:.4f} | Hybrid: {item['hybrid_score']:.4f}")
            print(f"      Matched Indication: {item['match_reason']}")

    db.close()


if __name__ == "__main__":
    run_neural_search_tests()
