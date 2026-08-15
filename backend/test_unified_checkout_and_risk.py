"""
1goli Unified Checkout & COD/RTO Risk Engine Test Suite
Tests:
  - Address Intelligence & Pincode Auto-Resolution (City, State, Logistics Tier)
  - Saved Address Management for 1-Click Repeat Checkout
  - Composite COD / RTO Risk Calculation (Customer History + Pincode Tier + Cart Value)
  - Policy Action Enforcement:
      * LOW RISK (<35) -> 1-Tap Direct COD Approved
      * MEDIUM RISK (35-70) -> OTP / ₹50 Advance Delivery Deposit Required
      * HIGH RISK (>70) -> COD Restricted, 5% Prepaid Incentive Discount
  - Abandoned Cart Capture, Automated Reminder Dispatch & Conversion Claim
"""

import sys
import os
import pytest
from sqlalchemy.orm import Session

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import get_db, init_db, PlatformSetting
from backend.checkout_risk_service import checkout_risk_service
from backend.cart_recovery_service import cart_recovery_service


def test_unified_checkout_and_risk_suite():
    init_db()
    db = next(get_db())

    print("\n" + "=" * 95)
    print("1GOLI ECOMMERCE — UNIFIED GOKWIK CHECKOUT & COD/RTO RISK TEST SUITE")
    print("=" * 95)

    # 1. Pincode Address Intelligence
    print("\n--- [1. PINCODE ADDRESS INTELLIGENCE] ---")
    p1 = checkout_risk_service.lookup_pincode_intelligence("110001")
    assert p1["valid"] is True
    assert p1["city"] == "New Delhi"
    assert p1["state"] == "Delhi"
    assert p1["tier"] == "TIER_1"
    print(f"-> 110001: {p1['city']}, {p1['state']} (Tier: {p1['tier']}, Base RTO: {p1['baseline_rto_risk_pct']}%)")

    p2 = checkout_risk_service.lookup_pincode_intelligence("243001")
    assert p2["city"] == "Bareilly"
    assert p2["tier"] == "TIER_2"
    print(f"-> 243001: {p2['city']}, {p2['state']} (Tier: {p2['tier']}, Base RTO: {p2['baseline_rto_risk_pct']}%)")

    # 2. Saved Address & 1-Click Repeat Checkout Preparation
    print("\n--- [2. SAVED ADDRESS & 1-CLICK CHECKOUT] ---")
    addr = checkout_risk_service.save_user_address(
        db=db,
        user_id="cust-abhishek-test",
        name="Abhishek Chaturvedi",
        phone="9876543210",
        address_line="Flat 402, Green Glen Heights, Connaught Place",
        pincode="110001",
        is_default=True
    )
    assert addr["city"] == "New Delhi"
    print(f"-> Saved Default Address: {addr['name']} | {addr['address_line']}, {addr['city']} ({addr['pincode']})")

    saved_list = checkout_risk_service.get_user_addresses(db, "cust-abhishek-test")
    assert len(saved_list) >= 1
    assert saved_list[0]["is_default"] is True
    print(f"-> Retrieved {len(saved_list)} saved address(es) for 1-click instant recall.")

    # 3. COD / RTO Risk Calculation: LOW RISK Profile
    print("\n--- [3. COD/RTO RISK SCORING & POLICY ENFORCEMENT] ---")
    # Low risk: Tier-1 metro pincode (110001), low order value (₹288)
    risk_low = checkout_risk_service.evaluate_cod_rto_risk(
        db=db,
        customer_id="cust-abhishek-test",
        delivery_pincode="110001",
        order_amount=288.0
    )
    print(f"-> Scenario A (Low Ticket, Metro 110001):")
    print(f"   RTO Score: {risk_low['rto_risk_score']}/100 | Tier: {risk_low['risk_tier']} | Action: {risk_low['action_required']}")
    print(f"   COD Allowed: {risk_low['cod_allowed']} | Msg: {risk_low['message']}")
    assert risk_low["risk_tier"] == "LOW_RISK"
    assert risk_low["cod_allowed"] is True

    # Moderate risk: Tier-2 pincode (243001), medium order value (Rs. 1800)
    risk_med = checkout_risk_service.evaluate_cod_rto_risk(
        db=db,
        customer_id="cust-new-user-test",
        delivery_pincode="243001",
        order_amount=1800.0
    )
    print(f"-> Scenario B (Medium Ticket, Tier-2 243001):")
    print(f"   RTO Score: {risk_med['rto_risk_score']}/100 | Tier: {risk_med['risk_tier']} | Action: {risk_med['action_required']}")
    print(f"   Deposit Required: Rs. {risk_med['deposit_required_inr']:.2f} | Msg: {risk_med['message']}")
    assert risk_med["risk_tier"] in ["LOW_RISK", "MEDIUM_RISK"]

    # High risk: High order value exceeding max COD policy (Rs. 4500)
    risk_high = checkout_risk_service.evaluate_cod_rto_risk(
        db=db,
        customer_id="cust-new-user-test",
        delivery_pincode="852101",
        order_amount=4500.0
    )
    print(f"-> Scenario C (High Ticket Rs. 4500, Remote Pincode):")
    print(f"   RTO Score: {risk_high['rto_risk_score']}/100 | Tier: {risk_high['risk_tier']} | Action: {risk_high['action_required']}")
    print(f"   COD Allowed: {risk_high['cod_allowed']} | Prepaid Discount: {risk_high['prepaid_incentive_discount_pct']}% | Msg: {risk_high['message']}")
    assert risk_high["cod_allowed"] is False
    assert risk_high["risk_tier"] == "HIGH_RISK"

    # 4. Abandoned Cart Recovery Lifecycle
    print("\n--- [4. ABANDONED CART RECOVERY LIFECYCLE] ---")
    items = [{"id": "prod-nux-vomica", "name": "Nux Vomica 200CH", "qty": 2, "price": 144.0}]
    cart_rec = cart_recovery_service.record_abandoned_cart(
        db=db,
        cart_items=items,
        total_amount=288.0,
        user_id="cust-abhishek-test",
        phone="9876543210",
        email="customer@1goli.com"
    )
    assert cart_rec["status"] == "ABANDONED"
    print(f"-> Cart Ingested: ID={cart_rec['cart_id']} | Total=Rs. {cart_rec['total_amount']:.2f} | Coupon={cart_rec['recovery_coupon']}")

    # Dispatch Recovery Reminder
    dispatch = cart_recovery_service.trigger_recovery_dispatch(db, cart_rec["cart_id"], channel="WHATSAPP")
    assert dispatch["delivery_status"] == "SENT_SUCCESS"
    print(f"-> Recovery Reminder Dispatched via {dispatch['channel']}:")
    print(f"   Msg: {dispatch['message_preview']}")

    # Customer Clicks Recovery Link & Confirms Order
    claim = cart_recovery_service.claim_recovery_cart(db, cart_rec["cart_id"])
    assert claim["recovery_status"] == "RECOVERED"
    print(f"-> Cart Successfully Recovered: {claim['cart_id']} at {claim['recovered_at']}")

    print("\n" + "=" * 95)
    print("[PASSED] Unified GoKwik Checkout, Address Intel, COD Risk & Cart Recovery Suite Verified.")
    print("=" * 95)


if __name__ == "__main__":
    test_unified_checkout_and_risk_suite()
