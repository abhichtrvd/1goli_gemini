"""
1goli Ecommerce — Database Schema & Data Models
PostgreSQL + pgvector schema for health commerce, platform control, multi-seller lifecycle, and compliance.
"""

from typing import List, Optional, Dict, Any
from datetime import datetime
from pydantic import BaseModel, Field


# ---------------------------------------------------------
# Part B Enums & Schemas
# ---------------------------------------------------------

class SellerLifecycleState(str):
    ACTIVE = "ACTIVE"
    HIDDEN = "HIDDEN"
    SUSPENDED = "SUSPENDED"
    ARCHIVED = "ARCHIVED"
    DELETED = "DELETED"


class OnboardingStatus(str):
    DOCUMENTS_SUBMITTED = "DOCUMENTS_SUBMITTED"
    UNDER_REVIEW = "UNDER_REVIEW"
    VERIFIED = "VERIFIED"
    REJECTED = "REJECTED"
    CHANGES_REQUESTED = "CHANGES_REQUESTED"


class DocumentType(str):
    GST_CERTIFICATE = "GST_CERTIFICATE"
    PAN_CARD = "PAN_CARD"
    RETAIL_DRUG_LICENSE = "RETAIL_DRUG_LICENSE"
    WHOLESALE_DRUG_LICENSE = "WHOLESALE_DRUG_LICENSE"
    PHARMACIST_REGISTRATION = "PHARMACIST_REGISTRATION"


class DocumentStatus(str):
    PENDING = "PENDING"
    VERIFIED = "VERIFIED"
    REJECTED = "REJECTED"
    CHANGES_REQUESTED = "CHANGES_REQUESTED"


class CategoryPermissionStatus(str):
    REQUESTED = "REQUESTED"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    REVOKED = "REVOKED"


class PrescriptionReviewStatus(str):
    PENDING_RX_REVIEW = "PENDING_RX_REVIEW"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"


# ---------------------------------------------------------
# Admin Control Schemas
# ---------------------------------------------------------

class PlatformSettingUpdate(BaseModel):
    key: str
    value: Any
    actor_id: str = "superadmin-1"
    actor_role: str = "SUPER_ADMIN"
    reason: Optional[str] = "Admin platform configuration update"


class PlatformSettingsResponse(BaseModel):
    multi_seller_mode_enabled: bool = False
    nearest_seller_routing_enabled: bool = False
    homeopathy_enabled: bool = True
    ayurvedic_enabled: bool = False
    allopathic_enabled: bool = False
    unani_enabled: bool = False
    siddha_enabled: bool = False
    devices_enabled: bool = False
    otc_general_enabled: bool = False
    pharmacist_only_rx_review: bool = False


class AuditLogEntry(BaseModel):
    id: int
    actor_id: str
    actor_role: str
    action_type: str
    entity_id: str
    old_value: Optional[str] = None
    new_value: Optional[str] = None
    reason: Optional[str] = None
    timestamp: str


class SellerLifecycleTransitionRequest(BaseModel):
    target_state: str
    actor_id: str = "superadmin-1"
    actor_role: str = "SUPER_ADMIN"
    reason: str
    evidence: Optional[str] = None


class DocumentVerificationRequest(BaseModel):
    document_id: str
    status: str  # VERIFIED, REJECTED, CHANGES_REQUESTED
    actor_id: str = "superadmin-1"
    actor_role: str = "SUPER_ADMIN"
    reason: Optional[str] = None


class CategoryPermissionRequest(BaseModel):
    seller_id: str
    category: str
    status: str  # APPROVED, REJECTED, REVOKED
    actor_id: str = "superadmin-1"
    actor_role: str = "SUPER_ADMIN"
    supporting_document_ref: Optional[str] = None
    reason: Optional[str] = None


class PrescriptionReviewRequest(BaseModel):
    prescription_id: str
    decision: str  # APPROVED, REJECTED
    reviewer_id: str
    reviewer_role: str  # admin, pharmacist
    reason: Optional[str] = None


# ---------------------------------------------------------
# Commerce & Catalog Schemas
# ---------------------------------------------------------

class SellerScorecardSchema(BaseModel):
    seller_id: str
    seller_name: str
    city: str
    authenticity_score: float
    on_time_delivery_sla: float
    customer_rating: float
    total_reviews: int
    pharmacist_on_staff: bool = True
    return_rate: float
    license_no: str


class SellerOfferSchema(BaseModel):
    id: str
    seller_id: str
    seller_name: str
    seller_city: str
    seller_badge: str
    badge_type: str
    price: float
    mrp: float
    discount_percent: int
    delivery_sla: str
    delivery_date_estimate: str
    in_stock_count: int
    is_cold_chain: bool = True
    batch_expiry: str
    carrier_partner: str


class ProductSchema(BaseModel):
    id: str
    name: str
    hindi_name: str
    latin_name: str
    brand: str
    category: str
    form: str
    pack_size: str
    default_potency: str
    available_potencies: List[str]
    mrp: float
    best_price: float
    indicative_uses: List[str]
    symptoms_hindi: List[str]
    full_composition: str
    dosage_guide: str
    verified_by_pharmacist: bool = True
    safety_warning: str
    requires_prescription: bool = False
    total_sellers: int
    image: str
    consumption_days: int = 30
    seller_offers: List[SellerOfferSchema] = []


class AgentSearchRequest(BaseModel):
    query: str
    pincode: str = "110001"
    max_sla_hours: Optional[int] = None
    min_authenticity_score: Optional[float] = 98.0
    language: Optional[str] = "en"


class AgentCartItem(BaseModel):
    product_id: str
    potency: str
    seller_id: Optional[str] = "seller-apex"
    seller_offer_id: Optional[str] = None
    qty: int = 1


class AgentCheckoutRequest(BaseModel):
    idempotency_key: str = Field(description="Unique UUID string to guarantee zero double-charging")
    items: List[AgentCartItem]
    delivery_pincode: str
    payment_mode: str = "UPI_AUTO"
    prescription_id: Optional[str] = None
    prescription_url: Optional[str] = None


class CheckoutResponse(BaseModel):
    order_id: str
    idempotency_key: str
    status: str
    total_amount: float
    delivery_estimate: str
    carrier: str
    allocated_seller_id: Optional[str] = None
    allocated_seller_name: Optional[str] = None
    requires_rx_approval: bool = False
    created_at: str
