"""
1goli Health & Homeopathy Commerce API Gateway
Production FastAPI Application with Super Admin Control Center, Multi-Seller Governance,
Clinical Vector Search, Atomic Idempotency, and Compliance Gates.
"""

import json
import hashlib
import time
import uuid
from datetime import datetime
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from sqlalchemy import text

from .database import (
    init_db,
    get_db,
    CatalogProduct,
    Inventory,
    IdempotencyRecord,
    OrderRecord,
    PlatformSetting,
    PlatformAuditLog,
    Seller,
    SellerDocument,
    SellerPermission,
    OrderPrescription
)
from .models import (
    AgentSearchRequest,
    AgentCheckoutRequest,
    CheckoutResponse,
    PlatformSettingUpdate,
    PlatformSettingsResponse,
    SellerLifecycleTransitionRequest,
    DocumentVerificationRequest,
    CategoryPermissionRequest,
    PrescriptionReviewRequest
)
from .search_service import DatabaseSemanticSearchEngine, generate_neural_embedding
from .idempotency import DatabaseIdempotencyService
from .admin_service import SuperAdminService

app = FastAPI(
    title="1goli Ecommerce Production & Governance API",
    description="Full-stack health commerce API with Super Admin Control Center, multi-seller governance, and ACID idempotency.",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

search_engine = DatabaseSemanticSearchEngine()
idempotency_service = DatabaseIdempotencyService()
admin_service = SuperAdminService()


def seed_database_defaults(db: Session):
    admin_service.init_defaults(db)

    # 1. Seed Sellers
    sellers_data = [
        {"seller_id": "seller-apex", "seller_name": "Apex Homoeo Central (Official Platform Depot)", "city": "New Delhi", "state": "Delhi", "pincode": "110001", "latitude": 28.6139, "longitude": 77.2090, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 99.9, "on_time_delivery_sla": 99.4, "license_no": "DL-2024-HOM-001"},
        {"seller_id": "seller-shanti-express", "seller_name": "Shanti Medicos Hyperlocal Express", "city": "New Delhi", "state": "Delhi", "pincode": "110016", "latitude": 28.5494, "longitude": 77.1995, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 98.7, "on_time_delivery_sla": 99.1, "license_no": "DL-2024-RET-114"},
        {"seller_id": "seller-reckeweg-direct", "seller_name": "Dr. Reckeweg Official Brand Depot", "city": "Noida", "state": "Uttar Pradesh", "pincode": "201301", "latitude": 28.5355, "longitude": 77.3910, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 100.0, "on_time_delivery_sla": 97.8, "license_no": "UP-2024-WHO-991"},
        {"seller_id": "seller-sbl-depot", "seller_name": "SBL Certified Distribution Hub", "city": "Gurugram", "state": "Haryana", "pincode": "122001", "latitude": 28.4595, "longitude": 77.0266, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 99.5, "on_time_delivery_sla": 98.2, "license_no": "HR-2024-WHO-440"}
    ]
    for s in sellers_data:
        if not db.query(Seller).filter(Seller.seller_id == s["seller_id"]).first():
            db.add(Seller(**s))

    # 2. Seed Documents
    sample_docs = [
        {"id": "doc-apex-gst", "seller_id": "seller-apex", "doc_type": "GST_CERTIFICATE", "doc_number": "07AAAAA0000A1Z5", "doc_url": "https://docs.1goli.internal/gst/apex.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-apex-dl", "seller_id": "seller-apex", "doc_type": "RETAIL_DRUG_LICENSE", "doc_number": "DL-2024-HOM-001", "doc_url": "https://docs.1goli.internal/dl/apex.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-shanti-gst", "seller_id": "seller-shanti-express", "doc_type": "GST_CERTIFICATE", "doc_number": "07BBBBB1111B2Z4", "doc_url": "https://docs.1goli.internal/gst/shanti.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-shanti-dl", "seller_id": "seller-shanti-express", "doc_type": "RETAIL_DRUG_LICENSE", "doc_number": "DL-2024-RET-114", "doc_url": "https://docs.1goli.internal/dl/shanti.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"}
    ]
    for d in sample_docs:
        if not db.query(SellerDocument).filter(SellerDocument.id == d["id"]).first():
            db.add(SellerDocument(**d))

    # 3. Seed Category Permissions
    sample_perms = [
        {"id": "perm-apex-homeo", "seller_id": "seller-apex", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-shanti-homeo", "seller_id": "seller-shanti-express", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-reckeweg-homeo", "seller_id": "seller-reckeweg-direct", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-sbl-homeo", "seller_id": "seller-sbl-depot", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"}
    ]
    for p in sample_perms:
        if not db.query(SellerPermission).filter(SellerPermission.id == p["id"]).first():
            db.add(SellerPermission(**p))

    # 4. Seed Catalog Products
    products_data = [
        {
            "id": "prod-arnica",
            "name": "Arnica Montana Dilution 30CH",
            "hindi_name": "आर्निका मोंटाना (चोट, दर्द और मोच)",
            "latin_name": "Arnica montana Linn.",
            "brand": "Dr. Willmar Schwabe Germany",
            "category": "homeopathy",
            "form": "Liquid Dilution in ENA",
            "pack_size": "30 ml",
            "default_potency": "30CH",
            "available_potencies": json.dumps(["Q", "30CH", "200CH", "1M", "10M"]),
            "mrp": 140.0,
            "best_price": 108.0,
            "indicative_uses": json.dumps(["Muscular soreness", "Bruises", "Blunt injuries", "Post-trauma relief"]),
            "symptoms_hindi": json.dumps(["chot dard", "moch", "shareer dard", "injury"]),
            "full_composition": "Arnica montana 30CH HPUS base in neutral grain alcohol.",
            "dosage_guide": "4 drops in water thrice daily.",
            "safety_warning": "Oral administration only. Do not apply directly on broken skin.",
            "requires_prescription": False,
            "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80"
        },
        {
            "id": "prod-nux-vomica",
            "name": "Nux Vomica Dilution 200CH",
            "hindi_name": "नक्स वोमिका (गैस, एसिडिटी, कब्ज और बदहजमी)",
            "latin_name": "Strychnos nux-vomica Linn.",
            "brand": "Dr. Reckeweg Germany",
            "category": "homeopathy",
            "form": "Liquid Dropper Bottle",
            "pack_size": "20 ml",
            "default_potency": "200CH",
            "available_potencies": json.dumps(["30CH", "200CH", "1M"]),
            "mrp": 190.0,
            "best_price": 155.0,
            "indicative_uses": json.dumps(["Chronic acidity", "Sour eructations", "Indigestion", "Morning nausea", "Gastric reflux"]),
            "symptoms_hindi": json.dumps(["pet dard", "gas acidity", "badhazmi", "kabz"]),
            "full_composition": "Nux vomica 200CH in German spirit base.",
            "dosage_guide": "3-4 drops at night in water.",
            "safety_warning": "Best taken at bedtime. Avoid coffee and strong mints.",
            "requires_prescription": False,
            "image": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80"
        },
        {
            "id": "prod-berberis-aquifolium",
            "name": "Berberis Aquifolium Mother Tincture Q",
            "hindi_name": "बर्बेरिस एक्विफोलियम (साफ त्वचा, मुंहासे और चमक)",
            "latin_name": "Mahonia aquifolium (Pursh) Nutt.",
            "brand": "Dr. Willmar Schwabe Germany",
            "category": "homeopathy",
            "form": "Botanical Mother Tincture Liquid",
            "pack_size": "30 ml",
            "default_potency": "Q",
            "available_potencies": json.dumps(["Q"]),
            "mrp": 230.0,
            "best_price": 175.0,
            "indicative_uses": json.dumps(["Acne vulgaris", "Clear facial complexion", "Blemishes", "Rough skin", "Pimples"]),
            "symptoms_hindi": json.dumps(["chehre ke daag", "keel muhase", "pimples", "skin glow"]),
            "full_composition": "Fresh root bark extract of Berberis aquifolium.",
            "dosage_guide": "10-15 drops in water twice daily after meals.",
            "safety_warning": "For oral ingestion diluted in water.",
            "requires_prescription": False,
            "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&auto=format&fit=crop&q=80"
        },
        {
            "id": "prod-r1-drops",
            "name": "Dr. Reckeweg R1 Drops",
            "hindi_name": "डॉ. रेकवेग R1 ड्रॉप्स (गले में सूजन, टॉन्सिल और जलन)",
            "latin_name": "Speciality Drops R1",
            "brand": "Dr. Reckeweg Germany",
            "category": "homeopathy",
            "form": "Oral Drops",
            "pack_size": "22 ml",
            "default_potency": "Standard",
            "available_potencies": json.dumps(["Standard"]),
            "mrp": 310.0,
            "best_price": 265.0,
            "indicative_uses": json.dumps(["Inflammation of throat", "Tonsillitis", "Glandular tender neck", "Gastric eructations"]),
            "symptoms_hindi": json.dumps(["gala kharab", "tonsils", "throat pain", "pet dard"]),
            "full_composition": "Apis mel, Belladonna, Calc iod, Hepar sulph, Merc cor.",
            "dosage_guide": "10-15 drops in water every 2-3 hours.",
            "safety_warning": "Protect from sunlight and strong radiation.",
            "requires_prescription": False,
            "image": "https://images.unsplash.com/photo-1576073719676-aa955fc6b889?w=500&auto=format&fit=crop&q=80"
        },
        {
            "id": "prod-five-phos",
            "name": "Five Phos 6X Biochemic Salt",
            "hindi_name": "फाइव फॉस 6X (कमजोरी, थकान और दिमाग को ताकत)",
            "latin_name": "Five Phosphate Tissue Salts",
            "brand": "SBL Sharda Boiron Laboratories",
            "category": "homeopathy",
            "form": "Soluble Biochemic Tablets",
            "pack_size": "25 g",
            "default_potency": "6X",
            "available_potencies": json.dumps(["3X", "6X", "12X"]),
            "mrp": 120.0,
            "best_price": 94.0,
            "indicative_uses": json.dumps(["General debility", "Nervous exhaustion", "Fatigue", "Burnout", "Weakness"]),
            "symptoms_hindi": json.dumps(["kamzori", "thakan", "weakness"]),
            "full_composition": "Calc phos 6X, Ferr phos 6X, Kali phos 6X, Mag phos 6X, Nat phos 6X.",
            "dosage_guide": "4 tablets on tongue 3 times daily.",
            "safety_warning": "Safe for all ages including children.",
            "requires_prescription": False,
            "image": "https://images.unsplash.com/photo-1550572017-edb799884483?w=500&auto=format&fit=crop&q=80"
        }
    ]

    for p in products_data:
        existing_p = db.query(CatalogProduct).filter(CatalogProduct.id == p["id"]).first()
        if not existing_p:
            text_for_embedding = f"{p['name']} {p['hindi_name']} {p['latin_name']} {p['brand']} {p['indicative_uses']} {p['symptoms_hindi']}"
            vector = generate_neural_embedding(text_for_embedding)
            p["embedding_json"] = json.dumps(vector)
            p["embedding_vec"] = vector
            db.add(CatalogProduct(**p))

    # 5. Seed Inventory (Ensure platform depot 'seller-apex' has stock for all items)
    inventory_data = [
        {"product_id": "prod-arnica", "seller_id": "seller-apex", "seller_name": "Apex Homoeo Central", "stock": 48, "price": 108.0, "mrp": 140.0, "discount_percent": 23},
        {"product_id": "prod-arnica", "seller_id": "seller-shanti-express", "seller_name": "Shanti Medicos Hyperlocal", "stock": 14, "price": 118.0, "mrp": 140.0, "discount_percent": 16},
        {"product_id": "prod-nux-vomica", "seller_id": "seller-apex", "seller_name": "Apex Homoeo Central", "stock": 26, "price": 158.0, "mrp": 190.0, "discount_percent": 17},
        {"product_id": "prod-nux-vomica", "seller_id": "seller-reckeweg-direct", "seller_name": "Dr. Reckeweg Official Flagship", "stock": 82, "price": 155.0, "mrp": 190.0, "discount_percent": 18},
        {"product_id": "prod-berberis-aquifolium", "seller_id": "seller-apex", "seller_name": "Apex Homoeo Central", "stock": 65, "price": 175.0, "mrp": 230.0, "discount_percent": 24},
        {"product_id": "prod-r1-drops", "seller_id": "seller-apex", "seller_name": "Apex Homoeo Central", "stock": 50, "price": 265.0, "mrp": 310.0, "discount_percent": 15},
        {"product_id": "prod-r1-drops", "seller_id": "seller-reckeweg-direct", "seller_name": "Dr. Reckeweg Official Flagship", "stock": 110, "price": 265.0, "mrp": 310.0, "discount_percent": 15},
        {"product_id": "prod-five-phos", "seller_id": "seller-apex", "seller_name": "Apex Homoeo Central", "stock": 80, "price": 94.0, "mrp": 120.0, "discount_percent": 22},
        {"product_id": "prod-five-phos", "seller_id": "seller-sbl-depot", "seller_name": "SBL Certified Distribution Hub", "stock": 140, "price": 94.0, "mrp": 120.0, "discount_percent": 22}
    ]

    for inv in inventory_data:
        existing_inv = db.query(Inventory).filter(
            Inventory.product_id == inv["product_id"],
            Inventory.seller_id == inv["seller_id"]
        ).first()
        if not existing_inv:
            db.add(Inventory(**inv))

    db.commit()


@app.on_event("startup")
def on_startup():
    init_db()
    from .database import SessionLocal
    db = SessionLocal()
    try:
        seed_database_defaults(db)
    finally:
        db.close()


@app.get("/api/v1/admin/settings", response_model=PlatformSettingsResponse, tags=["Super Admin"])
def get_settings(db: Session = Depends(get_db)):
    settings = admin_service.get_all_settings(db)
    return PlatformSettingsResponse(**settings)


@app.put("/api/v1/admin/settings", tags=["Super Admin"])
def update_setting(payload: PlatformSettingUpdate, db: Session = Depends(get_db)):
    return admin_service.update_setting(
        db=db,
        key=payload.key,
        value=payload.value,
        actor_id=payload.actor_id,
        actor_role=payload.actor_role,
        reason=payload.reason or "Admin platform setting change"
    )


@app.get("/api/v1/admin/audit-logs", tags=["Super Admin"])
def get_audit_logs(limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(PlatformAuditLog).order_by(PlatformAuditLog.id.desc()).limit(limit).all()
    return [
        {
            "id": l.id,
            "actor_id": l.actor_id,
            "actor_role": l.actor_role,
            "action_type": l.action_type,
            "entity_id": l.entity_id,
            "old_value": l.old_value,
            "new_value": l.new_value,
            "reason": l.reason,
            "timestamp": l.timestamp.isoformat()
        }
        for l in logs
    ]


@app.get("/api/v1/admin/sellers", tags=["Super Admin"])
def get_sellers(db: Session = Depends(get_db)):
    sellers = db.query(Seller).all()
    return [
        {
            "seller_id": s.seller_id,
            "seller_name": s.seller_name,
            "city": s.city,
            "state": s.state,
            "pincode": s.pincode,
            "status": s.status,
            "onboarding_status": s.onboarding_status,
            "suspended_reason": s.suspended_reason,
            "authenticity_score": s.authenticity_score,
            "on_time_delivery_sla": s.on_time_delivery_sla,
            "license_no": s.license_no
        }
        for s in sellers
    ]


@app.post("/api/v1/admin/sellers/{seller_id}/lifecycle", tags=["Super Admin"])
def transition_seller_lifecycle(
    seller_id: str,
    payload: SellerLifecycleTransitionRequest,
    db: Session = Depends(get_db)
):
    return admin_service.transition_seller_lifecycle(
        db=db,
        seller_id=seller_id,
        target_state=payload.target_state,
        actor_id=payload.actor_id,
        actor_role=payload.actor_role,
        reason=payload.reason,
        evidence=payload.evidence
    )


@app.get("/api/v1/admin/documents", tags=["Super Admin"])
def get_documents(db: Session = Depends(get_db)):
    docs = db.query(SellerDocument).all()
    return [
        {
            "id": d.id,
            "seller_id": d.seller_id,
            "doc_type": d.doc_type,
            "doc_number": d.doc_number,
            "doc_url": d.doc_url,
            "verification_status": d.verification_status,
            "verified_by": d.verified_by,
            "rejection_reason": d.rejection_reason,
            "submitted_at": d.submitted_at.isoformat()
        }
        for d in docs
    ]


@app.post("/api/v1/admin/documents/verify", tags=["Super Admin"])
def verify_document(payload: DocumentVerificationRequest, db: Session = Depends(get_db)):
    return admin_service.verify_seller_document(
        db=db,
        document_id=payload.document_id,
        new_status=payload.status,
        actor_id=payload.actor_id,
        actor_role=payload.actor_role,
        reason=payload.reason
    )


@app.get("/api/v1/admin/permissions", tags=["Super Admin"])
def get_permissions(db: Session = Depends(get_db)):
    perms = db.query(SellerPermission).all()
    return [
        {
            "id": p.id,
            "seller_id": p.seller_id,
            "category": p.category,
            "status": p.status,
            "granted_by": p.granted_by,
            "requires_drug_license_verification": p.requires_drug_license_verification
        }
        for p in perms
    ]


@app.post("/api/v1/admin/permissions/grant", tags=["Super Admin"])
def grant_permission(payload: CategoryPermissionRequest, db: Session = Depends(get_db)):
    return admin_service.grant_category_permission(
        db=db,
        seller_id=payload.seller_id,
        category=payload.category,
        status_val=payload.status,
        actor_id=payload.actor_id,
        actor_role=payload.actor_role,
        supporting_document_ref=payload.supporting_document_ref,
        reason=payload.reason
    )


@app.get("/api/v1/admin/prescriptions", tags=["Super Admin"])
def get_prescriptions(db: Session = Depends(get_db)):
    rxs = db.query(OrderPrescription).all()
    return [
        {
            "id": r.id,
            "order_id": r.order_id,
            "customer_id": r.customer_id,
            "prescription_url": r.prescription_url,
            "review_status": r.review_status,
            "reviewed_by": r.reviewed_by,
            "reviewer_role": r.reviewer_role,
            "rejection_reason": r.rejection_reason,
            "uploaded_at": r.uploaded_at.isoformat()
        }
        for r in rxs
    ]


@app.post("/api/v1/admin/prescriptions/review", tags=["Super Admin"])
def review_prescription(payload: PrescriptionReviewRequest, db: Session = Depends(get_db)):
    return admin_service.review_prescription(
        db=db,
        prescription_id=payload.prescription_id,
        decision=payload.decision,
        reviewer_id=payload.reviewer_id,
        reviewer_role=payload.reviewer_role,
        reason=payload.reason
    )


@app.post("/api/v1/agent/search", tags=["Agentic Commerce"])
def agentic_search(request: AgentSearchRequest, db: Session = Depends(get_db)):
    settings = admin_service.get_all_settings(db)
    
    enabled_categories = []
    if settings.get("homeopathy_enabled", True):
        enabled_categories.append("homeopathy")
    if settings.get("ayurvedic_enabled", False):
        enabled_categories.append("ayurvedic")
    if settings.get("allopathic_enabled", False):
        enabled_categories.append("allopathic")
    if settings.get("unani_enabled", False):
        enabled_categories.append("unani")
    if settings.get("siddha_enabled", False):
        enabled_categories.append("siddha")
    if settings.get("devices_enabled", False):
        enabled_categories.append("devices")
    if settings.get("otc_general_enabled", False):
        enabled_categories.append("otc_general")

    results = search_engine.search(
        db=db,
        query=request.query,
        pincode=request.pincode,
        enabled_categories=enabled_categories
    )

    return {
        "query": request.query,
        "pincode": request.pincode,
        "enabled_categories": enabled_categories,
        "total_matches": len(results),
        "results": results
    }


@app.post(
    "/api/v1/agent/cart/idempotent-checkout",
    response_model=CheckoutResponse,
    tags=["Agentic Commerce"]
)
def agentic_checkout(request: AgentCheckoutRequest, db: Session = Depends(get_db)):
    existing_payload = idempotency_service.check_existing_key(db, request.idempotency_key)
    if existing_payload:
        return CheckoutResponse(**existing_payload)

    settings = admin_service.get_all_settings(db)
    multi_seller_on = settings.get("multi_seller_mode_enabled", False)
    nearest_routing_on = settings.get("nearest_seller_routing_enabled", False)

    items_list = []
    requires_rx = False
    allocated_seller_id = "seller-apex"
    allocated_seller_name = "Apex Homoeo Central (Official Platform Depot)"

    for item in request.items:
        prod = db.query(CatalogProduct).filter(CatalogProduct.id == item.product_id).first()
        if prod and prod.requires_prescription:
            requires_rx = True

        target_seller_id = "seller-apex"
        if multi_seller_on:
            if nearest_routing_on:
                nearest = admin_service.resolve_nearest_seller_with_stock(
                    db=db,
                    product_id=item.product_id,
                    qty=item.qty,
                    customer_pincode=request.delivery_pincode
                )
                if nearest:
                    target_seller_id = nearest["seller_id"]
                    allocated_seller_id = nearest["seller_id"]
                    allocated_seller_name = nearest["seller_name"]
                else:
                    target_seller_id = item.seller_id or "seller-apex"
            else:
                target_seller_id = item.seller_id or "seller-apex"

        item_dict = item.dict()
        item_dict["seller_id"] = target_seller_id
        items_list.append(item_dict)

    request_hash = hashlib.sha256(
        json.dumps(items_list, sort_keys=True).encode("utf-8")
    ).hexdigest()

    idempotency_service.reserve_stock_atomic(db, items_list)

    total_amount = 0.0
    for item in items_list:
        inv = db.query(Inventory).filter(
            Inventory.product_id == item["product_id"],
            Inventory.seller_id == item["seller_id"]
        ).first()
        price = inv.price if inv else 108.0
        total_amount += price * item["qty"]

    order_id = f"1GOLI-{int(time.time()*1000)}-{uuid.uuid4().hex[:6]}"
    order_status = "PENDING_RX_REVIEW" if requires_rx else "CONFIRMED_ATOMIC"

    order_data = {
        "order_id": order_id,
        "idempotency_key": request.idempotency_key,
        "status": order_status,
        "total_amount": round(total_amount, 2),
        "delivery_estimate": "Today by 2:30 PM (Hyperlocal 1goli Cold-Chain Courier)",
        "carrier": "Hyperlocal ColdChain Courier (Box #19)",
        "allocated_seller_id": allocated_seller_id,
        "allocated_seller_name": allocated_seller_name,
        "requires_rx_approval": requires_rx,
        "created_at": datetime.utcnow().isoformat()
    }

    if requires_rx:
        rx_record = OrderPrescription(
            id=f"rx-{order_id}",
            order_id=order_id,
            customer_id="cust-abhishek",
            prescription_url=request.prescription_url or "https://docs.1goli.internal/rx/customer-upload.pdf",
            review_status="PENDING_RX_REVIEW",
            uploaded_at=datetime.utcnow()
        )
        db.add(rx_record)

    final_response = idempotency_service.record_completed_checkout(
        db=db,
        idempotency_key=request.idempotency_key,
        request_hash=request_hash,
        order_data=order_data
    )

    return CheckoutResponse(**final_response)


# -----------------------------------------------------------------
# Static Frontend Serving
# -----------------------------------------------------------------
import os

if os.path.exists("src"):
    app.mount("/src", StaticFiles(directory="src"), name="src")


@app.get("/", include_in_schema=False)
def serve_root():
    if os.path.exists("index.html"):
        return FileResponse("index.html")
    return {"message": "1goli Production API & Governance Engine is live"}

