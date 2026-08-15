"""
1goli Scale Buy Box Window-Function Query Benchmark
Measures query planning and execution performance for the single set-based PostgreSQL
window function query across ~2,880 catalog products and 8,000+ multi-seller inventory rows.
"""

import sys
import os
import time
from sqlalchemy import text

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, Seller, Inventory, CatalogProduct
from backend.seller_central_service import calculate_seller_buy_box_metrics


def test_scale_buy_box_window_query():
    print("=" * 80)
    print("SCALE BUY BOX WIN RATE BENCHMARK (PostgreSQL Window Function Query)")
    print("=" * 80)

    db = SessionLocal()

    total_products = db.query(CatalogProduct).count()
    total_inv = db.query(Inventory).count()
    total_sellers = db.query(Seller).count()
    active_sellers = db.query(Seller).filter(Seller.status == "ACTIVE").count()

    print(f"-> Database Context: {total_products} Products | {total_inv} Inventory Listings | {active_sellers} Active Sellers")

    # 1. EXPLAIN (ANALYZE, BUFFERS) for the Single Window Function Query
    target_seller_id = "seller-bareilly-dn"
    seller = db.query(Seller).filter(Seller.seller_id == target_seller_id).first()
    assert seller is not None

    print("\n" + "-" * 80)
    print(f"EXPLAIN (ANALYZE, BUFFERS) — SET-BASED WINDOW FUNCTION BUY BOX QUERY FOR '{target_seller_id}'")
    print("-" * 80)

    explain_sql = text("""
        EXPLAIN (ANALYZE, BUFFERS, VERBOSE, COSTS)
        WITH active_offers AS (
            SELECT 
                inv.product_id,
                inv.seller_id,
                inv.price,
                inv.stock,
                s.seller_name,
                COALESCE(s.authenticity_score, 0.0) AS authenticity_score,
                ROW_NUMBER() OVER (
                    PARTITION BY inv.product_id 
                    ORDER BY inv.price ASC, COALESCE(s.authenticity_score, 0.0) DESC
                ) AS rank_in_sku,
                COUNT(*) OVER (PARTITION BY inv.product_id) AS competing_count
            FROM inventory inv
            JOIN sellers s ON inv.seller_id = s.seller_id
            WHERE inv.stock > 0 AND s.status = 'ACTIVE'
        ),
        winning_offers AS (
            SELECT 
                product_id,
                seller_id AS winning_seller_id,
                seller_name AS winning_seller_name,
                price AS winning_price
            FROM active_offers
            WHERE rank_in_sku = 1
        ),
        seller_skus AS (
            SELECT 
                my_inv.product_id,
                COALESCE(p.name, my_inv.product_id) AS product_name,
                my_inv.price AS seller_price,
                my_inv.stock AS seller_stock,
                COALESCE(w.winning_seller_id, my_inv.seller_id) AS winning_seller_id,
                COALESCE(w.winning_seller_name, :seller_name) AS winning_seller_name,
                COALESCE(w.winning_price, my_inv.price) AS winning_price,
                (CASE 
                    WHEN w.winning_seller_id = :seller_id THEN TRUE 
                    WHEN w.winning_seller_id IS NULL AND my_inv.stock > 0 THEN TRUE 
                    ELSE FALSE 
                 END) AS is_buy_box_winner,
                COALESCE(ao.competing_count, 1) AS competing_sellers_count
            FROM inventory my_inv
            LEFT JOIN catalog_products p ON my_inv.product_id = p.id
            LEFT JOIN winning_offers w ON my_inv.product_id = w.product_id
            LEFT JOIN active_offers ao ON my_inv.product_id = ao.product_id AND my_inv.seller_id = ao.seller_id
            WHERE my_inv.seller_id = :seller_id
        )
        SELECT 
            product_id,
            product_name,
            seller_price,
            seller_stock,
            winning_seller_id,
            winning_seller_name,
            winning_price,
            is_buy_box_winner,
            competing_sellers_count
        FROM seller_skus
        ORDER BY product_id ASC;
    """)

    plan_rows = db.execute(explain_sql, {
        "seller_id": target_seller_id,
        "seller_name": seller.seller_name
    }).fetchall()

    for r in plan_rows:
        print(r[0])

    # 2. Benchmark Multiple Active Sellers across the Scale Database
    print("\n" + "-" * 80)
    print("SELLER CENTRAL DASHBOARD BUY BOX TELEMETRY AT SCALE")
    print("-" * 80)
    print(f"{'Seller ID':<25} | {'City':<12} | {'Listed SKUs':<12} | {'Won SKUs':<10} | {'Win Rate':<10} | {'Query Latency':<14}")
    print("-" * 80)

    test_sellers = [
        "seller-bareilly-dn",
        "seller-apex",
        "seller-mumbai-central",
        "seller-kolkata-hahnemann",
        "seller-bengaluru-bio",
        "seller-hyderabad-deccan"
    ]

    for sid in test_sellers:
        s_obj = db.query(Seller).filter(Seller.seller_id == sid).first()
        if not s_obj:
            continue
        
        t0 = time.perf_counter()
        metrics = calculate_seller_buy_box_metrics(sid, db)
        lat_ms = (time.perf_counter() - t0) * 1000.0

        print(f"{sid:<25} | {s_obj.city:<12} | {metrics['total_listed_skus']:<12} | {metrics['buy_box_won_skus']:<10} | {metrics['buy_box_win_rate']:>5.1f}%    | {lat_ms:>7.2f} ms")

    db.close()
    print("\n" + "=" * 80)
    print("[RESULT] Single window-function query Buy Box benchmark at scale complete.")
    print("=" * 80)


if __name__ == "__main__":
    test_scale_buy_box_window_query()
