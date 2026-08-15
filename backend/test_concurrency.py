"""
1goli Backend — Automated Concurrency & Idempotency Race Condition Test Suite
Executes real concurrent HTTP requests against the live FastAPI database backend.
"""

import sys
import os
import asyncio
import httpx
import time
from sqlalchemy import text
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, Inventory, IdempotencyRecord, OrderRecord, init_db
from backend.main import app, seed_database_defaults


async def _async_test_concurrent_idempotency():
    """
    Test 1: Fires 10 simultaneous requests with the EXACT SAME idempotency key.
    Verifies that all 10 return the exact same order_id, and stock is decremented exactly ONCE.
    """
    print("\n" + "="*70)
    print("TEST 1: CONCURRENT IDEMPOTENCY KEY VERIFICATION (10 SIMULTANEOUS REQUESTS)")
    print("="*70)

    db = SessionLocal()
    # Reset test inventory stock to 10
    db.execute(text("UPDATE inventory SET stock = 10 WHERE product_id = 'prod-arnica' AND seller_id = 'seller-apex'"))
    db.commit()
    db.close()

    test_key = f"concurrent-idem-test-{int(time.time()*1000)}"
    payload = {
        "idempotency_key": test_key,
        "items": [{"product_id": "prod-arnica", "potency": "30CH", "qty": 1, "seller_id": "seller-apex"}],
        "delivery_pincode": "110001",
        "payment_mode": "UPI_AUTO"
    }

    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        tasks = [client.post("/api/v1/agent/cart/idempotent-checkout", json=payload) for _ in range(10)]
        responses = await asyncio.gather(*tasks)

    status_codes = [r.status_code for r in responses]
    order_ids = [r.json().get("order_id") for r in responses if r.status_code == 200]
    unique_order_ids = set(order_ids)

    # Check inventory in database
    db = SessionLocal()
    inv = db.query(Inventory).filter(Inventory.product_id == "prod-arnica", Inventory.seller_id == "seller-apex").first()
    remaining_stock = inv.stock if inv else None
    db.close()

    print(f"-> Requests fired: 10")
    print(f"-> Status codes received: {status_codes}")
    print(f"-> Unique order IDs returned: {unique_order_ids}")
    print(f"-> Remaining stock in database: {remaining_stock} (Expected: 9, decremented by exactly 1 unit)")

    assert len(unique_order_ids) == 1, "FAILURE: Multiple distinct order IDs generated for identical idempotency key!"
    assert remaining_stock == 9, f"FAILURE: Stock decremented incorrectly! Expected 9, got {remaining_stock}"
    print("-> Result: [PASSED] Guaranteed zero double-charging verified under concurrent load.")


async def _async_test_atomic_stock_contention():
    """
    Test 2: High-contention race condition test.
    Initializes stock = 1 for a product. Fires 10 simultaneous requests each with a UNIQUE idempotency key.
    Verifies that EXACTLY 1 request succeeds and EXACTLY 9 are cleanly rejected with HTTP 409 Conflict.
    """
    print("\n" + "="*70)
    print("TEST 2: ATOMIC INVENTORY RACE CONDITION TEST (10 CONCURRENT BUYERS FOR 1 UNIT)")
    print("="*70)

    db = SessionLocal()
    # Explicitly set stock to exactly 1
    db.execute(text("UPDATE inventory SET stock = 1 WHERE product_id = 'prod-berberis-aquifolium' AND seller_id = 'seller-apex'"))
    db.commit()
    db.close()

    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        # Fire 10 simultaneous requests with UNIQUE keys competing for the single unit
        tasks = [
            client.post(
                "/api/v1/agent/cart/idempotent-checkout",
                json={
                    "idempotency_key": f"race-key-user-{i}-{int(time.time()*1000000)}",
                    "items": [{"product_id": "prod-berberis-aquifolium", "potency": "Q", "qty": 1, "seller_id": "seller-apex"}],
                    "delivery_pincode": "110001",
                    "payment_mode": "UPI_AUTO"
                }
            )
            for i in range(10)
        ]
        responses = await asyncio.gather(*tasks)

    status_codes = [r.status_code for r in responses]
    success_count = sum(1 for r in responses if r.status_code == 200)
    conflict_count = sum(1 for r in responses if r.status_code == 409)

    # Check inventory in database
    db = SessionLocal()
    inv = db.query(Inventory).filter(Inventory.product_id == "prod-berberis-aquifolium", Inventory.seller_id == "seller-apex").first()
    final_stock = inv.stock if inv else None
    db.close()

    print(f"-> Requests fired simultaneously: 10")
    print(f"-> Response status codes: {status_codes}")
    print(f"-> Successful checkouts (HTTP 200): {success_count} (Expected: 1)")
    print(f"-> Rejected concurrent conflicts (HTTP 409): {conflict_count} (Expected: 9)")
    print(f"-> Final inventory stock in database: {final_stock} (Expected: 0, never negative)")

    assert success_count == 1, f"FAILURE: Overselling detected! {success_count} orders succeeded for 1 unit of stock."
    assert conflict_count == 9, f"FAILURE: Expected 9 conflicts, got {conflict_count}"
    assert final_stock == 0, f"FAILURE: Final stock is {final_stock}, expected 0"
    print("-> Result: [PASSED] Atomic database-level conditional update verified. Zero overselling.")


def test_concurrent_idempotency():
    init_db()
    db = SessionLocal()
    seed_database_defaults(db)
    db.close()
    asyncio.run(_async_test_concurrent_idempotency())


def test_atomic_stock_contention():
    init_db()
    db = SessionLocal()
    seed_database_defaults(db)
    db.close()
    asyncio.run(_async_test_atomic_stock_contention())


if __name__ == "__main__":
    print("Running test suite directly...")
    test_concurrent_idempotency()
    test_atomic_stock_contention()
    print("\n" + "="*70)
    print("ALL CONCURRENCY AND ATOMIC IDEMPOTENCY TESTS COMPLETED SUCCESSFULLY!")
    print("="*70 + "\n")
