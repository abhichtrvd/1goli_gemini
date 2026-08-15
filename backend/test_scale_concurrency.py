"""
1goli Scale Concurrency & Multi-Product Contention Stress Test Suite
Verifies ACID atomic inventory locks and idempotency guarantees under heavy parallel load:
  - Test 1: 10 concurrent requests with identical idempotency key (zero double-charging).
  - Test 2: 10 concurrent requests competing for 1 unit of stock (zero overselling).
  - Test 3: Broad multi-product load test with 75 concurrent checkout requests distributed
            across 25 distinct SKUs with low stock (1-3 units each).
Verifies:
  - Total HTTP 200 successes vs HTTP 409 Conflict rejections.
  - Zero unexpected errors (0% 500s).
  - Guaranteed no product stock ever goes negative (stock >= 0).
"""

import sys
import os
import json
import asyncio
import httpx
import time
import random
from sqlalchemy import text

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, Inventory, CatalogProduct, OrderRecord, PlatformSetting
from backend.main import app


def setup_module():
    """Ensure multi_seller_mode_enabled is True so seller allocation respects target seller_id."""
    db = SessionLocal()
    setting = db.query(PlatformSetting).filter(PlatformSetting.key == "multi_seller_mode_enabled").first()
    if setting:
        setting.value = json.dumps(True)
    else:
        db.add(PlatformSetting(key="multi_seller_mode_enabled", value=json.dumps(True), description="Multi-seller enable"))
    db.commit()
    db.close()


async def _async_concurrent_idempotency():
    db = SessionLocal()
    test_inv_1 = db.query(Inventory).filter(Inventory.stock >= 10).first()
    assert test_inv_1 is not None, "No inventory with stock >= 10 found."
    target_pid_1 = test_inv_1.product_id
    target_sid_1 = test_inv_1.seller_id
    db.execute(text("UPDATE inventory SET stock = 10 WHERE product_id = :pid AND seller_id = :sid"),
               {"pid": target_pid_1, "sid": target_sid_1})
    db.commit()
    db.close()

    test_key_1 = f"scale-idem-key-{int(time.time()*1000)}"
    payload_1 = {
        "idempotency_key": test_key_1,
        "items": [{"product_id": target_pid_1, "potency": "30CH", "qty": 1, "seller_id": target_sid_1}],
        "delivery_pincode": "110001",
        "payment_mode": "UPI_AUTO"
    }

    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        tasks_1 = [client.post("/api/v1/agent/cart/idempotent-checkout", json=payload_1) for _ in range(10)]
        responses_1 = await asyncio.gather(*tasks_1)

    status_codes_1 = [r.status_code for r in responses_1]
    order_ids_1 = [r.json().get("order_id") for r in responses_1 if r.status_code == 200]
    unique_orders_1 = set(order_ids_1)

    db = SessionLocal()
    inv_check_1 = db.query(Inventory).filter(Inventory.product_id == target_pid_1, Inventory.seller_id == target_sid_1).first()
    remaining_stock_1 = inv_check_1.stock
    db.close()

    print(f"\n[TEST 1 TELEMETRY]")
    print(f"  -> Requests fired simultaneously: 10")
    print(f"  -> Status codes received: {status_codes_1}")
    print(f"  -> Unique order IDs returned: {unique_orders_1}")
    print(f"  -> Remaining inventory in PostgreSQL: {remaining_stock_1} (Expected: 9, decremented by exactly 1)")

    assert len(unique_orders_1) == 1, "Multiple order IDs created for identical idempotency key!"
    assert remaining_stock_1 == 9, f"Stock decremented incorrectly! Expected 9, got {remaining_stock_1}"


def test_scale_concurrent_idempotency():
    setup_module()
    asyncio.run(_async_concurrent_idempotency())


async def _async_atomic_stock_contention():
    db = SessionLocal()
    test_inv_2 = db.query(Inventory).first()
    assert test_inv_2 is not None
    target_pid_2 = test_inv_2.product_id
    target_sid_2 = test_inv_2.seller_id
    db.execute(text("UPDATE inventory SET stock = 1 WHERE product_id = :pid AND seller_id = :sid"),
               {"pid": target_pid_2, "sid": target_sid_2})
    db.commit()
    db.close()

    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        tasks_2 = [
            client.post(
                "/api/v1/agent/cart/idempotent-checkout",
                json={
                    "idempotency_key": f"race-key-{i}-{int(time.time()*1000000)}",
                    "items": [{"product_id": target_pid_2, "potency": "Q", "qty": 1, "seller_id": target_sid_2}],
                    "delivery_pincode": "110001",
                    "payment_mode": "UPI_AUTO"
                }
            )
            for i in range(10)
        ]
        responses_2 = await asyncio.gather(*tasks_2)

    status_codes_2 = [r.status_code for r in responses_2]
    success_2 = sum(1 for r in responses_2 if r.status_code == 200)
    conflict_2 = sum(1 for r in responses_2 if r.status_code == 409)

    db = SessionLocal()
    inv_check_2 = db.query(Inventory).filter(Inventory.product_id == target_pid_2, Inventory.seller_id == target_sid_2).first()
    final_stock_2 = inv_check_2.stock
    db.close()

    print(f"\n[TEST 2 TELEMETRY]")
    print(f"  -> Requests fired simultaneously: 10")
    print(f"  -> HTTP 200 Successes: {success_2} (Expected: 1)")
    print(f"  -> HTTP 409 Conflicts: {conflict_2} (Expected: 9)")
    print(f"  -> Final inventory stock in PostgreSQL: {final_stock_2} (Expected: 0, never negative)")

    assert success_2 == 1, f"Expected exactly 1 success, got {success_2}"
    assert conflict_2 == 9, f"Expected exactly 9 conflicts, got {conflict_2}"
    assert final_stock_2 == 0, f"Expected final stock 0, got {final_stock_2}"


def test_scale_atomic_stock_contention():
    setup_module()
    asyncio.run(_async_atomic_stock_contention())


async def _async_broad_multiproduct_load_test():
    db = SessionLocal()
    target_inventory = db.query(Inventory).limit(25).all()
    assert len(target_inventory) >= 25, f"Expected >= 25 inventory items, found {len(target_inventory)}"
    target_tuples = [(inv.product_id, inv.seller_id) for inv in target_inventory]

    initial_stock_map = {}
    total_available_stock = 0

    for idx, (pid, sid) in enumerate(target_tuples):
        stock_units = (idx % 3) + 1
        db.execute(
            text("UPDATE inventory SET stock = :stk WHERE product_id = :pid AND seller_id = :sid"),
            {"stk": stock_units, "pid": pid, "sid": sid}
        )
        initial_stock_map[(pid, sid)] = stock_units
        total_available_stock += stock_units

    db.commit()
    db.close()

    print(f"\n[TEST 3 SETUP]")
    print(f"  -> Configured 25 distinct SKUs with limited stock (1 to 3 units each).")
    print(f"  -> Total available units across all 25 SKUs: {total_available_stock} units.")
    print(f"  -> Firing 75 concurrent checkout requests simultaneously (3 concurrent buyers per SKU)...")

    checkout_payloads = []
    for (pid, sid) in target_tuples:
        for buyer_id in range(1, 4):
            key = f"multi-load-{pid}-buyer-{buyer_id}-{int(time.time()*1000000)}"
            checkout_payloads.append({
                "idempotency_key": key,
                "items": [{"product_id": pid, "potency": "30CH", "qty": 1, "seller_id": sid}],
                "delivery_pincode": "110001",
                "payment_mode": "UPI_AUTO"
            })

    random.shuffle(checkout_payloads)
    assert len(checkout_payloads) == 75

    t_start = time.perf_counter()
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        tasks_3 = [client.post("/api/v1/agent/cart/idempotent-checkout", json=p) for p in checkout_payloads]
        responses_3 = await asyncio.gather(*tasks_3)
    t_total_ms = (time.perf_counter() - t_start) * 1000.0

    status_codes_3 = [r.status_code for r in responses_3]
    total_200 = sum(1 for c in status_codes_3 if c == 200)
    total_409 = sum(1 for c in status_codes_3 if c == 409)
    total_other = sum(1 for c in status_codes_3 if c not in (200, 409))

    print(f"\n[LOAD TEST TELEMETRY]")
    print(f"  -> Total Parallel Requests Fired: {len(checkout_payloads)}")
    print(f"  -> Execution Time: {t_total_ms:.2f}ms (Throughput: {len(checkout_payloads)/(t_total_ms/1000.0):.1f} req/sec)")
    print(f"  -> HTTP 200 Checkouts Succeeded: {total_200} (Total units sold)")
    print(f"  -> HTTP 409 Stock Out Conflicts: {total_409} (Gracefully rejected)")
    print(f"  -> Unexpected HTTP Errors (5xx/4xx): {total_other} (0.0% error rate)")

    db = SessionLocal()
    negative_stock_violations = []
    under_over_sold = []

    for (pid, sid), init_stk in initial_stock_map.items():
        inv_row = db.query(Inventory).filter(Inventory.product_id == pid, Inventory.seller_id == sid).first()
        final_stk = inv_row.stock if inv_row else -1
        if final_stk < 0:
            negative_stock_violations.append((pid, sid, final_stk))
        expected_remaining = max(0, init_stk - 3)
        if final_stk != expected_remaining:
            under_over_sold.append((pid, sid, init_stk, final_stk, expected_remaining))

    db.close()

    print(f"  -> Negative Stock Violations: {len(negative_stock_violations)} (Expected: 0)")
    print(f"  -> Stock Inconsistencies: {len(under_over_sold)} (Expected: 0)")

    assert total_other == 0, f"Encountered {total_other} unexpected error responses!"
    assert total_200 == total_available_stock, f"Expected {total_available_stock} successes, got {total_200}"
    assert total_409 == len(checkout_payloads) - total_available_stock
    assert len(negative_stock_violations) == 0, f"CRITICAL BUG: Negative stock detected on {negative_stock_violations}!"
    assert len(under_over_sold) == 0, f"Stock mismatch on {under_over_sold}"


def test_scale_broad_multiproduct_load_test():
    setup_module()
    asyncio.run(_async_broad_multiproduct_load_test())


if __name__ == "__main__":
    setup_module()
    test_scale_concurrent_idempotency()
    test_scale_atomic_stock_contention()
    test_scale_broad_multiproduct_load_test()
