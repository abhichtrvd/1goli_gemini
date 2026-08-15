"""
Verification Script for WhatsApp Search Exact Match Prioritization and Price/Discount Consistency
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

from backend.database import SessionLocal, init_db, CatalogProduct, Inventory
from backend.search_service import search_products_hybrid
from backend.whatsapp_cloud_service import whatsapp_cloud_service


def verify_arnica_and_pricing():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("VERIFICATION 1: EXPLICIT PRODUCT & POTENCY ROUTING ('Arnica Montana 200CH')")
    print("=" * 95)

    sample_webhook_payload = {
        "object": "whatsapp_business_account",
        "entry": [
            {
                "id": "193820194819",
                "changes": [
                    {
                        "value": {
                            "messaging_product": "whatsapp",
                            "metadata": {
                                "display_phone_number": "+91 98765 43210",
                                "phone_number_id": "104829104812903"
                            },
                            "contacts": [
                                {
                                    "profile": {"name": "Abhishek Chaturvedi"},
                                    "wa_id": "919876543210"
                                }
                            ],
                            "messages": [
                                {
                                    "from": "919876543210",
                                    "id": f"wamid.HBgM{int(time.time())}",
                                    "timestamp": str(int(time.time())),
                                    "text": {"body": "Need Arnica Montana 200CH drops for severe muscle soreness and pain"},
                                    "type": "text"
                                }
                            ]
                        },
                        "field": "messages"
                    }
                ]
            }
        ]
    }

    ingest_result = whatsapp_cloud_service.process_incoming_webhook_event(sample_webhook_payload, db)
    event = ingest_result["events"][0]
    matched_prods = event["matched_products"]

    print("\n-> Conversational Bot Output Message to Customer:")
    print("-" * 80)
    print(event["response_text"])
    print("-" * 80)

    print(f"\n-> Matched Products List:")
    for idx, p in enumerate(matched_prods, 1):
        print(f"   {idx}. {p['name']:<42} | Best Price: ₹{p['best_price']:<6} | MRP: ₹{p['mrp']:<6} | Discount: {p['discount_percent']}% | Score: {p.get('hybrid_score', 'N/A')}")

    # Assert that Arnica Montana 200CH is #1
    top_product = matched_prods[0]
    assert "Arnica Montana" in top_product["name"]
    assert "200CH" in top_product["name"]
    print(f"\n[CONFIRMED] Top matched product is explicitly: '{top_product['name']}' (ID: {top_product['product_id']})")

    print("\n" + "=" * 95)
    print("VERIFICATION 2: DATABASE ROW AUDIT FOR CALENDULA INVENTORY & PRICING CONSISTENCY")
    print("=" * 95)

    calendula_pids = [
        "prod-calendula-officinalis-200ch-adel-pekana",
        "prod-calendula-officinalis-30ch-adel-pekana"
    ]

    for pid in calendula_pids:
        cp = db.query(CatalogProduct).filter(CatalogProduct.id == pid).first()
        inv_rows = db.query(Inventory).filter(Inventory.product_id == pid).all()
        print(f"\nCATALOG RECORD: ID={cp.id}")
        print(f"   Title: {cp.name} | Brand: {cp.brand} | Base MRP: ₹{cp.mrp} | Base Best Price: ₹{cp.best_price}")
        print(f"   SELLER INVENTORY OFFERS IN DATABASE ({len(inv_rows)} sellers):")
        for ir in inv_rows:
            calc_disc = round(((ir.mrp - ir.price) / ir.mrp) * 100, 2)
            print(f"     • Seller: {ir.seller_id:<26} | MRP: ₹{ir.mrp:6.2f} | Offer Price: ₹{ir.price:6.2f} | Stored Disc%: {ir.discount_percent:2}% | Exact Math: {calc_disc:.2f}%")
        
        # Test how hybrid search resolves this product now
        res = search_products_hybrid(db, cp.name, limit=1)[0]
        calc_check = round(((res['mrp'] - res['best_price']) / res['mrp']) * 100)
        print(f"   -> RESOLVED IN SEARCH ENGINE:")
        print(f"      Best Price: ₹{res['best_price']} | MRP: ₹{res['mrp']} | Formatted Discount: {res['discount_percent']}% | Mathematical Check: {calc_check}%")
        assert res['discount_percent'] == calc_check


if __name__ == "__main__":
    verify_arnica_and_pricing()
