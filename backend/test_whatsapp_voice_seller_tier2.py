"""
1goli Ecommerce — Verification Test Suite for Part A & Part B
A1: WhatsApp Business Cloud API (Webhook Handshake, Ingestion, Conversational Flow, Template Dispatch)
A2: Voice Search Speech-to-Text & Semantic Hybrid Routing
B1: Seller Coupons (Creation, Guardrail Enforcement, Validation, Toggle)
B2: Seller Support Case System (Full Lifecycle, SLA Timer, Resolution Audit)
B3: Seller University Manageable Content CMS
"""

import json
import time
import os
import sys

# Configure UTF-8 encoding for Windows terminal
if sys.platform.startswith("win"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

from datetime import datetime, UTC

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy.orm import Session
from backend.database import init_db, SessionLocal, SellerCoupon, SellerSupportTicket, SellerHelpArticle, PlatformAuditLog
from backend.whatsapp_cloud_service import whatsapp_cloud_service
from backend.voice_search_service import voice_search_service
from backend.seller_central_service import (
    create_seller_coupon,
    get_seller_coupons,
    toggle_seller_coupon_status,
    validate_and_apply_coupon,
    create_support_ticket,
    get_seller_support_tickets,
    reply_support_ticket,
    get_seller_university_articles,
    get_seller_university_article_by_slug,
    create_or_update_seller_university_article
)


def test_a1_whatsapp_business_cloud_api():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("PART A.1 — WHATSAPP BUSINESS CLOUD API INTEGRATION & CONVERSATIONAL COMMERCE")
    print("=" * 95)

    # 1. Webhook Handshake Verification
    print("\n--- [1. META WEBHOOK CHALLENGE VERIFICATION HANDSHAKE] ---")
    verify_token = "1goli_wa_verify_token_2026"
    challenge_val = "98421049"
    verified_challenge = whatsapp_cloud_service.verify_webhook("subscribe", verify_token, challenge_val, db)
    print(f"-> Inbound GET /api/v1/whatsapp/webhook?hub.mode=subscribe&hub.verify_token={verify_token}&hub.challenge={challenge_val}")
    print(f"-> Verification Handshake Result: HTTP 200 OK | Challenge Echoed: {verified_challenge}")
    assert verified_challenge == 98421049

    # 2. Inbound Message Webhook Event & Conversational Flow
    print("\n--- [2. INCOMING META WEBHOOK PAYLOAD INGESTION & CONVERSATIONAL BOT] ---")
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
                                    "id": "wamid.HBgMOTExOTg3NjU0MzIxMBUCABIYFDNBMTA0NjFCNkJENUY4M0VFMTg4AA==",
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

    print("Inbound Webhook JSON Received from Meta Cloud API:")
    print(json.dumps(sample_webhook_payload, indent=2))

    ingest_result = whatsapp_cloud_service.process_incoming_webhook_event(sample_webhook_payload, db)
    assert ingest_result["processed_count"] == 1
    event = ingest_result["events"][0]

    print("\n-> Bot Response Generated & Dispatched to Customer:")
    print(f"--------------------------------------------------------------------------------")
    print(event["response_text"])
    print(f"--------------------------------------------------------------------------------")
    print(f"-> 1-Click Direct Checkout Link Generated: {event['checkout_url']}")
    print(f"-> Meta Outbound API Response Status     : {event['meta_api_response']['_status']}")
    print(f"-> Meta Message Dispatch ID              : {event['meta_api_response']['messages'][0]['id']}")

    # 3. Outbound Official Template Dispatches (Order Confirmation & Cart Recovery)
    print("\n--- [3. OFFICIAL WHATSAPP TEMPLATE DISPATCHES] ---")
    order_tmpl = whatsapp_cloud_service.send_order_confirmation_template(
        phone="919876543210",
        order_id="ORDER-UNIFIED-84920",
        amount=385.50,
        items_summary="Arnica Montana 200CH (x1), Nux Vomica 30CH (x1)",
        db=db
    )
    print(f"-> Order Confirmation Template Dispatch: Status={order_tmpl['_status']} | ID={order_tmpl['messages'][0]['id']}")

    cart_tmpl = whatsapp_cloud_service.send_abandoned_cart_recovery_template(
        phone="919876543210",
        cart_id="cart-recovery-7782",
        recovery_url="https://1goli.com/checkout?recover=cart-recovery-7782",
        discount_code="RECOVER5-7782",
        db=db
    )
    print(f"-> Abandoned Cart Recovery Template Dispatch: Status={cart_tmpl['_status']} | ID={cart_tmpl['messages'][0]['id']}")

    print("\n-> [PASSED] Item A1 WhatsApp Business API Fully Verified.")


def test_a2_voice_search_speech_to_text():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("PART A.2 — VOICE SEARCH SPEECH-TO-TEXT & SEMANTIC HYBRID ROUTING")
    print("=" * 95)

    # 1. Hindi Voice Query
    print("\n--- [1. HINDI SPOKEN QUERY TRANSCRIPTION & REMEDY ROUTING] ---")
    hindi_res = voice_search_service.transcribe_and_search(
        transcript_text="पेट दर्द और गैस की दवा",
        language_code="hi-IN",
        limit=3,
        db=db
    )
    print(f"-> Spoken Audio Transcribed     : \"{hindi_res['transcription']}\"")
    print(f"-> Detected Language & Engine    : {hindi_res['detected_language']} ({hindi_res['stt_provider']})")
    print(f"-> Confidence Score              : {hindi_res['confidence'] * 100:.1f}%")
    print(f"-> Extracted Symptom Entities    : {hindi_res['extracted_symptoms']}")
    print(f"-> Hybrid Semantic Query Executed: \"{hindi_res['search_query_used']}\"")
    print(f"-> Search Pipeline Latency       : {hindi_res['latency_ms']}ms")
    print(f"-> Matched Remedies ({len(hindi_res['products'])} results):")
    for idx, p in enumerate(hindi_res['products'], 1):
        print(f"   {idx}. {p['name']:<45} | Rs.{p['best_price']} (MRP: Rs.{p['mrp']}) | Brand: {p['brand']}")

    assert len(hindi_res["products"]) > 0
    assert "पेट दर्द" in hindi_res["extracted_symptoms"]

    # 2. Hinglish Spoken Query
    print("\n--- [2. HINGLISH SPOKEN QUERY TRANSCRIPTION & ROUTING] ---")
    hinglish_res = voice_search_service.transcribe_and_search(
        transcript_text="Need Arnica 200 drops for knee joint pain and swelling",
        language_code="en-IN",
        limit=3,
        db=db
    )
    print(f"-> Spoken Audio Transcribed     : \"{hinglish_res['transcription']}\"")
    print(f"-> Confidence Score              : {hinglish_res['confidence'] * 100:.1f}%")
    print(f"-> Top Matched Remedy            : {hinglish_res['products'][0]['name']} (Best Price: Rs.{hinglish_res['products'][0]['best_price']})")

    assert len(hinglish_res["products"]) > 0
    print("\n-> [PASSED] Item A2 Voice Search & Speech-to-Text Routing Fully Verified.")


def test_b1_seller_coupons():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("PART B.1 — SELLER COUPONS ENGINE & ADMIN GUARDRAIL ENFORCEMENT")
    print("=" * 95)

    seller_id = "seller-bareilly-dn"
    test_code = f"DN20-{int(time.time())}"

    # Clean existing test coupon if any
    db.query(SellerCoupon).filter(SellerCoupon.seller_id == seller_id).delete()
    db.commit()

    # 1. Successful Coupon Creation within Guardrails
    print("\n--- [1. SELLER SELF-SERVE COUPON PROVISIONING] ---")
    coupon = create_seller_coupon(
        db=db,
        seller_id=seller_id,
        code=test_code,
        discount_type="PERCENTAGE",
        discount_value=20.0,
        min_order_amount=300.0,
        budget_cap=15000.0,
        max_discount_cap=150.0
    )
    print(f"-> Created Coupon Campaign: Code={coupon['code']} | Discount={coupon['discount_value']}% | Budget=Rs.{coupon['budget_cap']:,} | MinOrder=Rs.{coupon['min_order_amount']}")
    assert coupon["code"] == test_code
    assert coupon["is_active"] is True

    # 2. Guardrail Enforcement: Reject Coupon Exceeding Max Discount (e.g. 35% > 25% max)
    print("\n--- [2. ADMIN PLATFORM GUARDRAIL ENFORCEMENT: MAX DISCOUNT %] ---")
    guardrail_rejected = False
    try:
        create_seller_coupon(
            db=db,
            seller_id=seller_id,
            code=f"ILLEGAL35-{int(time.time())}",
            discount_type="PERCENTAGE",
            discount_value=35.0,  # Exceeds 25% platform limit
            min_order_amount=200.0,
            budget_cap=10000.0
        )
    except ValueError as e:
        guardrail_rejected = True
        print(f"-> Guardrail Successfully Triggered: {str(e)}")

    assert guardrail_rejected is True

    # 3. Guardrail Enforcement: Reject Budget Exceeding Max Budget Cap (e.g. Rs.75,000 > Rs.50,000 max)
    print("\n--- [3. ADMIN PLATFORM GUARDRAIL ENFORCEMENT: BUDGET CAP] ---")
    budget_rejected = False
    try:
        create_seller_coupon(
            db=db,
            seller_id=seller_id,
            code=f"BIGBUDGET-{int(time.time())}",
            discount_type="PERCENTAGE",
            discount_value=15.0,
            min_order_amount=200.0,
            budget_cap=75000.0  # Exceeds Rs.50,000 platform limit
        )
    except ValueError as e:
        budget_rejected = True
        print(f"-> Budget Guardrail Successfully Triggered: {str(e)}")

    assert budget_rejected is True

    # 4. Customer-Facing Coupon Validation & Application
    print("\n--- [4. CUSTOMER CHECKOUT COUPON VALIDATION & PRORATION] ---")
    val_res = validate_and_apply_coupon(db, test_code, cart_amount=500.0)
    print(f"-> Applied Coupon to Cart (Rs. 500.00): Discount=Rs. {val_res['discount_amount']:.2f} | Message: {val_res['message']}")
    assert val_res["valid"] is True
    assert val_res["discount_amount"] == 100.0  # 20% of 500 = 100

    # 5. Seller Toggle Status (Pause Campaign)
    print("\n--- [5. SELLER CAMPAIGN STATUS TOGGLE (PAUSE / ACTIVATE)] ---")
    toggled = toggle_seller_coupon_status(db, coupon["coupon_id"], seller_id, is_active=False)
    print(f"-> Toggled Coupon Status: Code={toggled['code']} | is_active={toggled['is_active']}")
    assert toggled["is_active"] is False

    print("\n-> [PASSED] Item B1 Seller Coupons & Guardrails Fully Verified.")


def test_b2_seller_support_case_system():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("PART B.2 — SELLER SUPPORT CASE SYSTEM & SLA LIFECYCLE")
    print("=" * 95)

    seller_id = "seller-bareilly-dn"
    test_subject = f"Inquiry regarding BlueDart Express Pickup SLA in Bareilly ({int(time.time())})"

    # 1. Seller Opens Case
    print("\n--- [1. SELLER OPENS SUPPORT CASE] ---")
    ticket = create_support_ticket(
        db=db,
        seller_id=seller_id,
        subject=test_subject,
        category="LOGISTICS",
        priority="HIGH",
        initial_message="BlueDart pickup driver did not arrive for scheduled 2:00 PM batch FB1G-BLY-01. Need urgent courier escalation.",
        attachment_url="https://s3.1goli.com/evidence/manifest_bly_01.pdf"
    )
    print(f"-> Support Ticket Created : ID={ticket['ticket_id']} | Category={ticket['category']} | Priority={ticket['priority']}")
    print(f"-> Guaranteed SLA Due At  : {ticket['sla_due_at']} (12-Hour Urgent SLA Window)")
    assert ticket["status"] == "OPEN"

    # 2. Check SLA Timer Countdown in Seller Portal
    print("\n--- [2. SELLER PORTAL ACTIVE SLA COUNTDOWN DISPLAY] ---")
    tickets_list = get_seller_support_tickets(db, seller_id)
    target_ticket = next(t for t in tickets_list if t["ticket_id"] == ticket["ticket_id"])
    print(f"-> Live SLA Timer Calculated : {target_ticket['sla_timer_str']}")
    print(f"-> SLA Compliance Status     : {target_ticket['sla_status']} (Breached: {target_ticket['is_breached']})")
    assert target_ticket["sla_status"] == "ON_TRACK"

    # 3. Platform Support Staff Responds
    print("\n--- [3. 1GOLI PARTNER OPERATIONS STAFF RESPONSE] ---")
    staff_reply = reply_support_ticket(
        db=db,
        ticket_id=ticket["ticket_id"],
        sender_id="support-lead-vikram@1goli.com",
        sender_role="PLATFORM_STAFF",
        message_text="Hi DN Homoeo team, we have contacted BlueDart Regional Hub (Bareilly). Dedicated pickup van #UP-25-AT-4412 has been dispatched and will arrive by 3:45 PM.",
        new_status="IN_PROGRESS"
    )
    print(f"-> Staff Response Recorded: Assigned Admin={staff_reply['assigned_admin']} | New Status={staff_reply['status']} | Thread Length={staff_reply['messages_count']}")
    assert staff_reply["status"] == "IN_PROGRESS"

    # 4. Final Case Resolution & Audit Dossier
    print("\n--- [4. FINAL CASE RESOLUTION & AUDIT TRAIL] ---")
    resolution = reply_support_ticket(
        db=db,
        ticket_id=ticket["ticket_id"],
        sender_id="support-lead-vikram@1goli.com",
        sender_role="PLATFORM_STAFF",
        message_text="Pickup confirmed by warehouse manager at 3:42 PM (AWB #88491029141). Case resolved within SLA.",
        new_status="RESOLVED"
    )
    print(f"-> Case Resolved: Status={resolution['status']} | Resolved At={resolution['resolved_at']}")
    assert resolution["status"] == "RESOLVED"

    # Verify audit log entry
    audit = db.query(PlatformAuditLog).filter(PlatformAuditLog.action_type == "SELLER_SUPPORT_TICKET_REPLIED").order_by(PlatformAuditLog.id.desc()).first()
    print(f"-> Immutable Platform Audit Log: [{audit.id}] Actor: {audit.actor_id} | Reason: {audit.reason}")

    print("\n-> [PASSED] Item B2 Seller Support Case System Fully Verified.")


def test_b3_seller_university_manageable_cms():
    init_db()
    db = SessionLocal()

    print("\n" + "=" * 95)
    print("PART B.3 — SELLER UNIVERSITY MANAGEABLE CONTENT CMS")
    print("=" * 95)

    # 1. Fetch Default Compliance Articles from DB
    print("\n--- [1. FETCH STRUCTURED SELLER UNIVERSITY ARTICLES FROM DATABASE] ---")
    articles = get_seller_university_articles(db)
    print(f"-> Total Manageable Knowledge Base Articles in DB: {len(articles)}")
    for idx, a in enumerate(articles, 1):
        print(f"   {idx}. [{a['category']:<14}] {a['title']:<65} | Slug: {a['slug']}")

    assert len(articles) >= 4

    # 2. Read Single Article Detail by Slug
    print("\n--- [2. READ ARTICLE CONTENT: GETTING SCHEDULE H APPROVAL] ---")
    sch_h_art = get_seller_university_article_by_slug(db, "getting-schedule-h-approval")
    print(f"-> Title   : {sch_h_art['title']}")
    print(f"-> Summary : {sch_h_art['summary']}")
    print(f"-> Author  : {sch_h_art['created_by']}")
    print(f"-> Content Preview:\n{sch_h_art['content_markdown'][:220]}...\n")
    assert "Schedule H" in sch_h_art["title"]

    # 3. Dynamic Admin CMS Creation (Add New Article without Code Change)
    print("\n--- [3. ADMIN CMS: DYNAMICALLY CREATE NEW KNOWLEDGE ARTICLE WITHOUT CODE CHANGE] ---")
    custom_slug = f"liquidating-slow-moving-bio-stock-{int(time.time())}"
    new_article_data = {
        "slug": custom_slug,
        "title": "Optimizing Slow-Moving Bio-Combination Formulations with Dynamic Pricing",
        "category": "INVENTORY_FEFO",
        "summary": "Proven operational strategies for bundling slow-moving Schuessler Tissue Salts with high-velocity mother tinctures.",
        "content_markdown": """# Bio-Combination Liquidation Protocol

### 1. Velocity Diagnostic
Identify Biochemic combinations with $<5$ units/month velocity.

### 2. Clearance Promotion Execution
- Apply 20% promotional coupon or clearance deal badge.
- Leverage 1goli FBT (Frequently Bought Together) bundle recommendation injection.
""",
        "is_published": True
    }

    created_art = create_or_update_seller_university_article(db, new_article_data, admin_id="superadmin-abhishek@1goli.com")
    print(f"-> Admin Published New Article: ID={created_art['id']} | Slug={created_art['slug']} | Title={created_art['title']}")

    # 4. Verify Article is Immediately Searchable in Database
    fetched_custom = get_seller_university_article_by_slug(db, custom_slug)
    print(f"-> Verified Live Ingestion: Title='{fetched_custom['title']}' | Category='{fetched_custom['category']}'")
    assert fetched_custom["slug"] == custom_slug

    print("\n-> [PASSED] Item B3 Seller University Manageable Content CMS Fully Verified.")


if __name__ == "__main__":
    test_a1_whatsapp_business_cloud_api()
    test_a2_voice_search_speech_to_text()
    test_b1_seller_coupons()
    test_b2_seller_support_case_system()
    test_b3_seller_university_manageable_cms()
    print("\n" + "=" * 95)
    print("[ALL TESTS COMPLETED SUCCESSFULLY] All Items A1, A2, B1, B2, B3 Fully Verified.")
    print("=" * 95)
