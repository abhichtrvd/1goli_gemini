"""
1goli Backend — True Multi-Process Parallel Concurrency & Race Condition Verification
Spawns independent OS worker processes with separate connection pools to verify ACID atomicity
under PostgreSQL MVCC multi-writer concurrency.
"""

import os
import sys
import time
import json
import asyncio
from typing import Dict, Any, List
import httpx
from concurrent.futures import ProcessPoolExecutor
from sqlalchemy import text
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, Inventory, PlatformSetting, init_db, engine, DATABASE_URL
from backend.main import app, seed_database_defaults


async def _async_checkout(idempotency_key: str, product_id: str, seller_id: str):
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        payload = {
            "idempotency_key": idempotency_key,
            "items": [{"product_id": product_id, "potency": "200CH", "qty": 1, "seller_id": seller_id}],
            "delivery_pincode": "110001",
            "payment_mode": "UPI_AUTO"
        }
        t0 = time.perf_counter()
        r = await client.post("/api/v1/agent/cart/idempotent-checkout", json=payload)
        elapsed_ms = (time.perf_counter() - t0) * 1000.0
        return r.status_code, r.json() if r.status_code in [200, 409] else r.text, elapsed_ms


def worker_checkout_task(worker_id: int, idempotency_key: str, product_id: str, seller_id: str) -> Dict[str, Any]:
    """
    Executed in a separate OS process with its own memory space and client connection.
    """
    pid = os.getpid()
    status_code, response, elapsed_ms = asyncio.run(_async_checkout(idempotency_key, product_id, seller_id))
    return {
        "worker_id": worker_id,
        "pid": pid,
        "status_code": status_code,
        "response": response,
        "elapsed_ms": round(elapsed_ms, 2)
    }


def run_multiprocess_tests():
    print("\n" + "="*75)
    print("RUNNING TRUE MULTI-PROCESS PARALLEL CONCURRENCY VERIFICATION")
    print(f"-> Active Database Engine: {engine.dialect.name.upper()} ({DATABASE_URL.split('@')[-1] if '@' in DATABASE_URL else DATABASE_URL})")
    print(f"-> Concurrency Model: {'PostgreSQL Multi-Version Concurrency Control (MVCC)' if 'postgres' in DATABASE_URL else 'SQLite WAL'}")
    print("="*75)

    init_db()
    db = SessionLocal()
    seed_database_defaults(db)

    # Enable multi-seller mode for explicit seller-level testing
    db.execute(text("UPDATE platform_settings SET value = 'true' WHERE key = 'multi_seller_mode_enabled'"))
    db.commit()

    # -------------------------------------------------------------
    # TEST 1: Multi-Process High-Contention Race Condition (10 OS Processes for 1 Unit)
    # -------------------------------------------------------------
    print("\n[TEST 1] High-Contention Inventory Race (10 Separate OS Processes Competing for 1 Unit)")
    
    # Initialize stock to exactly 1
    db.execute(text("UPDATE inventory SET stock = 1 WHERE product_id = 'prod-nux-vomica' AND seller_id = 'seller-reckeweg-direct'"))
    db.commit()
    db.close()

    futures = []
    with ProcessPoolExecutor(max_workers=10) as executor:
        for i in range(10):
            key = f"proc-race-key-{i}-{int(time.time()*1000000)}"
            f = executor.submit(worker_checkout_task, i, key, "prod-nux-vomica", "seller-reckeweg-direct")
            futures.append(f)

    results = [f.result() for f in futures]
    pids = sorted(list(set(r["pid"] for r in results)))
    status_codes = [r["status_code"] for r in results]
    success_count = sum(1 for r in results if r["status_code"] == 200)
    conflict_count = sum(1 for r in results if r["status_code"] == 409)

    # Check final stock in DB
    db = SessionLocal()
    inv = db.query(Inventory).filter(
        Inventory.product_id == "prod-nux-vomica",
        Inventory.seller_id == "seller-reckeweg-direct"
    ).first()
    final_stock = inv.stock if inv else None
    db.close()

    print(f"-> Active Worker Process PIDs involved ({len(pids)} distinct OS processes): {pids}")
    print(f"-> HTTP Status Codes: {status_codes}")
    print(f"-> Successful Checkouts (HTTP 200): {success_count} (Expected: 1)")
    print(f"-> Rejected Conflicts (HTTP 409): {conflict_count} (Expected: 9)")
    print(f"-> Final Stock in Database: {final_stock} (Expected: 0)")

    assert success_count == 1, f"Overselling detected! {success_count} orders succeeded for 1 unit of stock."
    assert conflict_count == 9, f"Expected 9 rejections, got {conflict_count}"
    assert final_stock == 0, f"Expected 0 stock, got {final_stock}"
    print("-> Result: [PASSED] Atomic UPDATE WHERE stock >= :qty verified under PostgreSQL MVCC concurrency.")

    # -------------------------------------------------------------
    # TEST 2: Multi-Process Idempotency Load (10 OS Processes with Same Key)
    # -------------------------------------------------------------
    print("\n[TEST 2] Multi-Process Parallel Idempotency (10 Separate OS Processes with Identical Key)")
    
    db = SessionLocal()
    # Reset starting stock to 10
    db.execute(text("UPDATE inventory SET stock = 10 WHERE product_id = 'prod-arnica' AND seller_id = 'seller-apex'"))
    db.commit()
    db.close()

    shared_key = f"shared-proc-idem-key-{int(time.time()*1000000)}"
    with ProcessPoolExecutor(max_workers=10) as executor:
        f_list = [
            executor.submit(worker_checkout_task, i, shared_key, "prod-arnica", "seller-apex")
            for i in range(10)
        ]
        idem_results = [f.result() for f in f_list]

    idem_pids = sorted(list(set(r["pid"] for r in idem_results)))
    idem_status_codes = [r["status_code"] for r in idem_results]
    order_ids = [r["response"].get("order_id") for r in idem_results if r["status_code"] == 200]
    unique_order_ids = set(order_ids)

    db = SessionLocal()
    inv_arnica = db.query(Inventory).filter(
        Inventory.product_id == "prod-arnica",
        Inventory.seller_id == "seller-apex"
    ).first()
    remaining_arnica_stock = inv_arnica.stock if inv_arnica else None

    # Reset multi-seller toggle back to default False (Safe state)
    db.execute(text("UPDATE platform_settings SET value = 'false' WHERE key = 'multi_seller_mode_enabled'"))
    db.commit()
    db.close()

    print(f"-> Active Worker Process PIDs involved ({len(idem_pids)} distinct OS processes): {idem_pids}")
    print(f"-> HTTP Status Codes: {idem_status_codes}")
    print(f"-> Unique Order IDs Returned: {unique_order_ids}")
    print(f"-> Remaining Stock in Database: {remaining_arnica_stock} (Expected: 9, decremented by exactly 1)")

    assert len(unique_order_ids) == 1, "Duplicate distinct orders created for identical key!"
    assert remaining_arnica_stock == 9, f"Stock decremented incorrectly: {remaining_arnica_stock}"
    print("-> Result: [PASSED] Guaranteed zero double-charging verified across independent OS processes on PostgreSQL.")

    print("\n" + "="*75)
    print("ALL POSTGRESQL MULTI-PROCESS CONCURRENCY TESTS PASSED SUCCESSFULLY!")
    print("="*75 + "\n")


if __name__ == "__main__":
    run_multiprocess_tests()
