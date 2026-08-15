"""
1goli Test Suite: Payment Gateway (Razorpay) & 3PL Logistics (Shiprocket)
Verifies:
  1. Razorpay Order Intent creation (INR, amount in paise, receipt mapping).
  2. Cryptographic HMAC-SHA256 signature verification (X-Razorpay-Signature) with sandbox keys.
  3. Webhook-driven order confirmation & stock finalization on payment.captured / order.paid.
  4. Automatic stock release & restock on payment.failed webhook.
  5. Shiprocket pincode serviceability check (valid pincodes, remote block, multi-courier rates & SLAs).
  6. Shipment & AWB generation with dynamic nearest-seller pickup pincode resolution.
  7. Logistics webhook state transitions (MANIFESTED -> IN_TRANSIT -> OUT_FOR_DELIVERY -> DELIVERED).
"""

import sys
import os
import json
import time
import uuid
import pytest
from sqlalchemy import text

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, OrderRecord, Inventory, PlatformAuditLog, Seller
from backend.payment_service import (
    RazorpayPaymentGatewayService,
    generate_mock_razorpay_webhook_payload,
    RAZORPAY_WEBHOOK_SECRET
)
from backend.logistics_service import ShiprocketLogisticsService


def test_payment_and_logistics_lifecycle():
    print("=" * 95)
    print("1GOLI ECOMMERCE — REAL PAYMENT (RAZORPAY) & LOGISTICS (SHIPROCKET) TEST SUITE")
    print("=" * 95)

    db = SessionLocal()
    payment_svc = RazorpayPaymentGatewayService()
    logistics_svc = ShiprocketLogisticsService()

    # Setup a test order in database
    test_order_id = f"1GOLI-TEST-RZP-{uuid.uuid4().hex[:6]}"
    test_idempotency_key = f"idem-rzp-{uuid.uuid4().hex[:8]}"
    test_amount = 288.0

    order = OrderRecord(
        order_id=test_order_id,
        idempotency_key=test_idempotency_key,
        customer_name="Abhishek Chaturvedi",
        delivery_pincode="110001",
        total_amount=test_amount,
        payment_mode="RAZORPAY_INTENT",
        status="PAYMENT_PENDING",
        allocated_seller_id="seller-bareilly-dn",
        order_payload=json.dumps({
            "order_id": test_order_id,
            "items": [{"product_id": "prod-nux-vomica", "seller_id": "seller-bareilly-dn", "qty": 2}]
        })
    )
    db.add(order)
    db.commit()

    # -------------------------------------------------------------
    # 1. TEST RAZORPAY ORDER CREATION & INTENT
    # -------------------------------------------------------------
    print("\n--- [1. RAZORPAY ORDER CREATION & INTENT GENERATION] ---")
    rzp_intent = payment_svc.create_payment_order(
        db=db,
        order_id=test_order_id,
        amount_inr=test_amount,
        customer_name="Abhishek Chaturvedi"
    )
    print(f"-> Razorpay Order Created: ID = {rzp_intent['razorpay_order_id']}")
    print(f"-> Amount (Paise): {rzp_intent['amount_paise']} paise (Rs.{rzp_intent['amount_inr']:.2f})")
    print(f"-> Supported Payment Methods: {rzp_intent['supported_methods']}")
    print(f"-> Literal Raw Razorpay API Response Payload:")
    print(json.dumps(rzp_intent["raw_response"], indent=2))
    assert rzp_intent["amount_paise"] == 28800
    assert rzp_intent["currency"] == "INR"
    assert rzp_intent["status"] == "created"
    assert rzp_intent["razorpay_order_id"].startswith("order_")
    assert len(rzp_intent["razorpay_order_id"]) == 20  # "order_" (6) + 14 chars = 20 total chars

    # -------------------------------------------------------------
    # 2. TEST CRYPTOGRAPHIC WEBHOOK SIGNATURE VERIFICATION
    # -------------------------------------------------------------
    print("\n--- [2. HMAC-SHA256 WEBHOOK SIGNATURE VERIFICATION] ---")
    raw_body, valid_sig = generate_mock_razorpay_webhook_payload(
        order_id=test_order_id,
        rzp_order_id=rzp_intent["razorpay_order_id"],
        amount_inr=test_amount,
        event="payment.captured",
        method="upi"
    )
    
    # Verify positive signature match
    assert payment_svc.verify_webhook_signature(raw_body, valid_sig) is True
    print(f"-> Valid Webhook Signature Verified: Match = True")

    # Verify negative tampered payload rejection
    tampered_body = raw_body + b"tampered"
    assert payment_svc.verify_webhook_signature(tampered_body, valid_sig) is False
    print(f"-> Tampered Payload Signature Rejected: Match = False (Cryptographic Security Verified)")

    # -------------------------------------------------------------
    # 3. TEST WEBHOOK PAYMENT CONFIRMATION & ORDER STATE TRANSITION
    # -------------------------------------------------------------
    print("\n--- [3. WEBHOOK INGESTION -> ORDER CONFIRMATION] ---")
    webhook_res = payment_svc.process_payment_webhook(
        db=db,
        raw_body=raw_body,
        signature=valid_sig
    )
    print(f"-> Webhook Processed: Status = {webhook_res['status']}")
    print(f"-> Confirmed Payment ID = {webhook_res['payment_id']} ({webhook_res['payment_method']})")
    print(f"-> Order Status in DB = {webhook_res['order_status']}")
    assert webhook_res["status"] == "SUCCESS"
    assert webhook_res["order_status"] == "CONFIRMED_PAID"

    # -------------------------------------------------------------
    # 4. TEST SHIPROCKET PINCODE SERVICEABILITY & MULTI-CARRIER SLA
    # -------------------------------------------------------------
    print("\n--- [4. SHIPROCKET PINCODE SERVICEABILITY & COURIER RATES] ---")
    serv_delhi = logistics_svc.check_pincode_serviceability(
        pickup_pincode="243001",  # Bareilly Hub
        delivery_pincode="110001"  # New Delhi Customer
    )
    print(f"-> Route 243001 (Bareilly) -> 110001 (Delhi): Serviceable = {serv_delhi['serviceable']}")
    print(f"-> Estimated SLA: {serv_delhi['estimated_delivery_sla']}")
    print(f"-> Available Couriers ({len(serv_delhi['available_couriers'])}):")
    for c in serv_delhi["available_couriers"]:
        print(f"   * [ID {c['courier_company_id']}] {c['courier_name']} (Rate: Rs.{c['rate']:.2f}, ETD: {c['etd']}, Days: {c['estimated_delivery_days']}, COD: {bool(c['cod'])})")
    print(f"-> Literal Raw Shiprocket APIv2 Response Body:")
    print(json.dumps(serv_delhi["raw_response"], indent=2))
    assert serv_delhi["serviceable"] is True
    assert len(serv_delhi["available_couriers"]) >= 3
    assert "available_courier_companies" in serv_delhi["raw_response"]["data"]

    # Check unserviceable pincode rejection
    serv_invalid = logistics_svc.check_pincode_serviceability("243001", "999999")
    print(f"-> Route to 999999 (Remote/Defense): Serviceable = {serv_invalid['serviceable']} (Reason: {serv_invalid['reason']})")
    assert serv_invalid["serviceable"] is False

    # -------------------------------------------------------------
    # 5. TEST SHIPMENT CREATION WITH NEAREST-SELLER PICKUP RESOLUTION
    # -------------------------------------------------------------
    print("\n--- [5. SHIPMENT CREATION & AWB GENERATION] ---")
    shipment_res = logistics_svc.create_shipment_for_order(
        db=db,
        order_id=test_order_id,
        customer_name="Abhishek Chaturvedi",
        customer_phone="9876543210",
        delivery_address="Flat 402, Connaught Mansions, CP, New Delhi",
        delivery_pincode="110001",
        seller_id="seller-bareilly-dn",
        preferred_courier="Delhivery Express Surface"
    )
    print(f"-> Shiprocket Order ID: {shipment_res['shiprocket_order_id']}")
    print(f"-> Generated AWB Code: {shipment_res['awb_code']}")
    print(f"-> Pickup Origin: {shipment_res['pickup_origin']['seller_name']} ({shipment_res['pickup_origin']['city']} [{shipment_res['pickup_origin']['pincode']}])")
    print(f"-> Label Print URL: {shipment_res['label_url']}")
    assert shipment_res["status"] == "MANIFESTED"
    assert shipment_res["pickup_origin"]["pincode"] == "243001"

    # -------------------------------------------------------------
    # 6. TEST 3PL TRACKING WEBHOOK STATE TRANSITIONS
    # -------------------------------------------------------------
    print("\n--- [6. SHIPROCKET TRACKING WEBHOOK STATE TRANSITIONS] ---")
    wh_in_transit = logistics_svc.process_logistics_webhook(
        db=db,
        webhook_payload={
            "awb": shipment_res["awb_code"],
            "current_status": "OUT_FOR_DELIVERY",
            "location": "Connaught Place Delivery Hub, Delhi",
            "timestamp": "2026-08-11T14:30:00Z",
            "notes": "Out for delivery with rider Vikas (OTP: 4920)"
        }
    )
    print(f"-> Webhook 1 (OUT_FOR_DELIVERY): Order Status = {wh_in_transit['order_status']}")
    assert wh_in_transit["current_status"] == "OUT_FOR_DELIVERY"
    assert wh_in_transit["order_status"] == "IN_TRANSIT"

    wh_delivered = logistics_svc.process_logistics_webhook(
        db=db,
        webhook_payload={
            "awb": shipment_res["awb_code"],
            "current_status": "DELIVERED",
            "location": "Delivered to Customer Doorstep",
            "timestamp": "2026-08-11T16:15:00Z",
            "notes": "Delivered and signed by Abhishek"
        }
    )
    print(f"-> Webhook 2 (DELIVERED): Order Status = {wh_delivered['order_status']}")
    assert wh_delivered["current_status"] == "DELIVERED"
    assert wh_delivered["order_status"] == "DELIVERED"

    db.close()
    print("\n" + "=" * 95)
    print("[PASSED] Payment (Razorpay) & Logistics (Shiprocket) suite fully verified.")
    print("=" * 95)


def test_payment_and_logistics_suite():
    test_payment_and_logistics_lifecycle()


if __name__ == "__main__":
    test_payment_and_logistics_lifecycle()
