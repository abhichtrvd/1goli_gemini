"""
1goli Health & Homeopathy Commerce API Gateway
Production FastAPI Application with Super Admin Control Center, Multi-Seller Governance,
Clinical Vector Search, Atomic Idempotency, and Compliance Gates.
"""

import json
import hashlib
import time
import uuid
from datetime import datetime, timezone
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, Depends, HTTPException, status, Request, Header, Body, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, HTMLResponse, PlainTextResponse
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
    OrderPrescription,
    SellerHealthMetric,
    OrderReturn,
    SellerPayoutRecord,
    SellerPayoutAdjustment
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
    PrescriptionReviewRequest,
    SellerDashboardMetrics,
    AccountHealthMetricsResponse,
    BulkInventoryUploadRequest,
    BulkInventoryUploadResponse,
    ReturnItemResponse,
    ReturnInspectionRequest,
    ReturnInspectionResponse,
    SellerSettlementResponse,
    CustomerReorderItem
)
from .search_service import DatabaseSemanticSearchEngine, generate_neural_embedding
from .idempotency import DatabaseIdempotencyService
from .admin_service import SuperAdminService
from .seller_central_service import (
    get_seller_dashboard_metrics,
    calculate_account_health,
    process_bulk_inventory_upload,
    get_seller_returns_list,
    process_return_inspection,
    get_seller_settlement_history,
    get_customer_reorder_history,
    create_seller_coupon,
    get_seller_coupons,
    toggle_seller_coupon_status,
    validate_and_apply_coupon,
    create_support_ticket,
    get_seller_support_tickets,
    reply_support_ticket,
    get_brand_registry_status,
    get_seller_university_articles,
    get_seller_university_article_by_slug,
    create_or_update_seller_university_article,
    create_fb1g_inbound_asn,
    receive_and_qc_fb1g_asn,
    generate_fefo_liquidation_recommendations,
    create_fefo_liquidation_campaign,
    get_b2b_wholesale_listings,
    create_b2b_bulk_po,
    get_seller_inventory,
    update_seller_inventory_item,
    get_seller_orders,
    update_seller_order_status
)
from .payment_service import RazorpayPaymentGatewayService
from .logistics_service import ShiprocketLogisticsService
from .feed_service import GoogleMerchantFeedService
from .seo_service import SEORenderingService
from .geo_service import GEOService
from .catalog_import_service import CatalogImportService
from .image_sourcing_service import ImageSourcingService
from .integration_service import integration_service
from .checkout_risk_service import checkout_risk_service
from .teleconsult_service import teleconsult_service
from .cart_recovery_service import cart_recovery_service
from .wallet_service import wallet_ledger_service
from .ai_brain_service import central_ai_brain_service
from .teleconsult_service import teleconsult_service
from .seller_risk_service import seller_risk_service
from .recommendation_pricing_deals_service import (
    recommendation_engine,
    pricing_intelligence_engine,
    deals_clearance_engine
)
from .whatsapp_cloud_service import whatsapp_cloud_service
from .voice_search_service import voice_search_service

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
payment_service = RazorpayPaymentGatewayService()
logistics_service = ShiprocketLogisticsService()
feed_service = GoogleMerchantFeedService()
seo_service = SEORenderingService()
geo_service = GEOService()
catalog_import_service = CatalogImportService()
image_sourcing_service = ImageSourcingService()


def seed_database_defaults(db: Session):
    admin_service.init_defaults(db)
    integration_service.init_default_integrations(db)

    # 1. Seed Sellers (Clearly flagged as synthetic fixtures for testing)
    sellers_data = [
        {"seller_id": "seller-apex", "seller_name": "Apex Homoeo Central (Official Platform Depot)", "city": "New Delhi", "state": "Delhi", "pincode": "110001", "latitude": 28.6139, "longitude": 77.2090, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 99.9, "on_time_delivery_sla": 99.4, "license_no": "DL-2024-HOM-001", "is_synthetic_fixture": True},
        {"seller_id": "seller-bareilly-dn", "seller_name": "DN Homoeo Global Distribution Hub (Bareilly)", "city": "Bareilly", "state": "Uttar Pradesh", "pincode": "243001", "latitude": 28.3670, "longitude": 79.4304, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 100.0, "on_time_delivery_sla": 99.8, "license_no": "UP-2024-WHO-882", "is_synthetic_fixture": True},
        {"seller_id": "seller-shanti-express", "seller_name": "Shanti Medicos Hyperlocal Express", "city": "New Delhi", "state": "Delhi", "pincode": "110016", "latitude": 28.5494, "longitude": 77.1995, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 98.7, "on_time_delivery_sla": 99.1, "license_no": "DL-2024-RET-114", "is_synthetic_fixture": True},
        {"seller_id": "seller-reckeweg-direct", "seller_name": "Dr. Reckeweg Official Brand Depot", "city": "Noida", "state": "Uttar Pradesh", "pincode": "201301", "latitude": 28.5355, "longitude": 77.3910, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 100.0, "on_time_delivery_sla": 97.8, "license_no": "UP-2024-WHO-991", "is_synthetic_fixture": True},
        {"seller_id": "seller-sbl-depot", "seller_name": "SBL Certified Distribution Hub", "city": "Gurugram", "state": "Haryana", "pincode": "122001", "latitude": 28.4595, "longitude": 77.0266, "status": "ACTIVE", "onboarding_status": "VERIFIED", "authenticity_score": 99.5, "on_time_delivery_sla": 98.2, "license_no": "HR-2024-WHO-440", "is_synthetic_fixture": True}
    ]
    for s in sellers_data:
        existing_s = db.query(Seller).filter(Seller.seller_id == s["seller_id"]).first()
        if not existing_s:
            db.add(Seller(**s))
        else:
            existing_s.is_synthetic_fixture = True

    # 2. Seed Documents
    sample_docs = [
        {"id": "doc-apex-gst", "seller_id": "seller-apex", "doc_type": "GST_CERTIFICATE", "doc_number": "07AAAAA0000A1Z5", "doc_url": "https://docs.1goli.internal/gst/apex.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-apex-dl", "seller_id": "seller-apex", "doc_type": "RETAIL_DRUG_LICENSE", "doc_number": "DL-2024-HOM-001", "doc_url": "https://docs.1goli.internal/dl/apex.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-dn-gst", "seller_id": "seller-bareilly-dn", "doc_type": "GST_CERTIFICATE", "doc_number": "09ABCDE1234F1Z9", "doc_url": "https://docs.1goli.internal/gst/bareilly_dn.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-dn-dl", "seller_id": "seller-bareilly-dn", "doc_type": "WHOLESALE_DRUG_LICENSE", "doc_number": "UP-2024-WHO-882", "doc_url": "https://docs.1goli.internal/dl/bareilly_dn.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-shanti-gst", "seller_id": "seller-shanti-express", "doc_type": "GST_CERTIFICATE", "doc_number": "07BBBBB1111B2Z4", "doc_url": "https://docs.1goli.internal/gst/shanti.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"},
        {"id": "doc-shanti-dl", "seller_id": "seller-shanti-express", "doc_type": "RETAIL_DRUG_LICENSE", "doc_number": "DL-2024-RET-114", "doc_url": "https://docs.1goli.internal/dl/shanti.pdf", "verification_status": "VERIFIED", "verified_by": "superadmin-1"}
    ]
    for d in sample_docs:
        if not db.query(SellerDocument).filter(SellerDocument.id == d["id"]).first():
            db.add(SellerDocument(**d))

    # 3. Seed Category Permissions
    sample_perms = [
        {"id": "perm-apex-homeo", "seller_id": "seller-apex", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-dn-homeo", "seller_id": "seller-bareilly-dn", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-shanti-homeo", "seller_id": "seller-shanti-express", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-reckeweg-homeo", "seller_id": "seller-reckeweg-direct", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"},
        {"id": "perm-sbl-homeo", "seller_id": "seller-sbl-depot", "category": "homeopathy", "status": "APPROVED", "granted_by": "superadmin-1"}
    ]
    for p in sample_perms:
        if not db.query(SellerPermission).filter(SellerPermission.id == p["id"]).first():
            db.add(SellerPermission(**p))

    # 3b. Seed Sample Returns for Seller Central testing
    sample_returns = [
        {
            "return_id": "ret-sample-101",
            "order_id": "1GOLI-SEED-RET1",
            "seller_id": "seller-apex",
            "customer_id": "cust-abhishek",
            "product_id": "prod-arnica",
            "quantity": 1,
            "refund_amount": 108.0,
            "return_reason": "DAMAGED_IN_TRANSIT",
            "status": "REQUESTED",
            "evidence_image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
            "is_restocked": False,
            "created_at": datetime.utcnow()
        }
    ]
    for r in sample_returns:
        if not db.query(OrderReturn).filter(OrderReturn.return_id == r["return_id"]).first():
            db.add(OrderReturn(**r))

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
# Amazon Seller Central Endpoints (Tier 1)
# -----------------------------------------------------------------

@app.get(
    "/api/v1/seller/{seller_id}/dashboard",
    response_model=SellerDashboardMetrics,
    tags=["Seller Central"]
)
def get_seller_dashboard(seller_id: str, db: Session = Depends(get_db)):
    try:
        return get_seller_dashboard_metrics(seller_id=seller_id, db=db)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get(
    "/api/v1/seller/{seller_id}/account-health",
    response_model=AccountHealthMetricsResponse,
    tags=["Seller Central"]
)
def get_seller_account_health(seller_id: str, db: Session = Depends(get_db)):
    try:
        return calculate_account_health(seller_id=seller_id, db=db)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.post(
    "/api/v1/seller/{seller_id}/inventory/bulk",
    response_model=BulkInventoryUploadResponse,
    tags=["Seller Central"]
)
def upload_bulk_inventory(seller_id: str, req: BulkInventoryUploadRequest, db: Session = Depends(get_db)):
    req.seller_id = seller_id
    try:
        return process_bulk_inventory_upload(req=req, db=db)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get(
    "/api/v1/seller/{seller_id}/returns",
    response_model=List[ReturnItemResponse],
    tags=["Seller Central"]
)
def get_seller_returns(seller_id: str, db: Session = Depends(get_db)):
    return get_seller_returns_list(seller_id=seller_id, db=db)


@app.post(
    "/api/v1/seller/{seller_id}/returns/{return_id}/inspect",
    response_model=ReturnInspectionResponse,
    tags=["Seller Central"]
)
def inspect_seller_return(
    seller_id: str,
    return_id: str,
    req: ReturnInspectionRequest,
    db: Session = Depends(get_db)
):
    try:
        return process_return_inspection(
            return_id=return_id,
            action=req.action,
            condition=req.condition,
            inspector_id=req.inspector_id,
            inspection_notes=req.inspection_notes or "Condition inspected by seller warehouse team",
            db=db
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get(
    "/api/v1/seller/{seller_id}/settlements",
    response_model=List[SellerSettlementResponse],
    tags=["Seller Central"]
)
def get_seller_settlements(seller_id: str, db: Session = Depends(get_db)):
    return get_seller_settlement_history(seller_id=seller_id, db=db)


@app.get(
    "/api/v1/seller/{seller_id}/inventory",
    tags=["Seller Central"]
)
def get_inventory_list(seller_id: str, db: Session = Depends(get_db)):
    try:
        return get_seller_inventory(seller_id=seller_id, db=db)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.put(
    "/api/v1/seller/{seller_id}/inventory/{product_id}",
    tags=["Seller Central"]
)
def update_inventory_sku(
    seller_id: str,
    product_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return update_seller_inventory_item(
            seller_id=seller_id,
            product_id=product_id,
            stock=int(payload["stock"]),
            price=float(payload["price"]),
            mrp=float(payload.get("mrp")) if payload.get("mrp") else None,
            batch_expiry=payload.get("batch_expiry"),
            db=db
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get(
    "/api/v1/seller/{seller_id}/orders",
    tags=["Seller Central"]
)
def list_seller_orders(
    seller_id: str,
    status: Optional[str] = None,
    db: Session = Depends(get_db)
):
    try:
        return get_seller_orders(seller_id=seller_id, status_filter=status, db=db)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.put(
    "/api/v1/seller/{seller_id}/orders/{order_id}/status",
    tags=["Seller Central"]
)
def update_seller_order(
    seller_id: str,
    order_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return update_seller_order_status(
            seller_id=seller_id,
            order_id=order_id,
            new_status=payload["status"],
            tracking_number=payload.get("tracking_number"),
            carrier=payload.get("carrier"),
            db=db
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get(
    "/api/v1/orders/reorder-history/{customer_id}",
    response_model=List[CustomerReorderItem],
    tags=["Buyer Experience"]
)
def get_reorder_history(customer_id: str = "cust-abhishek", db: Session = Depends(get_db)):
    return get_customer_reorder_history(customer_id=customer_id, db=db)


# -----------------------------------------------------------------
# Part A: Payment Gateway Endpoints (Razorpay)
# -----------------------------------------------------------------

@app.post("/api/v1/payment/create-order", tags=["Payment Gateway"])
def create_payment_order(
    order_id: str = Body(..., embed=True),
    amount_inr: float = Body(..., embed=True),
    customer_name: str = Body("Abhishek Chaturvedi", embed=True),
    db: Session = Depends(get_db)
):
    try:
        return payment_service.create_payment_order(
            db=db,
            order_id=order_id,
            amount_inr=amount_inr,
            customer_name=customer_name
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/v1/payment/webhook", tags=["Payment Gateway"])
async def razorpay_webhook(
    request: Request,
    x_razorpay_signature: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    raw_body = await request.body()
    try:
        return payment_service.process_payment_webhook(
            db=db,
            raw_body=raw_body,
            signature=x_razorpay_signature or ""
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


# -----------------------------------------------------------------
# Part A: Logistics & 3PL Aggregator Endpoints (Shiprocket)
# -----------------------------------------------------------------

@app.get("/api/v1/logistics/serviceability", tags=["Logistics & 3PL"])
def check_serviceability(
    pickup_pincode: str = "110001",
    delivery_pincode: str = "110001",
    weight_kg: float = 0.5,
    cod: bool = False
):
    return logistics_service.check_pincode_serviceability(
        pickup_pincode=pickup_pincode,
        delivery_pincode=delivery_pincode,
        weight_kg=weight_kg,
        cod=cod
    )


@app.post("/api/v1/logistics/create-shipment", tags=["Logistics & 3PL"])
def create_shipment(
    order_id: str = Body(..., embed=True),
    customer_name: str = Body(..., embed=True),
    customer_phone: str = Body("9876543210", embed=True),
    delivery_address: str = Body(..., embed=True),
    delivery_pincode: str = Body(..., embed=True),
    seller_id: str = Body("seller-apex", embed=True),
    preferred_courier: str = Body("Delhivery Express Surface", embed=True),
    db: Session = Depends(get_db)
):
    try:
        return logistics_service.create_shipment_for_order(
            db=db,
            order_id=order_id,
            customer_name=customer_name,
            customer_phone=customer_phone,
            delivery_address=delivery_address,
            delivery_pincode=delivery_pincode,
            seller_id=seller_id,
            preferred_courier=preferred_courier
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/v1/logistics/webhook", tags=["Logistics & 3PL"])
def logistics_webhook(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return logistics_service.process_logistics_webhook(db=db, webhook_payload=payload)


# -----------------------------------------------------------------
# Part B: Discoverability, Google Shopping, SEO & GEO Endpoints
# -----------------------------------------------------------------

@app.get("/api/v1/feeds/google-merchant.xml", response_class=Response, tags=["Discoverability"])
@app.get("/feeds/google-merchant.xml", response_class=Response, tags=["Discoverability"], include_in_schema=False)
def get_google_merchant_feed(db: Session = Depends(get_db)):
    xml_content, summary = feed_service.generate_merchant_xml(db=db)
    return Response(content=xml_content, media_type="application/xml")


@app.get("/sitemap.xml", response_class=Response, tags=["Discoverability"])
def get_sitemap_xml(db: Session = Depends(get_db)):
    xml_content = seo_service.generate_sitemap_xml(db=db)
    return Response(content=xml_content, media_type="application/xml")


@app.get("/robots.txt", response_class=PlainTextResponse, tags=["Discoverability"])
def get_robots_txt():
    return PlainTextResponse(seo_service.generate_robots_txt())


@app.get("/llms.txt", response_class=PlainTextResponse, tags=["Discoverability"])
@app.get("/.well-known/llms.txt", response_class=PlainTextResponse, tags=["Discoverability"], include_in_schema=False)
def get_llms_txt(db: Session = Depends(get_db)):
    return PlainTextResponse(geo_service.generate_llms_txt(db=db))


@app.get("/product/{product_id}", response_class=HTMLResponse, tags=["Discoverability"])
def get_product_ssr_page(product_id: str, db: Session = Depends(get_db)):
    html_content = seo_service.render_product_page_html(db=db, product_id=product_id)
    return HTMLResponse(content=html_content)


# -----------------------------------------------------------------
# Part C: Master Catalog CSV/Excel Import Endpoints
# -----------------------------------------------------------------

@app.post("/api/v1/catalog/import/preview", tags=["Catalog Operations"])
def preview_catalog_import(
    rows: List[Dict[str, str]] = Body(...),
    column_mapping: Optional[Dict[str, str]] = Body(None),
    db: Session = Depends(get_db)
):
    headers = list(rows[0].keys()) if rows else []
    mapping = catalog_import_service.auto_map_columns(headers, column_mapping)
    return catalog_import_service.validate_and_preview_import(db=db, rows=rows, column_mapping=mapping)


@app.post("/api/v1/catalog/import/commit", tags=["Catalog Operations"])
def commit_catalog_import(
    rows: List[Dict[str, str]] = Body(...),
    column_mapping: Optional[Dict[str, str]] = Body(None),
    admin_actor_id: str = Body("superadmin@1goli.com", embed=True),
    db: Session = Depends(get_db)
):
    headers = list(rows[0].keys()) if rows else []
    mapping = catalog_import_service.auto_map_columns(headers, column_mapping)
    try:
        return catalog_import_service.commit_import(
            db=db,
            rows=rows,
            column_mapping=mapping,
            admin_actor_id=admin_actor_id
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# -----------------------------------------------------------------
# Part C: Licensed Image Sourcing & Human Approval Queue Endpoints
# -----------------------------------------------------------------

@app.get("/api/v1/catalog/images/candidates", tags=["Catalog Operations"])
def get_image_candidates(
    filter_missing_only: bool = True,
    brand_filter: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return image_sourcing_service.search_licensed_candidate_images(
        db=db,
        filter_missing_only=filter_missing_only,
        brand_filter=brand_filter
    )


@app.get("/api/v1/catalog/images/review-queue", tags=["Catalog Operations"])
def get_image_review_queue():
    return image_sourcing_service.get_review_queue()


@app.post("/api/v1/catalog/images/approve", tags=["Catalog Operations"])
def approve_candidate_image(
    candidate_id: str = Body(..., embed=True),
    admin_actor_id: str = Body("superadmin@1goli.com", embed=True),
    db: Session = Depends(get_db)
):
    try:
        return image_sourcing_service.approve_image(
            db=db,
            candidate_id=candidate_id,
            admin_actor_id=admin_actor_id
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.post("/api/v1/catalog/images/bulk-approve", tags=["Catalog Operations"])
def bulk_approve_candidate_images(
    candidate_ids: List[str] = Body(..., embed=True),
    admin_actor_id: str = Body("superadmin@1goli.com", embed=True),
    db: Session = Depends(get_db)
):
    return image_sourcing_service.bulk_approve_images(
        db=db,
        candidate_ids=candidate_ids,
        admin_actor_id=admin_actor_id
    )


@app.get("/api/v1/catalog/images/placeholder/{product_id}", response_class=Response, tags=["Catalog Operations"])
def get_product_placeholder_svg(product_id: str, db: Session = Depends(get_db)):
    prod = db.query(CatalogProduct).filter(CatalogProduct.id == product_id).first()
    p_name = prod.name if prod else "Homeopathic Remedy"
    p_brand = prod.brand if prod else "1goli"
    p_cat = prod.category if prod else "Homeopathy"
    svg = image_sourcing_service.generate_branded_placeholder_svg(p_name, p_brand, p_cat)
    return Response(content=svg, media_type="image/svg+xml")


# -----------------------------------------------------------------
# Section 0: Admin-Configurable Integration Layer Endpoints
# -----------------------------------------------------------------

@app.get("/api/v1/admin/integrations", tags=["Integrations Layer"])
def get_all_integrations(db: Session = Depends(get_db)):
    return integration_service.get_all_integrations(db)


@app.post("/api/v1/admin/integrations/{integration_id}", tags=["Integrations Layer"])
def save_integration_config(
    integration_id: str,
    payload: Dict[str, Any] = Body(...),
    admin_actor_id: str = Header("superadmin@1goli.com"),
    db: Session = Depends(get_db)
):
    category = payload.get("category", "PAYMENT")
    provider = payload.get("provider", "RAZORPAY")
    credentials = payload.get("credentials", {})
    is_active = payload.get("is_active", True)
    is_sandbox = payload.get("is_sandbox", True)

    return integration_service.save_integration(
        db=db,
        integration_id=integration_id,
        category=category,
        provider=provider,
        credentials=credentials,
        is_active=is_active,
        is_sandbox=is_sandbox,
        actor_id=admin_actor_id
    )


@app.post("/api/v1/admin/integrations/{integration_id}/test-connection", tags=["Integrations Layer"])
def test_integration_connection(
    integration_id: str,
    admin_actor_id: str = Header("superadmin@1goli.com"),
    db: Session = Depends(get_db)
):
    return integration_service.test_connection(
        db=db,
        integration_id=integration_id,
        actor_id=admin_actor_id
    )


@app.post("/api/v1/admin/integrations/rotate-keys", tags=["Integrations Layer"])
def rotate_integration_encryption_keys(
    payload: Dict[str, Any] = Body(...),
    admin_actor_id: str = Header("superadmin@1goli.com"),
    db: Session = Depends(get_db)
):
    new_key = payload.get("new_encryption_key")
    if not new_key or len(new_key) < 16:
        raise HTTPException(status_code=400, detail="New encryption secret must be at least 16 characters long.")
    return integration_service.rotate_all_stored_credentials(
        db=db,
        new_master_secret=new_key,
        actor_id=admin_actor_id
    )



# -----------------------------------------------------------------
# Section 1: Unified GoKwik Checkout & Risk Endpoints
# -----------------------------------------------------------------

@app.get("/api/v1/checkout/pincode-intel/{pincode}", tags=["Unified Checkout"])
def get_pincode_intelligence(pincode: str):
    return checkout_risk_service.lookup_pincode_intelligence(pincode)


@app.post("/api/v1/checkout/user-address", tags=["Unified Checkout"])
def save_user_address(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return checkout_risk_service.save_user_address(
        db=db,
        user_id=payload.get("user_id", "cust-abhishek"),
        name=payload["name"],
        phone=payload["phone"],
        address_line=payload["address_line"],
        pincode=payload["pincode"],
        is_default=payload.get("is_default", False)
    )


@app.get("/api/v1/checkout/user-addresses/{user_id}", tags=["Unified Checkout"])
def get_user_addresses(user_id: str, db: Session = Depends(get_db)):
    return checkout_risk_service.get_user_addresses(db, user_id)


@app.post("/api/v1/checkout/evaluate-cod-risk", tags=["Unified Checkout"])
def evaluate_cod_risk(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return checkout_risk_service.evaluate_cod_rto_risk(
        db=db,
        customer_id=payload.get("customer_id", "cust-abhishek"),
        delivery_pincode=payload.get("delivery_pincode", "110001"),
        order_amount=float(payload.get("order_amount", 288.0))
    )


@app.post("/api/v1/checkout/abandoned-cart", tags=["Unified Checkout"])
def record_abandoned_cart(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return cart_recovery_service.record_abandoned_cart(
        db=db,
        cart_items=payload.get("cart_items", []),
        total_amount=float(payload.get("total_amount", 0.0)),
        user_id=payload.get("user_id", "cust-abhishek"),
        phone=payload.get("phone", "9876543210"),
        email=payload.get("email", "customer@1goli.com")
    )


@app.post("/api/v1/checkout/abandoned-cart/{cart_id}/trigger-recovery", tags=["Unified Checkout"])
def trigger_cart_recovery(cart_id: str, channel: str = Body("WHATSAPP", embed=True), db: Session = Depends(get_db)):
    try:
        return cart_recovery_service.trigger_recovery_dispatch(db, cart_id, channel)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.post("/api/v1/checkout/abandoned-cart/{cart_id}/claim", tags=["Unified Checkout"])
def claim_recovery_cart(cart_id: str, db: Session = Depends(get_db)):
    return cart_recovery_service.claim_recovery_cart(db, cart_id)


# -----------------------------------------------------------------
# Section 3: Doctor Video Teleconsultation Endpoints
# -----------------------------------------------------------------

@app.post("/api/v1/teleconsult/create-room", tags=["Doctor Teleconsultation"])
def create_teleconsult_room(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return teleconsult_service.create_consultation_room(
        db=db,
        doctor_id=payload.get("doctor_id", "doc-sharma-bareilly"),
        doctor_name=payload.get("doctor_name", "Dr. A. K. Sharma (MD Homeo)"),
        patient_id=payload.get("patient_id", "cust-abhishek"),
        patient_name=payload.get("patient_name", "Abhishek Chaturvedi"),
        specialty=payload.get("specialty", "Classical Homeopathy & Chronic Care")
    )


@app.post("/api/v1/teleconsult/book", tags=["Doctor Teleconsultation"])
def book_teleconsult_appointment(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return teleconsult_service.book_appointment(
            db=db,
            patient_name=payload.get("patient_name", "Abhishek Chaturvedi"),
            patient_phone=payload.get("patient_phone", "+91 98765 43210"),
            doctor_id=payload.get("doctor_id", "doc-sharma-bhms"),
            doctor_name=payload.get("doctor_name", "Dr. A. K. Sharma (MD Homeopathy)"),
            consultation_type=payload.get("consultation_type", "VIDEO"),
            notes=payload.get("notes", "Instant live video teleconsultation")
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/v1/teleconsult/prescribe", tags=["Doctor Teleconsultation"])
def issue_prescription(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return teleconsult_service.issue_digital_prescription(
            db=db,
            booking_id=payload["booking_id"],
            doctor_id=payload.get("doctor_id", "doc-sharma-bhms"),
            diagnosis=payload.get("diagnosis", "Acute Joint Strain & Inflammation (Clinical Homeopathy)"),
            prescribed_items=payload.get("prescribed_items", [
                {"sku_id": "prod-arnica", "name": "Arnica Montana 200CH", "potency": "200CH", "dosage": "4 pills morning and night", "price": 108.0, "mrp": 140.0},
                {"sku_id": "prod-rhus-tox", "name": "Rhus Toxicodendron 30CH", "potency": "30CH", "dosage": "4 pills 3 times daily", "price": 115.0, "mrp": 150.0}
            ])
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/v1/teleconsult/convert-rx-to-cart", tags=["Doctor Teleconsultation"])
def convert_prescription(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return teleconsult_service.convert_prescription_to_cart(
            db=db,
            prescription_id=payload["prescription_id"]
        )
    except Exception as e:
        raise HTTPException(status_code=404, detail=str(e))


# -----------------------------------------------------------------
# Section 5: Seller Central Tier 2 & Tier 3 Endpoints
# -----------------------------------------------------------------

@app.post("/api/v1/seller/coupons", tags=["Seller Promotions"])
def create_coupon(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return create_seller_coupon(
            db=db,
            seller_id=payload["seller_id"],
            code=payload["code"],
            discount_type=payload.get("discount_type", "PERCENTAGE"),
            discount_value=float(payload.get("discount_value", 10.0)),
            min_order_amount=float(payload.get("min_order_amount", 200.0)),
            budget_cap=float(payload.get("budget_cap", 5000.0)),
            max_discount_cap=float(payload.get("max_discount_cap", 100.0)) if payload.get("max_discount_cap") else None
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/api/v1/seller/coupons/{seller_id}", tags=["Seller Promotions"])
def list_seller_coupons(seller_id: str, db: Session = Depends(get_db)):
    return get_seller_coupons(db, seller_id)


@app.post("/api/v1/cart/apply-coupon", tags=["Seller Promotions"])
def apply_coupon(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return validate_and_apply_coupon(
        db=db,
        code=payload["code"],
        cart_amount=float(payload["cart_amount"])
    )


@app.post("/api/v1/seller/tickets", tags=["Seller Support"])
def create_ticket(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return create_support_ticket(
        db=db,
        seller_id=payload["seller_id"],
        subject=payload["subject"],
        category=payload.get("category", "PAYMENTS"),
        priority=payload.get("priority", "MEDIUM"),
        initial_message=payload.get("message", "")
    )


@app.get("/api/v1/seller/tickets/{seller_id}", tags=["Seller Support"])
def list_tickets(seller_id: str, db: Session = Depends(get_db)):
    return get_seller_support_tickets(db, seller_id)


@app.post("/api/v1/seller/tickets/{ticket_id}/reply", tags=["Seller Support"])
def reply_ticket(ticket_id: str, payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return reply_support_ticket(
            db=db,
            ticket_id=ticket_id,
            sender_id=payload["sender_id"],
            sender_role=payload.get("sender_role", "SELLER"),
            message_text=payload["message"],
            new_status=payload.get("status")
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/v1/seller/fb1g-status/{seller_id}", tags=["Seller Warehousing"])
def get_fb1g_status(seller_id: str, db: Session = Depends(get_db)):
    return get_fulfilled_by_1goli_consignment_status(db, seller_id)


@app.get("/api/v1/catalog/brand-registry/{brand_name}", tags=["Brand Registry"])
def get_brand_registry(brand_name: str, db: Session = Depends(get_db)):
    return get_brand_registry_status(db, brand_name)


# -----------------------------------------------------------------
# Section 7: Triple-Wallet Double-Entry Ledger Endpoints
# -----------------------------------------------------------------

@app.post("/api/v1/wallet/order-settlement", tags=["Financial Ledger"])
def process_order_settlement(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return wallet_ledger_service.process_order_escrow_settlement(
        db=db,
        order_id=payload["order_id"],
        customer_id=payload.get("customer_id", "cust-abhishek"),
        seller_id=payload.get("seller_id", "seller-bareilly-dn"),
        gross_gmv=float(payload["gross_gmv"])
    )


@app.post("/api/v1/admin/wallet/freeze-toggle", tags=["Financial Ledger"])
def toggle_wallet_freeze(
    payload: Dict[str, Any] = Body(...),
    admin_actor_id: str = Header("superadmin@1goli.com"),
    db: Session = Depends(get_db)
):
    try:
        return wallet_ledger_service.freeze_account(
            db=db,
            account_id=payload["account_id"],
            freeze=payload["is_frozen"],
            reason=payload.get("reason", "Admin Compliance Action"),
            actor_id=admin_actor_id
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# -----------------------------------------------------------------
# Section 6: Central AI Brain, Recommendations & Ad Auction
# -----------------------------------------------------------------

@app.get("/api/v1/ai-brain/mode", tags=["AI Brain"])
def get_ai_brain_mode(db: Session = Depends(get_db)):
    return {"mode": central_ai_brain_service.get_brain_mode(db)}


@app.post("/api/v1/ai-brain/mode", tags=["AI Brain"])
def set_ai_brain_mode(
    mode: str = Body(..., embed=True),
    admin_actor_id: str = Header("superadmin@1goli.com"),
    db: Session = Depends(get_db)
):
    try:
        return central_ai_brain_service.set_brain_mode(db, mode, admin_actor_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/v1/ai-brain/autonomous-cycle", tags=["AI Brain"])
def run_autonomous_cycle(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return central_ai_brain_service.execute_autonomous_cycle(
        db=db,
        trigger_event=payload.get("trigger_event", "DEMAND_SURGE"),
        observation=payload.get("observation", {}),
        proposed_action=payload.get("proposed_action", {})
    )


@app.get("/api/v1/ai-brain/recommendations/{product_id}", tags=["AI Brain"])
def get_recommendations(product_id: str, db: Session = Depends(get_db)):
    return central_ai_brain_service.get_product_recommendations(db, product_id)


@app.post("/api/v1/ai-brain/cpc-ad-auction", tags=["AI Brain"])
def run_cpc_auction(payload: Dict[str, Any] = Body(...)):
    return central_ai_brain_service.run_cpc_ad_auction(
        keyword=payload.get("keyword", "homeopathy dilution"),
        bids=payload.get("bids", [])
    )


# -----------------------------------------------------------------
# Section 7: Seller Fraud Risk Scoring Engine
# -----------------------------------------------------------------

@app.post("/api/v1/admin/seller-risk/evaluate", tags=["Seller Fraud Risk"])
def evaluate_seller_risk(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return seller_risk_service.evaluate_seller_fraud_risk(
            db=db,
            seller_id=payload["seller_id"],
            recent_complaints=int(payload.get("recent_complaints", 0)),
            unfulfilled_rate_pct=float(payload.get("unfulfilled_rate_pct", 0.0)),
            tampered_returns_count=int(payload.get("tampered_returns_count", 0))
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# -----------------------------------------------------------------
# Section 8: Unified High-Conversion Checkout Path
# -----------------------------------------------------------------

@app.post("/api/v1/checkout/unified-order", tags=["Unified Checkout"])
def unified_checkout_order(
    request: AgentCheckoutRequest,
    db: Session = Depends(get_db)
):
    """
    Unified GoKwik-style checkout path with Address Intelligence, Saved Address Recall,
    Composite COD/RTO Risk Scoring, and Atomic Database-Backed Stock Reservation.
    """
    # 1. Idempotency Check
    existing_payload = idempotency_service.check_existing_key(db, request.idempotency_key)
    if existing_payload:
        return CheckoutResponse(**existing_payload)

    # 2. Address Intelligence & COD Risk Scoring
    addr_info = checkout_risk_service.lookup_pincode_intelligence(request.delivery_pincode)
    
    total_est = sum(item.qty * 108.0 for item in request.items)
    risk_info = checkout_risk_service.evaluate_cod_rto_risk(
        db=db,
        customer_id=request.customer_name or "cust-guest",
        delivery_pincode=request.delivery_pincode,
        order_amount=total_est
    )

    # 3. Item & Multi-Seller Routing
    items_list = []
    requires_rx = False
    allocated_seller_id = "seller-bareilly-dn"
    allocated_seller_name = "Bareilly Central DN Hub"

    for item in request.items:
        prod = db.query(CatalogProduct).filter(CatalogProduct.id == item.product_id).first()
        if prod and prod.requires_prescription:
            requires_rx = True

        target_seller_id = item.seller_id or "seller-bareilly-dn"
        item_dict = item.dict()
        item_dict["seller_id"] = target_seller_id
        items_list.append(item_dict)

    request_hash = hashlib.sha256(
        json.dumps(items_list, sort_keys=True).encode("utf-8")
    ).hexdigest()

    # 4. Atomic Stock Reservation (Immediate rollback & 409 if race condition/depleted)
    idempotency_service.reserve_stock_atomic(db, items_list)

    total_amount = 0.0
    for item in items_list:
        inv = db.query(Inventory).filter(
            Inventory.product_id == item["product_id"],
            Inventory.seller_id == item["seller_id"]
        ).first()
        price = inv.price if inv else 108.0
        total_amount += (price * item["qty"])

    order_id = f"ORDER-UNIFIED-{int(time.time()*1000)}-{uuid.uuid4().hex[:4].upper()}"

    order_data = {
        "order_id": order_id,
        "idempotency_key": request.idempotency_key,
        "customer_name": request.customer_name or "Abhishek Roy",
        "delivery_pincode": request.delivery_pincode,
        "delivery_city": addr_info["city"],
        "delivery_state": addr_info["state"],
        "delivery_tier": addr_info["tier"],
        "total_amount": round(total_amount, 2),
        "payment_mode": request.payment_mode or ("COD" if risk_info["cod_allowed"] else "PREPAID_UPI"),
        "cod_rto_risk_score": risk_info["rto_risk_score"],
        "allocated_seller_id": allocated_seller_id,
        "allocated_seller_name": allocated_seller_name,
        "status": "CONFIRMED_ATOMIC",
        "delivery_estimate": "Tomorrow by 11:00 AM",
        "carrier": "Shiprocket Express (Cold Chain)",
        "requires_prescription": requires_rx,
        "message": f"Order {order_id} atomically reserved and confirmed via unified checkout.",
        "items": items_list,
        "created_at": datetime.now(timezone.utc).isoformat()
    }

    resp = idempotency_service.record_completed_checkout(
        db=db,
        idempotency_key=request.idempotency_key,
        request_hash=request_hash,
        order_data=order_data
    )

    return CheckoutResponse(**resp)


# -----------------------------------------------------------------
# Section 9: Recommendations, Pricing Intelligence & Deals Engine
# -----------------------------------------------------------------

@app.get("/api/v1/recommendations/also-bought/{product_id}", tags=["Recommendations"])
def get_customers_also_bought(product_id: str, limit: int = 4, db: Session = Depends(get_db)):
    return recommendation_engine.get_customers_also_bought(db, product_id, limit)


@app.get("/api/v1/recommendations/related/{product_id}", tags=["Recommendations"])
def get_related_products(product_id: str, limit: int = 4, db: Session = Depends(get_db)):
    return recommendation_engine.get_related_products_hybrid(db, product_id, limit)


@app.get("/api/v1/recommendations/personalized/{customer_id}", tags=["Recommendations"])
def get_personalized_recommendations(customer_id: str, limit: int = 4, db: Session = Depends(get_db)):
    return recommendation_engine.get_personalized_recommendations(db, customer_id, limit)


@app.post("/api/v1/pricing/seller-suggestion", tags=["Pricing Intelligence"])
def get_seller_price_suggestion(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return pricing_intelligence_engine.generate_seller_price_suggestion(
            db=db,
            seller_id=payload["seller_id"],
            product_id=payload["product_id"],
            seller_cost_base=payload.get("seller_cost_base"),
            min_margin_pct=float(payload.get("min_margin_pct", 12.0))
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/v1/deals/clearance-candidates", tags=["Clearance Deals"])
def list_clearance_candidates(seller_id: Optional[str] = None, min_stock: int = 15, db: Session = Depends(get_db)):
    return deals_clearance_engine.identify_clearance_candidates(db, seller_id=seller_id, min_stock=min_stock)


@app.post("/api/v1/deals/propose", tags=["Clearance Deals"])
def propose_clearance_deal(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    try:
        return deals_clearance_engine.propose_clearance_deal(
            db=db,
            seller_id=payload["seller_id"],
            product_id=payload["product_id"],
            deal_discount_pct=float(payload.get("deal_discount_pct", 20.0)),
            deal_duration_days=int(payload.get("deal_duration_days", 7))
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.post("/api/v1/deals/approve", tags=["Clearance Deals"])
def approve_clearance_deal(payload: Dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    return deals_clearance_engine.approve_clearance_deal(
        db=db,
        deal_id=payload["deal_id"],
        admin_actor_id=payload.get("admin_actor_id", "superadmin@1goli.com")
    )


# -----------------------------------------------------------------
# Section 10: WhatsApp Business Cloud API & Conversational Commerce
# -----------------------------------------------------------------

@app.get("/api/v1/whatsapp/webhook", tags=["WhatsApp Business API"])
def verify_whatsapp_webhook(
    request: Request,
    db: Session = Depends(get_db)
):
    params = request.query_params
    mode = params.get("hub.mode")
    token = params.get("hub.verify_token")
    challenge = params.get("hub.challenge")

    verified_challenge = whatsapp_cloud_service.verify_webhook(mode, token, challenge, db)
    if verified_challenge is not None:
        return PlainTextResponse(content=str(verified_challenge), status_code=200)
    raise HTTPException(status_code=403, detail="WhatsApp Webhook Verification Failed: Invalid verification token.")


@app.post("/api/v1/whatsapp/webhook", tags=["WhatsApp Business API"])
def receive_whatsapp_webhook(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return whatsapp_cloud_service.process_incoming_webhook_event(payload, db)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"WhatsApp webhook processing error: {str(e)}")


@app.post("/api/v1/whatsapp/send-template", tags=["WhatsApp Business API"])
def send_whatsapp_template(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    template_type = payload.get("template_type", "ORDER_CONFIRMATION")
    phone = payload.get("phone", "919876543210")

    if template_type == "ORDER_CONFIRMATION":
        return whatsapp_cloud_service.send_order_confirmation_template(
            phone=phone,
            order_id=payload.get("order_id", "ORDER-101"),
            amount=float(payload.get("amount", 299.0)),
            items_summary=payload.get("items_summary", "Arnica Montana 200CH (x1)"),
            db=db
        )
    elif template_type == "CART_RECOVERY":
        return whatsapp_cloud_service.send_abandoned_cart_recovery_template(
            phone=phone,
            cart_id=payload.get("cart_id", "cart-101"),
            recovery_url=payload.get("recovery_url", "https://1goli.com/checkout?recover=cart-101"),
            discount_code=payload.get("discount_code", "RECOVER5-9842"),
            db=db
        )
    else:
        raise HTTPException(status_code=400, detail=f"Unsupported template type '{template_type}'.")


# -----------------------------------------------------------------
# Section 11: Voice Search & Multi-Lingual Speech-to-Text
# -----------------------------------------------------------------

@app.post("/api/v1/search/voice", tags=["Voice Commerce"])
def search_by_voice(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    return voice_search_service.transcribe_and_search(
        audio_base64=payload.get("audio_base64"),
        transcript_text=payload.get("transcript_text"),
        language_code=payload.get("language_code", "hi-IN"),
        limit=int(payload.get("limit", 5)),
        db=db
    )


# -----------------------------------------------------------------
# Section 12: Seller Central Tier 2 (Coupons, Support & University)
# -----------------------------------------------------------------

@app.get("/api/v1/seller/{seller_id}/coupons", tags=["Seller Central - Coupons"])
def list_seller_coupons(seller_id: str, db: Session = Depends(get_db)):
    return get_seller_coupons(db, seller_id)


@app.post("/api/v1/seller/{seller_id}/coupons", tags=["Seller Central - Coupons"])
def create_new_seller_coupon(
    seller_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return create_seller_coupon(
            db=db,
            seller_id=seller_id,
            code=payload["code"],
            discount_type=payload.get("discount_type", "PERCENTAGE"),
            discount_value=float(payload.get("discount_value", 10.0)),
            min_order_amount=float(payload.get("min_order_amount", 200.0)),
            budget_cap=float(payload.get("budget_cap", 5000.0)),
            max_discount_cap=float(payload["max_discount_cap"]) if payload.get("max_discount_cap") else None
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.put("/api/v1/seller/{seller_id}/coupons/{coupon_id}/toggle", tags=["Seller Central - Coupons"])
def toggle_coupon_status(
    seller_id: str,
    coupon_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return toggle_seller_coupon_status(
            db=db,
            coupon_id=coupon_id,
            seller_id=seller_id,
            is_active=bool(payload.get("is_active", True))
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/v1/seller/{seller_id}/support/tickets", tags=["Seller Central - Support"])
def list_seller_support_tickets(seller_id: str, db: Session = Depends(get_db)):
    return get_seller_support_tickets(db, seller_id)


@app.post("/api/v1/seller/{seller_id}/support/tickets", tags=["Seller Central - Support"])
def create_seller_support_ticket_route(
    seller_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    return create_support_ticket(
        db=db,
        seller_id=seller_id,
        subject=payload["subject"],
        category=payload.get("category", "PAYMENTS"),
        priority=payload.get("priority", "MEDIUM"),
        initial_message=payload.get("message", ""),
        attachment_url=payload.get("attachment_url")
    )


@app.post("/api/v1/seller/support/tickets/{ticket_id}/reply", tags=["Seller Central - Support"])
def reply_seller_support_ticket_route(
    ticket_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return reply_support_ticket(
            db=db,
            ticket_id=ticket_id,
            sender_id=payload["sender_id"],
            sender_role=payload.get("sender_role", "SELLER"),
            message_text=payload["message"],
            attachment_url=payload.get("attachment_url"),
            new_status=payload.get("new_status")
        )
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.get("/api/v1/seller/university/articles", tags=["Seller Central - University"])
def list_seller_university_articles(
    category: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    return get_seller_university_articles(db, category=category, search=search)


@app.get("/api/v1/seller/university/articles/{slug}", tags=["Seller Central - University"])
def get_seller_university_article_detail(slug: str, db: Session = Depends(get_db)):
    try:
        return get_seller_university_article_by_slug(db, slug)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@app.post("/api/v1/admin/university/articles", tags=["Seller Central - University CMS"])
def save_seller_university_article(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    return create_or_update_seller_university_article(
        db=db,
        article_data=payload,
        admin_id=payload.get("admin_id", "superadmin@1goli.com")
    )


# -----------------------------------------------------------------
# Tier 3: FB1G, FEFO Liquidation & B2B Wholesale Sourcing Routes
# -----------------------------------------------------------------

@app.post("/api/v1/seller/{seller_id}/fb1g/asns", tags=["Seller Central - FB1G"])
def create_fb1g_asn_route(
    seller_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return create_fb1g_inbound_asn(db, seller_id, payload)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/api/v1/seller/fb1g/asns/{asn_id}/qc-receive", tags=["Seller Central - FB1G"])
def receive_and_qc_fb1g_asn_route(
    asn_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return receive_and_qc_fb1g_asn(
            db=db,
            asn_id=asn_id,
            qc_inspector_id=payload.get("inspector_id", "qc-bareilly-central"),
            passed_units=int(payload.get("passed_units", 0)),
            rejected_units=int(payload.get("rejected_units", 0)),
            notes=payload.get("notes", "Batch barcodes & packaging integrity verified at Bareilly central depot.")
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/api/v1/seller/{seller_id}/inventory/fefo-recommendations", tags=["Seller Central - FEFO"])
def get_fefo_recommendations_route(seller_id: str, db: Session = Depends(get_db)):
    return generate_fefo_liquidation_recommendations(db, seller_id)


@app.post("/api/v1/seller/{seller_id}/inventory/fefo-campaigns", tags=["Seller Central - FEFO"])
def create_fefo_campaign_route(
    seller_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return create_fefo_liquidation_campaign(db, seller_id, payload)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/api/v1/seller/b2b/wholesale-listings", tags=["Seller Central - B2B Sourcing"])
def list_b2b_wholesale_listings_route(brand: Optional[str] = None, db: Session = Depends(get_db)):
    return get_b2b_wholesale_listings(db, brand_name=brand)


@app.post("/api/v1/seller/{buyer_seller_id}/b2b/purchase-orders", tags=["Seller Central - B2B Sourcing"])
def place_b2b_purchase_order_route(
    buyer_seller_id: str,
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    try:
        return create_b2b_bulk_po(
            db=db,
            buyer_seller_id=buyer_seller_id,
            listing_id=payload["listing_id"],
            cartons_ordered=int(payload["cartons_ordered"])
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


# -----------------------------------------------------------------
# Section 9: Teleconsultation & Doctor Video Commerce Routes
# -----------------------------------------------------------------

@app.post("/api/v1/teleconsult/appointments/book", tags=["Doctor Teleconsultation"])
def book_teleconsultation_appointment_route(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    return teleconsult_service.book_appointment(
        db=db,
        patient_name=payload["patient_name"],
        patient_phone=payload["patient_phone"],
        doctor_id=payload.get("doctor_id", "doc-sharma-bhms"),
        doctor_name=payload.get("doctor_name", "Dr. A. K. Sharma (MD Homeopathy)"),
        consultation_type=payload.get("consultation_type", "VIDEO"),
        notes=payload.get("notes", "Homeopathic consultation")
    )


@app.post("/api/v1/teleconsult/prescriptions/issue", tags=["Doctor Teleconsultation"])
def issue_digital_prescription_route(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    return teleconsult_service.issue_digital_prescription(
        db=db,
        booking_id=payload["booking_id"],
        doctor_id=payload.get("doctor_id", "doc-sharma-bhms"),
        diagnosis=payload["diagnosis"],
        prescribed_items=payload.get("items", [])
    )


@app.post("/api/v1/teleconsult/prescriptions/{prescription_id}/to-cart", tags=["Doctor Teleconsultation"])
def convert_prescription_to_cart_route(prescription_id: str, db: Session = Depends(get_db)):
    try:
        return teleconsult_service.convert_prescription_to_cart(db, prescription_id)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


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

