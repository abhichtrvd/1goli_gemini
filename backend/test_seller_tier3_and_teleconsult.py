"""
1goli Ecommerce — Seller Central Tier 3 & Doctor Teleconsultation Verification Suite
Covers:
1. FB1G Bareilly Central Depot Inbound ASN Creation & Warehouse QC Stocking
2. Automated FEFO Expiry Clearance & Velocity Bundling Campaign Engine
3. B2B Wholesale Bulk Sourcing Marketplace & Escrow-Locked Purchase Orders
4. Doctor Teleconsultation WebRTC Room Provisioning, Digital Rx Issuance & 1-Click Cart Conversion
"""

import os
import sys
import json
import time

if sys.platform.startswith("win"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.database import (
    SessionLocal,
    init_db,
    Seller,
    Inventory,
    FB1GShipmentASN,
    FEFOLiquidationCampaign,
    B2BBulkListing,
    B2BBulkPurchaseOrder,
    TeleconsultationBooking,
    DoctorPrescription,
    PlatformAuditLog
)
from backend.seller_central_service import (
    create_fb1g_inbound_asn,
    receive_and_qc_fb1g_asn,
    generate_fefo_liquidation_recommendations,
    create_fefo_liquidation_campaign,
    get_b2b_wholesale_listings,
    create_b2b_bulk_po
)
from backend.teleconsult_service import teleconsult_service


def run_tier3_and_teleconsult_verification():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("VERIFICATION 1: FULFILLED-BY-1GOLI (FB1G) BAREILLY INBOUND ASN & WAREHOUSE QC")
    print("=" * 95)

    seller_id = "seller-bareilly-dn"
    asn_payload = {
        "items": [
            {"sku_id": "sku-reckeweg-r1", "batch_no": "REC-2024-B101", "expiry_date": "2027-06-30", "quantity": 100, "price": 235.0},
            {"sku_id": "sku-schwabe-arnica-30", "batch_no": "SCH-2024-A302", "expiry_date": "2028-01-31", "quantity": 150, "price": 95.0}
        ],
        "tracking_awb": "BLUEDART-EXP-9920141"
    }

    # 1. Create Inbound ASN
    asn_res = create_fb1g_inbound_asn(db, seller_id, asn_payload)
    print(f"-> Created Inbound ASN: {asn_res['asn_id']}")
    print(f"   • Destination Hub: {asn_res['destination_hub']} (Bareilly Apex Depot)")
    print(f"   • Total Consignment Units: {asn_res['total_units']}")
    print(f"   • Tracking AWB: {asn_res['tracking_awb']}")
    print(f"   • Initial Status: {asn_res['status']}")
    assert asn_res["total_units"] == 250
    assert asn_res["status"] == "IN_TRANSIT"

    # 2. Warehouse QC Check-in & Stocking
    qc_res = receive_and_qc_fb1g_asn(
        db=db,
        asn_id=asn_res["asn_id"],
        qc_inspector_id="qc-inspector-sharma-bly",
        passed_units=248,
        rejected_units=2,
        notes="2 bottles damaged in transit; 248 units passed barcode & seal verification."
    )
    print(f"\n-> Warehouse Inbound QC Completed:")
    print(f"   • Status: {qc_res['status']}")
    print(f"   • QC Passed Units: {qc_res['qc_passed_units']}")
    print(f"   • QC Rejected Units: {qc_res['qc_rejected_units']}")
    print(f"   • Inspector Notes: {qc_res['qc_notes']}")
    assert qc_res["status"] == "STOCKED"
    assert qc_res["qc_passed_units"] == 248

    print("\n[PASSED] Verification 1: FB1G Inbound ASN & Warehouse QC Lifecycle Complete.")

    print("\n" + "=" * 95)
    print("VERIFICATION 2: AUTOMATED FEFO BATCH EXPIRY CLEARANCE & BUNDLE PLANNER")
    print("=" * 95)

    # 1. Generate Recommendations
    recs = generate_fefo_liquidation_recommendations(db, seller_id)
    print(f"-> Generated {len(recs)} FEFO Clearance Recommendations:")
    for i, r in enumerate(recs[:3]):
        print(f"   {i+1}. SKU: {r['sku_id']} | Batch: {r['batch_no']} | Shelf-Life: {r['days_to_expiry']} days ({r['expiry_urgency']})")
        print(f"      • Price: ₹{r['current_price']} -> Liquidation: ₹{r['recommended_liquidation_price']} (-{r['recommended_discount_pct']}%)")
        print(f"      • Velocity Pairing: {r['recommended_bundle']['bundle_partner_name']} (-{r['recommended_bundle']['bundle_discount_pct']}%)")

    assert len(recs) > 0

    # 2. Launch Clearance Campaign
    first_rec = recs[0]
    camp_res = create_fefo_liquidation_campaign(
        db=db,
        seller_id=seller_id,
        payload={
            "sku_id": first_rec["sku_id"],
            "batch_no": first_rec["batch_no"],
            "days_to_expiry": first_rec["days_to_expiry"],
            "discount_pct": first_rec["recommended_discount_pct"],
            "bundle_sku_id": first_rec["recommended_bundle"]["bundle_partner_sku"]
        }
    )
    print(f"\n-> Launched FEFO Campaign #{camp_res['campaign_id']}:")
    print(f"   • SKU: {camp_res['sku_id']} | Promotional Liquidation Price: ₹{camp_res['liquidation_price']} (-{camp_res['discount_pct']}%)")
    print(f"   • Campaign Status: {camp_res['status']}")
    assert camp_res["status"] == "ACTIVE"

    print("\n[PASSED] Verification 2: FEFO Expiry Liquidation & Velocity Bundling Complete.")

    print("\n" + "=" * 95)
    print("VERIFICATION 3: B2B WHOLESALE BULK SOURCING MARKETPLACE")
    print("=" * 95)

    # 1. Query Wholesale Listings
    wholesale_items = get_b2b_wholesale_listings(db)
    print(f"-> Retrieved {len(wholesale_items)} Verified Wholesale Manufacturer Carton Lots:")
    for w in wholesale_items:
        print(f"   • [{w['brand_name']}] {w['product_name']}")
        print(f"     MOQ: {w['carton_moq']} cartons ({w['units_per_carton']} units/carton) | Wholesale: ₹{w['wholesale_price_per_carton']} (MRP: ₹{w['mrp_per_carton']}) | Margin: {w['retail_margin_pct']}%")

    assert len(wholesale_items) >= 3

    # 2. Place B2B Bulk Purchase Order
    target_listing = wholesale_items[0]
    po_res = create_b2b_bulk_po(
        db=db,
        buyer_seller_id="seller-bareilly-dn",
        listing_id=target_listing["listing_id"],
        cartons_ordered=target_listing["carton_moq"]
    )
    print(f"\n-> Placed B2B Wholesale PO #{po_res['po_id']}:")
    print(f"   • Cartons Ordered: {po_res['cartons_ordered']} cartons ({po_res['total_units']} retail bottles)")
    print(f"   • Subtotal: ₹{po_res['subtotal']:,.2f} | GST (12%): ₹{po_res['gst_amount']:,.2f} | Total: ₹{po_res['total_amount']:,.2f}")
    print(f"   • Tax Invoice: {po_res['invoice_number']}")
    print(f"   • Status: {po_res['status']} (Funds locked in platform B2B escrow)")
    assert po_res["status"] == "ESCROW_LOCKED"

    print("\n[PASSED] Verification 3: B2B Wholesale Sourcing & GST Escrow PO Complete.")

    print("\n" + "=" * 95)
    print("VERIFICATION 4: DOCTOR TELECONSULTATION WEBRTC ROOM & 1-CLICK RX TO CART")
    print("=" * 95)

    # 1. Book Teleconsultation Appointment & WebRTC Room
    book_res = teleconsult_service.book_appointment(
        db=db,
        patient_name="Pooja Sharma",
        patient_phone="9876501234",
        doctor_id="doc-sharma-bhms",
        doctor_name="Dr. A. K. Sharma (MD Homeopathy)",
        consultation_type="VIDEO",
        notes="Recurrent allergic rhinitis and dust sensitivity"
    )
    print(f"-> Teleconsultation Appointment Booked: {book_res['booking_id']}")
    print(f"   • Patient: {book_res['patient_name']} ({book_res['patient_phone']})")
    print(f"   • Doctor: {book_res['doctor_name']}")
    print(f"   • WebRTC Room ID: {book_res['room_id']}")
    print(f"   • Doctor JWT Session URL: {book_res['doctor_join_url'][:65]}...")
    print(f"   • Patient JWT Session URL: {book_res['patient_join_url'][:65]}...")
    assert "jwt" in book_res["doctor_join_url"].lower() or "token=" in book_res["doctor_join_url"]

    # 2. Doctor Issues Certified Digital Prescription
    rx_res = teleconsult_service.issue_digital_prescription(
        db=db,
        booking_id=book_res["booking_id"],
        doctor_id="doc-sharma-bhms",
        diagnosis="Chronic Allergic Rhinitis with Seasonal Bronchospasm",
        prescribed_items=[
            {"sku_id": "sku-allium-cepa-30", "name": "Allium Cepa 30CH", "potency": "30CH", "dosage": "4 pills 3 times daily", "price": 105.0, "mrp": 125.0},
            {"sku_id": "sku-histaminum-200", "name": "Histaminum Hydrochloricum 200CH", "potency": "200CH", "dosage": "4 pills once daily bedtime", "price": 115.0, "mrp": 140.0}
        ]
    )
    print(f"\n-> Certified Digital Rx Issued: {rx_res['prescription_id']}")
    print(f"   • Diagnosis: {rx_res['diagnosis']}")
    print(f"   • Prescribed Remedies: {len(rx_res['prescribed_items'])} formulations")
    print(f"   • Pharmacist Digital Countersignature: {'VERIFIED' if rx_res['pharmacist_verified'] else 'PENDING'}")
    assert rx_res["pharmacist_verified"] is True

    # 3. 1-Click Convert Prescription to Patient Checkout Cart
    cart_res = teleconsult_service.convert_prescription_to_cart(db, rx_res["prescription_id"])
    print(f"\n-> Converted Prescription to Patient Cart:")
    print(f"   • Prescribed Items in Cart: {cart_res['items_count']}")
    print(f"   • Total MRP: ₹{cart_res['total_mrp']} | Discounted Patient Price: ₹{cart_res['total_price']} (Saved ₹{cart_res['savings']})")
    print(f"   • Rx Compliance Clearance: {cart_res['rx_compliance_status']}")
    assert cart_res["items_count"] == 2
    assert cart_res["rx_compliance_status"] == "CERTIFIED_APPROVED_FOR_DISPENSING"

    print("\n[PASSED] Verification 4: Doctor Teleconsultation, Digital Rx & Cart Conversion Complete.")

    print("\n" + "=" * 95)
    print("[ALL SELLER TIER 3 & TELECONSULTATION VERIFICATIONS PASSED WITH 100% SUCCESS]")
    print("=" * 95)


if __name__ == "__main__":
    run_tier3_and_teleconsult_verification()
