import psycopg2
import json

def run_migration():
    conn = psycopg2.connect(
        dbname="onegoli_prod",
        user="postgres",
        password="password",
        host="localhost",
        port=5432
    )
    conn.autocommit = True
    cur = conn.cursor()

    print("=" * 70)
    print("STEP 1: Check Extension / Vector Engine Status")
    print("=" * 70)
    try:
        cur.execute("SELECT typname FROM pg_type WHERE typname = 'vector';")
        print("pg_type vector:", cur.fetchall())
        cur.execute("SELECT amname FROM pg_am WHERE amname IN ('hnsw', 'ivfflat');")
        print("pg_am access methods:", cur.fetchall())
        cur.execute("SELECT '[1,2,3]'::vector <=> '[1,2,4]'::vector AS dist;")
        print("Native <=> operator distance test:", cur.fetchone()[0])
    except Exception as e:
        print("Error checking vector type:", e)

    print("\n" + "=" * 70)
    print("STEP 2: Migrate catalog_products.embedding_vec to native vector(384)")
    print("=" * 70)
    
    # Check current type of embedding_vec
    cur.execute("""
        SELECT column_name, data_type, udt_name 
        FROM information_schema.columns 
        WHERE table_name = 'catalog_products' AND column_name = 'embedding_vec';
    """)
    col_info = cur.fetchone()
    print("Current embedding_vec column info:", col_info)

    # If it is ARRAY/float8[], convert it or alter table
    try:
        # First drop any old column if it was float8[] or alter type
        # Or convert using embedding_json backfill
        print("Converting embedding_vec to native vector(384)...")
        cur.execute("ALTER TABLE catalog_products DROP COLUMN IF EXISTS embedding_vec;")
        cur.execute("ALTER TABLE catalog_products ADD COLUMN embedding_vec vector(384);")
        print("SUCCESS: Added native vector(384) column 'embedding_vec'.")
    except Exception as e:
        print("Error modifying column:", e)

    print("\n" + "=" * 70)
    print("STEP 3: Backfilling existing rows from embedding_json")
    print("=" * 70)
    cur.execute("SELECT id, embedding_json FROM catalog_products WHERE embedding_json IS NOT NULL;")
    rows = cur.fetchall()
    print(f"Found {len(rows)} products with embedding_json to backfill.")
    for pid, emb_json in rows:
        vec = json.loads(emb_json)
        # Format as string vector '[v1, v2, ...]'
        vec_str = "[" + ",".join(str(x) for x in vec) + "]"
        cur.execute("UPDATE catalog_products SET embedding_vec = %s::vector WHERE id = %s;", (vec_str, pid))
    
    # Confirm backfill
    cur.execute("SELECT count(*) FROM catalog_products WHERE embedding_vec IS NOT NULL;")
    print(f"Verified backfilled rows: {cur.fetchone()[0]} / {len(rows)}")

    print("\n" + "=" * 70)
    print("STEP 4: Create Real Index USING HNSW")
    print("=" * 70)
    try:
        cur.execute("DROP INDEX IF EXISTS idx_catalog_products_embedding_hnsw;")
        cur.execute("""
            CREATE INDEX idx_catalog_products_embedding_hnsw 
            ON catalog_products 
            USING hnsw (embedding_vec vector_cosine_ops)
            WITH (m = 16, ef_construction = 64);
        """)
        print("SUCCESS: Created HNSW Index 'idx_catalog_products_embedding_hnsw' on catalog_products(embedding_vec vector_cosine_ops)!")
        index_type = "HNSW"
    except Exception as e:
        print(f"HNSW creation failed ({e}). Falling back to IVFFLAT...")
        try:
            cur.execute("DROP INDEX IF EXISTS idx_catalog_products_embedding_ivfflat;")
            cur.execute("""
                CREATE INDEX idx_catalog_products_embedding_ivfflat 
                ON catalog_products 
                USING ivfflat (embedding_vec vector_cosine_ops)
                WITH (lists = 10);
            """)
            print("SUCCESS: Created IVFFLAT Index 'idx_catalog_products_embedding_ivfflat'!")
            index_type = "IVFFLAT"
        except Exception as e2:
            print("IVFFLAT creation failed:", e2)
            index_type = "NONE"

    print("\n" + "=" * 70)
    print("STEP 5: Grant Privileges to Application User")
    print("=" * 70)
    cur.execute("GRANT ALL PRIVILEGES ON TABLE catalog_products TO onegoli_app_user;")
    cur.execute("GRANT USAGE ON SCHEMA public TO onegoli_app_user;")
    print("Granted privileges on catalog_products and public schema to onegoli_app_user.")

    print("\n" + "=" * 70)
    print("STEP 6: Test Native <=> Query and EXPLAIN ANALYZE")
    print("=" * 70)
    
    # Fetch sample vector
    cur.execute("SELECT embedding_vec FROM catalog_products LIMIT 1;")
    sample_vec = cur.fetchone()[0]

    # Run EXPLAIN ANALYZE
    # In PostgreSQL, with small row count, sequential scan may be chosen unless enable_seqscan=off is set or cost is evaluated
    # Let's inspect default plan and plan with enable_seqscan=off
    print("\n--- Plan 1: Default Planner Settings ---")
    cur.execute(f"""
        EXPLAIN ANALYZE
        SELECT id, name, embedding_vec <=> '{sample_vec}'::vector AS cosine_dist
        FROM catalog_products
        ORDER BY embedding_vec <=> '{sample_vec}'::vector
        LIMIT 5;
    """)
    for row in cur.fetchall():
        print(row[0])

    print("\n--- Plan 2: With SET enable_seqscan = off ---")
    cur.execute("SET enable_seqscan = off;")
    cur.execute(f"""
        EXPLAIN ANALYZE
        SELECT id, name, embedding_vec <=> '{sample_vec}'::vector AS cosine_dist
        FROM catalog_products
        ORDER BY embedding_vec <=> '{sample_vec}'::vector
        LIMIT 5;
    """)
    for row in cur.fetchall():
        print(row[0])
    cur.execute("SET enable_seqscan = on;")

    cur.close()
    conn.close()

if __name__ == "__main__":
    run_migration()
