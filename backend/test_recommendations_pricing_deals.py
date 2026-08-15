"""
1goli Part B — Recommendations, Pricing Intelligence & Deals Engine Test Suite
Tests:
  - B1: Recommendation Engine
    1. 'Customers Also Bought' via order co-occurrence
    2. 'Related Products' via semantic & catalog hybrid scoring
    3. 'Personalized Recommendations' via customer past purchase category affinity
    4. Clinical Safety Gate verification (zero inferred medical diagnoses)
  - B2: Pricing Intelligence Engine
    1. Competitor gap analysis & seller margin floor
    2. AI Brain SAFETY_CHECK routing (MRP ceiling, price floor, volatility)
    3. Suggestion-only policy (auto-apply prohibited)
  - B3: Deals / Clearance / Dump-Stock Engine
    1. Candidate identification (high stock + low velocity + expiring)
    2. Formal deal proposal creation (PENDING_ADMIN_APPROVAL)
    3. Super Admin authorization workflow (APPROVED_LIVE) with audit trail
"""

import sys
import os
import json
from sqlalchemy.orm import Session

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import get_db, init_db, CatalogProduct, Inventory, OrderRecord, PlatformAuditLog
from backend.recommendation_pricing_deals_service import (
    recommendation_engine,
    pricing_intelligence_engine,
    deals_clearance_engine
)


def test_b1_recommendation_engine():
    init_db()
    db = next(get_db())

    print("\n" + "=" * 95)
    print("PART B.1 — RECOMMENDATION ENGINE TEST SUITE")
    print("=" * 95)

    # 1. Target Product
    target_prod = db.query(CatalogProduct).filter(CatalogProduct.id == "dr-reckeweg-r1-inflammation-drops-22ml").first()
    if not target_prod:
        target_prod = db.query(CatalogProduct).first()
    assert target_prod is not None
    target_id = target_prod.id
    print(f"-> Target Product: {target_prod.name} (ID: {target_id}, Category: {target_prod.category})")

    # A. Seed a mock co-occurrence order to test 'Customers Also Bought'
    comp_prod = db.query(CatalogProduct).filter(CatalogProduct.id != target_id, CatalogProduct.category == target_prod.category).first()
    assert comp_prod is not None

    mock_order = OrderRecord(
        order_id=f"order-rec-seed-{target_id[:6]}",
        idempotency_key=f"idem-rec-seed-{target_id[:6]}",
        customer_name="Recommendation Test Seeder",
        delivery_pincode="110001",
        total_amount=500.0,
        status="CONFIRMED_ATOMIC",
        allocated_seller_id="seller-bareilly-dn",
        order_payload=json.dumps([
            {"id": target_id, "name": target_prod.name, "quantity": 1, "price": target_prod.best_price},
            {"id": comp_prod.id, "name": comp_prod.name, "quantity": 1, "price": comp_prod.best_price}
        ])
    )
    # Check if order already exists
    existing = db.query(OrderRecord).filter(OrderRecord.order_id == mock_order.order_id).first()
    if not existing:
        db.add(mock_order)
        db.commit()

    # B. 'Customers Also Bought'
    also_bought = recommendation_engine.get_customers_also_bought(db=db, product_id=target_id, limit=3)
    print(f"\n--- [1. CUSTOMERS ALSO BOUGHT (CO-OCCURRENCE)] ---")
    print(f"-> Analyzed Orders: {also_bought['total_orders_analyzed']}")
    for r in also_bought["recommendations"]:
        print(f"   * Rec: {r['name']:<45} | Basis: {r['recommendation_basis']:<30} | Co-Occurrence Score: {r['co_occurrence_score']}")
    assert len(also_bought["recommendations"]) > 0
    assert also_bought["clinical_safety_verified"] is True

    # C. 'Related Products' (Hybrid Semantic + Catalog)
    related = recommendation_engine.get_related_products_hybrid(db=db, product_id=target_id, limit=3)
    print(f"\n--- [2. RELATED PRODUCTS (SEMANTIC & CATALOG HYBRID)] ---")
    for r in related["related_products"]:
        print(f"   * Related: {r['name']:<45} | Similarity Score: {r['similarity_score']} | Brand: {r['brand']}")
    assert len(related["related_products"]) > 0
    assert related["clinical_safety_verified"] is True

    # D. 'Personalized Recommendations'
    personalized = recommendation_engine.get_personalized_recommendations(db=db, customer_id="cust-abhishek", limit=3)
    print(f"\n--- [3. PERSONALIZED RECOMMENDATIONS (CATEGORY AFFINITY)] ---")
    print(f"-> Affinity Category: {personalized['affinity_category']}")
    for r in personalized["personalized_recommendations"]:
        print(f"   * Rec: {r['name']:<45} | Price: Rs. {r['best_price']} | Safety: {r['safety_disclaimer'][:50]}...")
    assert len(personalized["personalized_recommendations"]) > 0
    assert personalized["clinical_safety_verified"] is True

    print("\n-> [PASSED] Recommendation Engine Verified with Clinical Safety Guardrails.")


def test_b2_pricing_intelligence_engine():
    init_db()
    db = next(get_db())

    print("\n" + "=" * 95)
    print("PART B.2 — PRICING INTELLIGENCE ENGINE TEST SUITE")
    print("=" * 95)

    # 1. Pick a multi-seller product
    product_id = "dr-reckeweg-r1-inflammation-drops-22ml"
    seller_id = "seller-bareilly-dn"

    # Ensure inventory exists
    inv = db.query(Inventory).filter(Inventory.product_id == product_id, Inventory.seller_id == seller_id).first()
    if not inv:
        inv = db.query(Inventory).first()
        product_id = inv.product_id
        seller_id = inv.seller_id

    prod = db.query(CatalogProduct).filter(CatalogProduct.id == product_id).first()
    print(f"-> Product: {prod.name} (MRP: Rs. {prod.mrp:.2f}) | Seller: {seller_id} (Current Price: Rs. {inv.price:.2f})")

    # Generate suggestion with 12% seller margin floor
    suggestion = pricing_intelligence_engine.generate_seller_price_suggestion(
        db=db,
        seller_id=seller_id,
        product_id=product_id,
        min_margin_pct=12.0
    )

    print(f"\n--- [PRICING INTELLIGENCE PROPOSAL & AI BRAIN SAFETY AUDIT] ---")
    print(f"-> Current Seller Price    : Rs. {suggestion['current_price']:.2f}")
    print(f"-> Seller Cost Base        : Rs. {suggestion['seller_cost_base']:.2f}")
    print(f"-> Seller Floor Price (12%): Rs. {suggestion['seller_floor_price']:.2f}")
    print(f"-> Lowest Competitor Price : Rs. {suggestion['lowest_competitor_price'] if suggestion['lowest_competitor_price'] else 'N/A'}")
    print(f"-> AI Suggested Price      : Rs. {suggestion['suggested_price']:.2f}")
    print(f"-> Pricing Strategy        : {suggestion['pricing_strategy']}")
    print(f"-> AI Strategy Rationale   : {suggestion['rationale']}")
    print(f"-> AI Brain Safety Gate    : Status={suggestion['safety_status']} | Passed={suggestion['safety_check_passed']}")
    print(f"-> Auto-Apply Prohibited   : {suggestion['auto_apply_prohibited']} (SELLER CONFIRMATION REQUIRED)")

    # Assertions
    assert suggestion["suggested_price"] <= prod.mrp, "Price suggestion cannot exceed MRP"
    assert suggestion["suggested_price"] >= suggestion["seller_floor_price"], "Price suggestion cannot breach seller floor"
    assert suggestion["auto_apply_prohibited"] is True
    assert suggestion["safety_check_passed"] is True

    print("\n-> [PASSED] Pricing Intelligence Verified through AI Brain Safety Gate.")


def test_b3_clearance_deals_engine():
    init_db()
    db = next(get_db())

    print("\n" + "=" * 95)
    print("PART B.3 — CLEARANCE DEALS & DUMP-STOCK ENGINE TEST SUITE")
    print("=" * 95)

    # 1. Identify candidates
    candidates = deals_clearance_engine.identify_clearance_candidates(db=db, min_stock=10)
    print(f"\n--- [1. AUTOMATED CLEARANCE CANDIDATE DETECTION] ---")
    print(f"-> Identified {len(candidates)} clearance candidates with high inventory stock & expiry tracking:")
    for c in candidates[:3]:
        print(f"   * Candidate: {c['product_name'][:30]:<30} | Stock: {c['current_stock']:>3} | Orig Price: Rs. {c['current_price']:>6.2f} | Clearance Price: Rs. {c['proposed_clearance_price']:>6.2f} ({c['clearance_discount_pct']:.0f}% off) | Status: {c['status']}")

    assert len(candidates) > 0
    test_cand = candidates[0]

    # 2. Propose Deal (Status: PENDING_ADMIN_APPROVAL)
    print(f"\n--- [2. FORMAL DEAL PROPOSAL CREATION] ---")
    proposal = deals_clearance_engine.propose_clearance_deal(
        db=db,
        seller_id=test_cand["seller_id"],
        product_id=test_cand["product_id"],
        deal_discount_pct=25.0,
        deal_duration_days=7
    )
    print(f"-> Created Proposal: {proposal['deal_id']}")
    print(f"-> Product: {proposal['product_name']} | Discount: {proposal['deal_discount_pct']}% | Deal Price: Rs. {proposal['deal_price']:.2f}")
    print(f"-> Deal Badge: {proposal['deal_badge']}")
    print(f"-> Status: {proposal['status']} (AI Proposes, Admin Approves)")
    assert proposal["status"] == "PENDING_ADMIN_APPROVAL"

    # 3. Super Admin Authorization Workflow (Status: APPROVED_LIVE)
    print(f"\n--- [3. SUPER ADMIN DEAL AUTHORIZATION & AUDIT TRAIL] ---")
    approval = deals_clearance_engine.approve_clearance_deal(
        db=db,
        deal_id=proposal["deal_id"],
        admin_actor_id="superadmin-abhishek@1goli.com"
    )
    print(f"-> Admin Approval Recorded:")
    print(f"   * Deal ID    : {approval['deal_id']}")
    print(f"   * Status     : {approval['status']}")
    print(f"   * Approved By: {approval['approved_by']}")
    print(f"   * Timestamp  : {approval['approved_at']}")

    # Verify audit log in database
    audit = db.query(PlatformAuditLog).filter(
        PlatformAuditLog.entity_id == proposal["deal_id"],
        PlatformAuditLog.action_type == "CLEARANCE_DEAL_APPROVED_LIVE"
    ).first()
    assert audit is not None
    print(f"-> Verified Immutable DB Audit Log Entry [ID: {audit.id}]: {audit.reason}")

    print("\n-> [PASSED] Clearance Deals Engine & Admin Approval Guardrail Verified.")


if __name__ == "__main__":
    test_b1_recommendation_engine()
    test_b2_pricing_intelligence_engine()
    test_b3_clearance_deals_engine()
