"""
1goli Backend — Automated Super Admin Platform Control & Compliance Test Suite
Verifies default safe states, strict seller lifecycle state machine, document gating,
Schedule H allopathic licensing, pharmacist-only prescription reviews, and immutable audit logs.
"""

import sys
import os
import json
import asyncio
import httpx
from sqlalchemy import text
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, PlatformSetting, PlatformAuditLog, Seller, SellerDocument, CatalogProduct, OrderPrescription, init_db
from backend.main import app, seed_database_defaults


async def run_admin_compliance_tests():
    print("\n" + "="*75)
    print("RUNNING SUPER ADMIN PLATFORM CONTROL & COMPLIANCE VERIFICATION")
    print("="*75)

    init_db()
    db = SessionLocal()
    seed_database_defaults(db)
    from backend.admin_service import DEFAULT_PLATFORM_SETTINGS
    for k, v in DEFAULT_PLATFORM_SETTINGS.items():
        s = db.query(PlatformSetting).filter(PlatformSetting.key == k).first()
        if s:
            s.value = json.dumps(v)
        else:
            db.add(PlatformSetting(key=k, value=json.dumps(v)))
    db.commit()
    db.close()

    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:

        # -----------------------------------------------------------------
        # TEST 1: Default Safe Platform Toggles Verification
        # -----------------------------------------------------------------
        print("\n[TEST 1] Verifying Default Safe Platform Configuration")
        r = await client.get("/api/v1/admin/settings")
        assert r.status_code == 200
        settings = r.json()
        print(f"-> Platform settings retrieved: {settings}")

        assert settings["multi_seller_mode_enabled"] is False, "Multi-seller mode must default to False"
        assert settings["nearest_seller_routing_enabled"] is False, "Nearest routing must default to False"
        assert settings["homeopathy_enabled"] is True, "Homeopathy must be True by default"
        assert settings["ayurvedic_enabled"] is False, "Ayurvedic must default to False"
        assert settings["allopathic_enabled"] is False, "Allopathic must default to False"
        assert settings["unani_enabled"] is False, "Unani must default to False"
        assert settings["siddha_enabled"] is False, "Siddha must default to False"
        assert settings["devices_enabled"] is False, "Devices must default to False"
        assert settings["otc_general_enabled"] is False, "OTC must default to False"
        assert settings["pharmacist_only_rx_review"] is False, "Pharmacist-only review must default to False"
        print("-> Result: [PASSED] All toggles confirmed in restricted/safe single-seller homeopathy default state.")

        # -----------------------------------------------------------------
        # TEST 2: Immutable Audit Log on Setting Update
        # -----------------------------------------------------------------
        print("\n[TEST 2] Verifying Audit Logging on Setting Update")
        r_update = await client.put(
            "/api/v1/admin/settings",
            json={
                "key": "ayurvedic_enabled",
                "value": True,
                "actor_id": "superadmin-abhic",
                "actor_role": "SUPER_ADMIN",
                "reason": "Expanding catalog to include certified classical Ayurvedic remedies"
            }
        )
        assert r_update.status_code == 200

        r_logs = await client.get("/api/v1/admin/audit-logs")
        logs = r_logs.json()
        latest_log = logs[0]
        print(f"-> Audit log written: Action='{latest_log['action_type']}', Entity='{latest_log['entity_id']}', Old='{latest_log['old_value']}', New='{latest_log['new_value']}', Actor='{latest_log['actor_id']}'")
        assert latest_log["entity_id"] == "ayurvedic_enabled"
        assert latest_log["actor_id"] == "superadmin-abhic"

        # Revert back to False
        await client.put("/api/v1/admin/settings", json={"key": "ayurvedic_enabled", "value": False})
        print("-> Result: [PASSED] Immutable audit log entry verified.")

        # -----------------------------------------------------------------
        # TEST 3: Strict Seller Lifecycle State Machine
        # -----------------------------------------------------------------
        print("\n[TEST 3] Verifying Strict Seller Lifecycle State Machine Transitions")
        
        # 3a. Active -> Hidden
        r1 = await client.post(
            "/api/v1/admin/sellers/seller-shanti-express/lifecycle",
            json={"target_state": "HIDDEN", "reason": "Temporary stock audit"}
        )
        assert r1.status_code == 200, f"Failed Active->Hidden: {r1.text}"
        print("-> Transition ACTIVE -> HIDDEN: Successful")

        # 3b. Hidden -> Suspended (requires reason)
        r2 = await client.post(
            "/api/v1/admin/sellers/seller-shanti-express/lifecycle",
            json={"target_state": "SUSPENDED", "reason": "Batch potency discrepancy reported by drug inspector"}
        )
        assert r2.status_code == 200, f"Failed Hidden->Suspended: {r2.text}"
        print("-> Transition HIDDEN -> SUSPENDED: Successful")

        # 3c. Suspended -> Active (Reinstatement)
        r3 = await client.post(
            "/api/v1/admin/sellers/seller-shanti-express/lifecycle",
            json={"target_state": "ACTIVE", "reason": "Certificate of batch purity re-verified by NABL lab"}
        )
        assert r3.status_code == 200, f"Failed Suspended->Active: {r3.text}"
        print("-> Transition SUSPENDED -> ACTIVE: Successful")

        # 3d. Active -> Deleted (ILLEGAL transition directly to DELETED)
        r_illegal = await client.post(
            "/api/v1/admin/sellers/seller-shanti-express/lifecycle",
            json={"target_state": "DELETED", "reason": "Attempting illegal direct deletion"}
        )
        assert r_illegal.status_code == 400, "Direct transition to DELETED must be rejected with HTTP 400!"
        print(f"-> Illegal Transition ACTIVE -> DELETED correctly blocked: {r_illegal.json()['detail']}")

        # 3e. Active -> Archived -> Deleted (LEGAL compliance deletion path)
        r4 = await client.post(
            "/api/v1/admin/sellers/seller-shanti-express/lifecycle",
            json={"target_state": "ARCHIVED", "reason": "Voluntary seller exit"}
        )
        assert r4.status_code == 200
        print("-> Transition ACTIVE -> ARCHIVED: Successful")

        r5 = await client.post(
            "/api/v1/admin/sellers/seller-shanti-express/lifecycle",
            json={"target_state": "DELETED", "reason": "Final soft-delete preserving historical compliance records"}
        )
        assert r5.status_code == 200
        print("-> Transition ARCHIVED -> DELETED: Successful")

        # Reset seller back to ACTIVE for subsequent tests
        db = SessionLocal()
        db.execute(text("UPDATE sellers SET status = 'ACTIVE' WHERE seller_id = 'seller-shanti-express'"))
        db.commit()
        db.close()
        print("-> Result: [PASSED] Strict state machine rules enforced and validated.")

        # -----------------------------------------------------------------
        # TEST 4: Category Permissions & Schedule H Allopathic Gating
        # -----------------------------------------------------------------
        print("\n[TEST 4] Verifying Per-Seller Category Permissions (Allopathic License Gating)")
        
        # Try approving Allopathic for a seller without verified drug license
        r_allo_fail = await client.post(
            "/api/v1/admin/permissions/grant",
            json={
                "seller_id": "seller-sbl-depot",
                "category": "allopathic",
                "status": "APPROVED",
                "reason": "Attempting to grant allopathic without drug license"
            }
        )
        assert r_allo_fail.status_code == 400, "Must block Allopathic category without verified drug license"
        print(f"-> Unlicensed Allopathic permission correctly blocked: {r_allo_fail.json()['detail']}")

        # Approve for a seller with verified retail drug license
        r_allo_ok = await client.post(
            "/api/v1/admin/permissions/grant",
            json={
                "seller_id": "seller-apex",
                "category": "allopathic",
                "status": "APPROVED",
                "supporting_document_ref": "doc-apex-dl",
                "reason": "Verified retail drug license DL-2024-HOM-001 on file"
            }
        )
        assert r_allo_ok.status_code == 200
        print("-> Licensed Allopathic permission successfully granted to verified pharmacy.")
        print("-> Result: [PASSED] Category permission compliance gate verified.")

        # -----------------------------------------------------------------
        # TEST 5: Prescription-Gated Dispatch & Pharmacist Role RBAC
        # -----------------------------------------------------------------
        print("\n[TEST 5] Verifying Prescription-Gated Dispatch & Pharmacist RBAC Gate")
        
        # 5a. Flag product as requiring prescription
        db = SessionLocal()
        db.execute(text("UPDATE catalog_products SET requires_prescription = true WHERE id = 'prod-r1-drops'"))
        db.commit()
        db.close()

        # 5b. Checkout creates PENDING_RX_REVIEW order
        r_checkout = await client.post(
            "/api/v1/agent/cart/idempotent-checkout",
            json={
                "idempotency_key": "rx-gated-test-key-1",
                "items": [{"product_id": "prod-r1-drops", "potency": "Standard", "qty": 1, "seller_id": "seller-reckeweg-direct"}],
                "delivery_pincode": "110001",
                "payment_mode": "UPI_AUTO",
                "prescription_url": "https://docs.1goli.internal/rx/sample-prescription.pdf"
            }
        )
        assert r_checkout.status_code == 200
        order_res = r_checkout.json()
        print(f"-> Order status for restricted drug: '{order_res['status']}', requires_rx={order_res['requires_rx_approval']}")
        assert order_res["status"] == "PENDING_RX_REVIEW"
        assert order_res["requires_rx_approval"] is True

        # 5c. Enable pharmacist_only_rx_review toggle
        await client.put("/api/v1/admin/settings", json={"key": "pharmacist_only_rx_review", "value": True})

        # 5d. General Admin attempts review -> BLOCKED with 403
        r_admin_review = await client.post(
            "/api/v1/admin/prescriptions/review",
            json={
                "prescription_id": f"rx-{order_res['order_id']}",
                "decision": "APPROVED",
                "reviewer_id": "admin-user-general",
                "reviewer_role": "admin",
                "reason": "Admin review attempt"
            }
        )
        assert r_admin_review.status_code == 403, "General admin must be forbidden when pharmacist_only is enabled"
        print(f"-> General admin review correctly rejected with 403: {r_admin_review.json()['detail']}")

        # 5e. Certified Pharmacist reviews -> SUCCESS
        r_pharm_review = await client.post(
            "/api/v1/admin/prescriptions/review",
            json={
                "prescription_id": f"rx-{order_res['order_id']}",
                "decision": "APPROVED",
                "reviewer_id": "pharm-dr-gupta",
                "reviewer_role": "pharmacist",
                "reason": "Prescription verified by registered pharmacist (Reg #DL-PHARM-8821)"
            }
        )
        assert r_pharm_review.status_code == 200
        review_data = r_pharm_review.json()
        print(f"-> Pharmacist review successful. Order moved to: '{review_data['order_status']}'")
        assert review_data["order_status"] == "CONFIRMED_ATOMIC"

        # Reset toggles and product flag
        await client.put("/api/v1/admin/settings", json={"key": "pharmacist_only_rx_review", "value": False})
        db = SessionLocal()
        db.execute(text("UPDATE catalog_products SET requires_prescription = false WHERE id = 'prod-r1-drops'"))
        db.commit()
        db.close()
        print("-> Result: [PASSED] Prescription-gated dispatch and RBAC reviewer gating verified.")

        # -----------------------------------------------------------------
        # TEST 6: Nearest-Seller Auto-Routing (B4)
        # -----------------------------------------------------------------
        print("\n[TEST 6] Verifying Nearest-Seller Auto-Routing Algorithm")
        await client.put("/api/v1/admin/settings", json={"key": "multi_seller_mode_enabled", "value": True})
        await client.put("/api/v1/admin/settings", json={"key": "nearest_seller_routing_enabled", "value": True})

        r_route = await client.post(
            "/api/v1/agent/cart/idempotent-checkout",
            json={
                "idempotency_key": "nearest-route-test-key-1",
                "items": [{"product_id": "prod-arnica", "potency": "30CH", "qty": 1}],
                "delivery_pincode": "110016",  # South Delhi (closest to Shanti Medicos 110016)
                "payment_mode": "UPI_AUTO"
            }
        )
        assert r_route.status_code == 200
        route_res = r_route.json()
        print(f"-> Customer Pincode: 110016 | Allocated Seller: '{route_res['allocated_seller_name']}' (ID: {route_res['allocated_seller_id']})")
        assert route_res["allocated_seller_id"] == "seller-shanti-express"

        # Reset toggles back to default False
        await client.put("/api/v1/admin/settings", json={"key": "multi_seller_mode_enabled", "value": False})
        await client.put("/api/v1/admin/settings", json={"key": "nearest_seller_routing_enabled", "value": False})
        print("-> Result: [PASSED] Nearest-seller auto-routing with confirmed stock verified.")

    print("\n" + "="*75)
    print("ALL SUPER ADMIN PLATFORM CONTROL & COMPLIANCE TESTS PASSED!")
    print("="*75 + "\n")


def test_super_admin_compliance():
    asyncio.run(run_admin_compliance_tests())


if __name__ == "__main__":
    test_super_admin_compliance()
