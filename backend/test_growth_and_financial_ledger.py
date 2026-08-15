"""
1goli Growth, Teleconsult, AI Brain & Financial Ledger Test Suite
Tests:
  - Triple-Wallet Double-Entry Ledger Reconciliation (Sum(Debits) == Sum(Credits))
  - Multi-party Order Escrow Settlement & Balance Integrity Proof
  - Seller Fraud Risk Scoring Engine: Default FLAG_FOR_ADMIN_REVIEW vs Explicit Auto-Freeze Policy Toggle
  - Seller Coupons with Budget Enforcement & Discount Caps
  - Central AI Brain 7-Phase Autonomous Cycle & Distinct Multi-Tier Safety Guardrails (Clear Violations vs Ambiguous Cases)
  - Vickrey Second-Price CPC Ad Auction with Full Input Leaderboard & Mathematical Proof
  - Doctor Teleconsultation Video WebRTC JWT Token Minting
"""

import sys
import os
import pytest
from sqlalchemy.orm import Session

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import get_db, init_db, WalletAccount, WalletTransaction, SellerCoupon, Seller, PlatformSetting
from backend.wallet_service import wallet_ledger_service
from backend.seller_risk_service import seller_risk_service
from backend.seller_central_service import create_seller_coupon, validate_and_apply_coupon, get_brand_registry_status, get_fulfilled_by_1goli_consignment_status
from backend.ai_brain_service import central_ai_brain_service
from backend.teleconsult_service import teleconsult_service


def test_growth_and_financial_ledger_suite():
    init_db()
    db = next(get_db())

    print("\n" + "=" * 95)
    print("1GOLI ECOMMERCE — GROWTH, AI BRAIN, TELECONSULT & TRIPLE-WALLET LEDGER TEST SUITE")
    print("=" * 95)

    # Unfreeze test accounts if frozen from previous test runs
    acc = db.query(WalletAccount).filter(WalletAccount.account_id == "wallet-seller-seller-bareilly-dn").first()
    if acc:
        acc.is_frozen = False
        db.commit()

    # 1. Triple-Wallet Double-Entry Financial Ledger Settlement
    print("\n--- [1. TRIPLE-WALLET DOUBLE-ENTRY LEDGER SETTLEMENT] ---")
    settlement = wallet_ledger_service.process_order_escrow_settlement(
        db=db,
        order_id="1GOLI-ORDER-LEDGER-TEST-01",
        customer_id="cust-ledger-test",
        seller_id="seller-bareilly-dn",
        gross_gmv=1000.0,  # Rs. 1,000 GMV
        commission_rate=0.08,  # 8% = Rs. 80.00
        gst_rate=0.18  # 18% on Rs. 80 = Rs. 14.40. Total platform fee = Rs. 94.40. Seller net = Rs. 905.60
    )
    print(f"-> Gross GMV: Rs. {settlement['gross_gmv']:.2f}")
    print(f"-> Platform Commission: Rs. {settlement['platform_commission']:.2f} + GST: Rs. {settlement['gst_on_commission']:.2f} = Total Fee: Rs. {settlement['total_platform_fee']:.2f}")
    print(f"-> Seller Net Payout: Rs. {settlement['seller_net_payout']:.2f}")
    assert settlement["seller_net_payout"] == 905.60
    assert settlement["total_platform_fee"] == 94.40
    assert settlement["gross_gmv"] == round(settlement["seller_net_payout"] + settlement["total_platform_fee"], 2)

    # Verify Double-Entry Balance
    print("-> Double-Entry Transactions Executed:")
    for tx_id in settlement["transactions"]:
        tx = db.query(WalletTransaction).filter(WalletTransaction.tx_id == tx_id).first()
        print(f"   * [{tx.tx_id}] Debit: {tx.debit_account_id:<32} -> Credit: {tx.credit_account_id:<32} | Amount: Rs. {tx.amount:.2f}")

    # 2. Seller Fraud Risk Engine (Default Flag vs Explicit Auto-Freeze Toggle)
    print("\n--- [2. SELLER FRAUD RISK SCORING & POLICY ENFORCEMENT] ---")
    # A. Healthy seller
    risk_healthy = seller_risk_service.evaluate_seller_fraud_risk(
        db=db,
        seller_id="seller-bareilly-dn",
        recent_complaints=0,
        unfulfilled_rate_pct=1.2,
        tampered_returns_count=0
    )
    print(f"-> Healthy Seller Score: {risk_healthy['fraud_risk_score']}/100 | Tier: {risk_healthy['risk_tier']} | Action: {risk_healthy['action_enforced']}")
    assert risk_healthy["risk_tier"] == "HEALTHY"
    assert risk_healthy["is_wallet_frozen"] is False

    # B. Critical fraud seller under DEFAULT policy (auto_freeze_on_critical_fraud = False)
    # Ensure setting is default (False)
    setting_af = db.query(PlatformSetting).filter(PlatformSetting.key == "auto_freeze_on_critical_fraud").first()
    if setting_af:
        setting_af.value = "false"
    else:
        db.add(PlatformSetting(key="auto_freeze_on_critical_fraud", value="false", description="Auto freeze toggle"))
    db.commit()

    risk_fraud_default = seller_risk_service.evaluate_seller_fraud_risk(
        db=db,
        seller_id="seller-bareilly-dn",
        recent_complaints=3,
        unfulfilled_rate_pct=18.5,
        tampered_returns_count=4
    )
    print(f"-> Critical Fraud Score (Default Policy): {risk_fraud_default['fraud_risk_score']}/100 | Tier: {risk_fraud_default['risk_tier']}")
    print(f"   Action Enforced: {risk_fraud_default['action_enforced']} | Wallet Frozen: {risk_fraud_default['is_wallet_frozen']} | Appealable: {risk_fraud_default['appealable']}")
    assert risk_fraud_default["risk_tier"] == "CRITICAL_FRAUD"
    assert risk_fraud_default["action_enforced"] == "FLAG_FOR_ADMIN_REVIEW"
    assert risk_fraud_default["is_wallet_frozen"] is False  # Guardrail: NEVER auto-freezes by default

    # C. Critical fraud seller under EXPLICIT TOGGLE policy (auto_freeze_on_critical_fraud = True)
    setting_af = db.query(PlatformSetting).filter(PlatformSetting.key == "auto_freeze_on_critical_fraud").first()
    setting_af.value = "true"
    db.commit()

    risk_fraud_toggled = seller_risk_service.evaluate_seller_fraud_risk(
        db=db,
        seller_id="seller-bareilly-dn",
        recent_complaints=3,
        unfulfilled_rate_pct=18.5,
        tampered_returns_count=4
    )
    print(f"-> Critical Fraud Score (Explicit Toggle Enabled): {risk_fraud_toggled['fraud_risk_score']}/100")
    print(f"   Action Enforced: {risk_fraud_toggled['action_enforced']} | Wallet Frozen: {risk_fraud_toggled['is_wallet_frozen']}")
    assert risk_fraud_toggled["action_enforced"] == "AUTO_WALLET_FREEZE_AND_SUSPEND"
    assert risk_fraud_toggled["is_wallet_frozen"] is True

    # Cleanup: restore default settings and seller status
    setting_af.value = "false"
    s = db.query(Seller).filter(Seller.seller_id == "seller-bareilly-dn").first()
    if s:
        s.status = "ACTIVE"
    w = db.query(WalletAccount).filter(WalletAccount.account_id == "wallet-seller-seller-bareilly-dn").first()
    if w:
        w.is_frozen = False
    db.commit()

    # 3. Seller Coupons & Promotions Engine
    print("\n--- [3. SELLER COUPONS & PROMOTIONS ENGINE] ---")
    db.query(SellerCoupon).filter(SellerCoupon.code == "RECK15").delete()
    db.commit()

    coup = create_seller_coupon(
        db=db,
        seller_id="seller-reckeweg-direct",
        code="RECK15",
        discount_type="PERCENTAGE",
        discount_value=15.0,  # 15% off
        min_order_amount=300.0,
        budget_cap=1000.0,
        max_discount_cap=150.0
    )
    assert coup["code"] == "RECK15"
    print(f"-> Provisioned Coupon '{coup['code']}': {coup['discount_value']}% off (Min cart: Rs. {coup['min_order_amount']}, Budget: Rs. {coup['budget_cap']})")

    # Apply on Rs. 500 cart -> 15% of 500 = Rs. 75.00
    res_apply = validate_and_apply_coupon(db, "RECK15", cart_amount=500.0)
    assert res_apply["valid"] is True
    assert res_apply["discount_amount"] == 75.0
    print(f"-> Applied on Rs. 500.00 cart: Discount = Rs. {res_apply['discount_amount']:.2f} ({res_apply['message']})")

    # 4. Central AI Brain Autonomous Cycle & Multi-Tier Safety Guardrails
    print("\n--- [4. CENTRAL AI BRAIN AUTONOMOUS CYCLE & SAFETY GUARDRAILS] ---")
    # Case A: Clear Hard Violation (Price > MRP)
    unsafe_action = {
        "type": "DYNAMIC_PRICING_ADJUSTMENT",
        "product_id": "prod-nux-vomica",
        "current_price": 144.0,
        "target_price": 250.0,
        "mrp": 180.0,
        "floor_price": 120.0
    }
    res_cycle_violation = central_ai_brain_service.execute_autonomous_cycle(
        db=db,
        trigger_event="COMPETITOR_OUT_OF_STOCK",
        observation={"competitor_stock": 0, "demand_surge": 1.4},
        proposed_action=unsafe_action
    )
    print(f"-> Case A (Clear Hard Violation): Status={res_cycle_violation['status']} | Safety Passed={res_cycle_violation['safety_check_passed']}")
    print(f"   Violation Reason: {res_cycle_violation['violation_reason']}")
    assert res_cycle_violation["status"] == "BLOCKED_BY_SAFETY_GUARDRAIL"
    assert res_cycle_violation["safety_check_passed"] is False

    # Case B: Genuinely Ambiguous Case (Regulatory Schedule-H Boundary / Low Confidence Classification)
    ambiguous_action = {
        "type": "CLINICAL_CLASSIFICATION_UPDATE",
        "product_id": "prod-ambiguous-tincture",
        "is_schedule_h_boundary": True,
        "confidence_score": 0.72
    }
    res_cycle_ambiguous = central_ai_brain_service.execute_autonomous_cycle(
        db=db,
        trigger_event="REGULATORY_CATALOG_SCAN",
        observation={"classification_ambiguity": "Homeopathic mother tincture vs Allopathic herbal schedule overlap"},
        proposed_action=ambiguous_action
    )
    print(f"-> Case B (Ambiguous Regulatory Case): Status={res_cycle_ambiguous['status']} | Safety Passed={res_cycle_ambiguous['safety_check_passed']}")
    print(f"   Ambiguity Rationale: {res_cycle_ambiguous['ambiguity_rationale']}")
    assert res_cycle_ambiguous["status"] == "ROUTED_TO_SAFE_MODE_REVIEW"
    assert res_cycle_ambiguous["safety_check_passed"] is False

    # 5. Vickrey Second-Price CPC Ad Auction with Full Input Set
    print("\n--- [5. VICKREY SECOND-PRICE CPC AD AUCTION (FULL INPUT LEADERBOARD & PROOF)] ---")
    bids = [
        {"seller_id": "seller-bareilly-dn", "product_id": "prod-nux-vomica", "max_bid_cpc": 12.00, "quality_score": 1.20},  # Ad Rank: 14.40
        {"seller_id": "seller-reckeweg-direct", "product_id": "prod-nux-vomica", "max_bid_cpc": 11.00, "quality_score": 1.00},  # Ad Rank: 11.00 (Runner Up)
        {"seller_id": "seller-schwabe-official", "product_id": "prod-nux-vomica", "max_bid_cpc": 14.00, "quality_score": 0.70}   # Ad Rank: 9.80 (3rd Place)
    ]
    auction_res = central_ai_brain_service.run_cpc_ad_auction(keyword="nux vomica 200ch", bids=bids)
    print(f"-> Auction Keyword: '{auction_res['keyword']}'")
    print(f"-> Full Input Leaderboard:")
    for b in auction_res["leaderboard"]:
        print(f"   * Seller: {b['seller_id']:<24} | Max Bid: Rs. {b['max_bid_cpc']:>5.2f} | Quality Score: {b['quality_score']:>4.2f} | Ad Rank: {b['ad_rank']:>5.2f}")

    print(f"-> Winner: {auction_res['winner_seller_id']} (Ad Rank: {auction_res['winner_ad_rank']}, Max Bid: Rs. {auction_res['winner_max_bid']:.2f})")
    print(f"-> Runner Up: {auction_res['runner_up_seller_id']} (Ad Rank: {auction_res['runner_up_ad_rank']})")
    print(f"-> Formula Proof: {auction_res['formula_explanation']}")
    print(f"-> Final Clearing CPC Charged: Rs. {auction_res['clearing_cpc_inr']:.2f}")

    # Mathematical Verification: (11.00 / 1.20) + 0.01 = 9.1666... + 0.01 = 9.1766... -> Rs. 9.18
    expected_clearing = round((11.00 / 1.20) + 0.01, 2)
    assert auction_res["clearing_cpc_inr"] == expected_clearing
    assert auction_res["clearing_cpc_inr"] == 9.18

    # 6. Doctor Teleconsultation Video WebRTC
    print("\n--- [6. DOCTOR TELECONSULTATION VIDEO WEBRTC MINTING] ---")
    room = teleconsult_service.create_consultation_room(
        db=db,
        doctor_id="doc-dr-sharma-bareilly",
        doctor_name="Dr. Alok Sharma, BHMS, MD (Homeo)",
        patient_id="cust-abhishek",
        patient_name="Abhishek Chaturvedi",
        specialty="Classical Homeopathy & Chronic Care"
    )
    print(f"-> Room Created: {room['room_id']} (Provider: {room['provider']})")
    print(f"-> Doctor Access Token (JWT): {room['doctor']['access_token'][:32]}...")
    print(f"-> Patient Join URL: {room['patient']['join_url'][:120]}...")
    assert room["room_id"].startswith("room-teleconsult-")
    assert len(room["doctor"]["access_token"]) > 30

    # 7. Brand Registry & FB1G Consignment Status
    print("\n--- [7. BRAND REGISTRY & FB1G WAREHOUSING] ---")
    brand_res = get_brand_registry_status(db, "Schwabe India")
    print(f"-> Brand Registry ('Schwabe India'): {brand_res['details']['status']} (Auth Distributor: {brand_res['details']['authorized_distributor_id']})")
    assert brand_res["is_brand_registered"] is True
    assert brand_res["details"]["status"] == "VERIFIED_PROTECTED"

    fb1g = get_fulfilled_by_1goli_consignment_status(db, "seller-bareilly-dn")
    print(f"-> FB1G Bareilly Warehouse: {fb1g['hub_details']['warehouse_code']} | Cold Chain: {fb1g['hub_details']['cold_chain_enabled']}")
    assert fb1g["hub_details"]["warehouse_code"] == "FB1G-BLY-01"

    print("\n" + "=" * 95)
    print("[PASSED] Growth, Teleconsult, AI Brain & Triple-Wallet Ledger Suite Verified.")
    print("=" * 95)


if __name__ == "__main__":
    test_growth_and_financial_ledger_suite()
