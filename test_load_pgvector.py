import psycopg2
import os

def load_pgvector_sql():
    public_dir = r"C:\Users\Public\pgvector"
    os.makedirs(public_dir, exist_ok=True)
    public_dll = os.path.join(public_dir, "vector.dll")
    
    import shutil
    shutil.copyfile(r"pgvector_src\vector.dll", public_dll)
    os.system(f'icacls "{public_dir}" /grant "Everyone:(OI)(CI)RX" /t /q')

    dll_path = public_dll.replace("\\", "/")
    print(f"Public DLL Path: {dll_path}")
    assert os.path.exists(dll_path), f"DLL not found at {dll_path}"

    with open(r"pgvector_src\sql\vector.sql", "r", encoding="utf-8") as f:
        sql_content = f.read()

    # Strip the first two lines (\echo ...)
    lines = sql_content.splitlines()
    clean_lines = [l for l in lines if not l.startswith(r"\echo") and not l.startswith(r"\quit")]
    clean_sql = "\n".join(clean_lines)

    # Replace MODULE_PATHNAME with absolute DLL path
    clean_sql = clean_sql.replace("MODULE_PATHNAME", dll_path)

    conn = psycopg2.connect(
        dbname="onegoli_prod",
        user="postgres",
        password="password",
        host="localhost",
        port=5432
    )
    conn.autocommit = True
    cur = conn.cursor()

    print("Executing pgvector DDL definitions in onegoli_prod...")
    try:
        cur.execute(clean_sql)
        print("SUCCESS: pgvector type, functions, operators, and access methods created successfully in PostgreSQL!")
    except Exception as e:
        print("Error executing DDL:", e)

    # Verify vector type in PostgreSQL
    try:
        cur.execute("SELECT '[1,2,3]'::vector <=> '[1,2,4]'::vector AS cosine_dist;")
        res = cur.fetchone()[0]
        print(f"\n[VERIFICATION] Native <=> Cosine Distance Operator: {res:.6f}")
    except Exception as e:
        print("Error testing <=> operator:", e)

    cur.close()
    conn.close()

if __name__ == "__main__":
    load_pgvector_sql()
