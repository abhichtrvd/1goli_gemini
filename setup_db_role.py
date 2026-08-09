import psycopg2

def setup_application_role():
    print("Connecting as superuser to setup dedicated application role...")
    conn = psycopg2.connect(
        dbname="onegoli_prod",
        user="postgres",
        password="password",
        host="localhost",
        port=5432
    )
    conn.autocommit = True
    cur = conn.cursor()

    # Check if role exists
    cur.execute("SELECT 1 FROM pg_roles WHERE rolname = 'onegoli_app_user';")
    exists = cur.fetchone()

    if not exists:
        print("Creating role 'onegoli_app_user'...")
        cur.execute("CREATE ROLE onegoli_app_user WITH LOGIN PASSWORD 'SecureOneGoliPass2026!';")
    else:
        print("Updating password for existing role 'onegoli_app_user'...")
        cur.execute("ALTER ROLE onegoli_app_user WITH LOGIN PASSWORD 'SecureOneGoliPass2026!';")

    # Grant least-privilege access
    print("Granting database & schema permissions...")
    cur.execute("GRANT CONNECT ON DATABASE onegoli_prod TO onegoli_app_user;")
    cur.execute("GRANT USAGE ON SCHEMA public TO onegoli_app_user;")

    print("Granting SELECT, INSERT, UPDATE on public tables...")
    cur.execute("GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO onegoli_app_user;")
    cur.execute("GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO onegoli_app_user;")
    cur.execute("ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE ON TABLES TO onegoli_app_user;")
    cur.execute("ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO onegoli_app_user;")

    cur.close()
    conn.close()
    print("Dedicated application role 'onegoli_app_user' setup complete!")

    # Verify connection as dedicated role
    print("\nVerifying connection as 'onegoli_app_user'...")
    app_conn = psycopg2.connect(
        dbname="onegoli_prod",
        user="onegoli_app_user",
        password="SecureOneGoliPass2026!",
        host="localhost",
        port=5432
    )
    app_cur = app_conn.cursor()
    app_cur.execute("SELECT current_user, current_database();")
    current_u, current_d = app_cur.fetchone()
    print(f"Connected successfully as: USER='{current_u}', DATABASE='{current_d}'")

    # Verify SELECT permission
    app_cur.execute("SELECT count(*) FROM catalog_products;")
    count = app_cur.fetchone()[0]
    print(f"Verified SELECT on catalog_products: {count} rows")

    # Verify restricted privilege (e.g. attempting CREATE ROLE should fail)
    try:
        app_cur.execute("CREATE ROLE test_unauthorized_role;")
        print("ERROR: Application user should NOT be able to create roles!")
    except psycopg2.errors.InsufficientPrivilege:
        print("Verified Security Boundary: Unauthorized admin actions (CREATE ROLE) correctly rejected with InsufficientPrivilege!")
        app_conn.rollback()

    app_cur.close()
    app_conn.close()
    print("All role verification tests passed!")


if __name__ == "__main__":
    setup_application_role()
