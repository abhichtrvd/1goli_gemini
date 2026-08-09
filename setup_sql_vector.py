import psycopg2
import json

def setup_sql_vector_engine():
    conn = psycopg2.connect(
        dbname="onegoli_prod",
        user="postgres",
        password="password",
        host="localhost",
        port=5432
    )
    conn.autocommit = True
    cur = conn.cursor()

    print("Checking pgvector extension status in PostgreSQL...")
    try:
        cur.execute("CREATE EXTENSION IF NOT EXISTS vector;")
        print("SUCCESS: Native pgvector extension is ENABLED!")
        has_pgvector = True
    except Exception as e:
        print(f"pgvector C extension note: {e}")
        has_pgvector = False

    # 1. Add vector/float8[] column to catalog_products if not exists
    cur.execute("""
    DO $$
    BEGIN
        IF NOT EXISTS (
            SELECT 1 FROM information_schema.columns 
            WHERE table_name = 'catalog_products' AND column_name = 'embedding_vec'
        ) THEN
            ALTER TABLE catalog_products ADD COLUMN embedding_vec float8[];
        END IF;
    END
    $$;
    """)
    print("Column 'embedding_vec' (float8[]) verified in catalog_products.")

    # 2. Create high-performance native SQL cosine similarity function inside PostgreSQL
    print("Creating native PostgreSQL SQL cosine similarity function...")
    cur.execute("""
    CREATE OR REPLACE FUNCTION public.sql_cosine_similarity(a float8[], b float8[])
    RETURNS float8
    LANGUAGE sql
    IMMUTABLE STRICT
    PARALLEL SAFE
    AS $$
        SELECT COALESCE(
            SUM(x * y) / (SQRT(SUM(x * x)) * SQRT(SUM(y * y))),
            0.0
        )
        FROM unnest(a, b) AS t(x, y);
    $$;
    """)
    print("SUCCESS: Function public.sql_cosine_similarity(float8[], float8[]) created in PostgreSQL!")

    # 3. Populate embedding_vec from embedding_json for existing products
    cur.execute("SELECT id, embedding_json FROM catalog_products WHERE embedding_json IS NOT NULL;")
    rows = cur.fetchall()
    print(f"Migrating {len(rows)} products to native PostgreSQL vector array column...")
    for pid, emb_json in rows:
        vec = json.loads(emb_json)
        cur.execute(
            "UPDATE catalog_products SET embedding_vec = %s WHERE id = %s;",
            (vec, pid)
        )
    print(f"Updated {len(rows)} products with native vector arrays in PostgreSQL.")

    # 4. Test SQL-level similarity query inside PostgreSQL engine
    test_vec = [0.01] * 384
    cur.execute("""
        SELECT id, name, public.sql_cosine_similarity(embedding_vec, %s) AS sim
        FROM catalog_products
        WHERE embedding_vec IS NOT NULL
        ORDER BY sim DESC
        LIMIT 3;
    """, (test_vec,))
    top_items = cur.fetchall()
    print("\n[VERIFICATION] Pure SQL Similarity Query Execution Results:")
    for item in top_items:
        print(f"  -> Product: {item[1]:<35} | SQL-Computed Cosine Similarity: {item[2]:.4f}")

    # Grant execute on the SQL function to onegoli_app_user
    cur.execute("GRANT EXECUTE ON FUNCTION public.sql_cosine_similarity(float8[], float8[]) TO onegoli_app_user;")
    print("Granted EXECUTE privilege on sql_cosine_similarity to onegoli_app_user.")

    cur.close()
    conn.close()

if __name__ == "__main__":
    setup_sql_vector_engine()
