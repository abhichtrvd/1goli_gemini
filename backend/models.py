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
    customer_id: Optional[str] = "cust-abhishek"
    customer_name: Optional[str] = "Abhishek Roy"
    prescription_id: Optional[str] = None
    prescription_url: Optional[str] = None


class CheckoutResponse(BaseModel):
    order_id: str
    idempotency_key: Optional[str] = None
    status: str
    total_amount: float
    delivery_estimate: Optional[str] = "Tomorrow by 11:00 AM"
    carrier: Optional[str] = "Shiprocket Express (Cold Chain)"
    allocated_seller_id: Optional[str] = None
    allocated_seller_name: Optional[str] = None
    requires_rx_approval: bool = False
    requires_prescription: Optional[bool] = False
    message: Optional[str] = None
    created_at: Optional[str] = None


# ---------------------------------------------------------
# Part C: Amazon Seller Central Schemas (Tier 1)
# ---------------------------------------------------------

class SellerDashboardMetrics(BaseModel):
    seller_id: str
    seller_name: str
    is_synthetic_fixture: bool
    status: str
    period: str = "Last 30 Days"
    gross_revenue: float
    total_orders: int
    units_sold: int
    pending_dispatch: int
    active_listings: int
    out_of_stock_listings: int
    average_order_value: float
    top_selling_skus: List[Dict[str, Any]]
    sales_trend_daily: List[Dict[str, Any]]
    traffic_views_total: int
    buy_box_win_rate: float = 0.0
    buy_box_won_skus: int = 0
    buy_box_total_skus: int = 0
    buy_box_details: List[Dict[str, Any]] = []


class AccountHealthMetricsResponse(BaseModel):
    seller_id: str
    seller_name: str
    composite_score: float  # 0 to 100
    health_status: str  # HEALTHY, AT_RISK, CRITICAL
    needs_admin_review: bool
    review_notes: Optional[str] = None
    
    # Specific metric rates vs configurable targets
    order_defect_rate: float
    odr_target_max: float
    odr_status: str  # GOOD, WARNING, CRITICAL
    
    late_shipment_rate: float
    lsr_target_max: float
    lsr_status: str
    
    cancellation_rate: float
    cr_target_max: float
    cr_status: str
    
    rx_compliance_rate: float
    rx_target_min: float
    rx_status: str
    
    authenticity_rate: float
    authenticity_target_min: float
    authenticity_status: str
    
    thresholds_source: str = "platform_settings (Admin Configurable)"
    policy_action_summary: str


class BulkInventoryItem(BaseModel):
    product_id: str
    stock: int = Field(ge=0, description="Available sellable inventory count")
    price: float = Field(gt=0, description="Offered selling price in INR")
    mrp: float = Field(gt=0, description="Maximum Retail Price in INR")
    batch_expiry: Optional[str] = "06/2029"
    delivery_sla: Optional[str] = "Tomorrow by 11:00 AM"


class BulkRowResult(BaseModel):
    row_index: int
    product_id: str
    status: str  # SUCCESS, FAILED
    error_message: Optional[str] = None
    updated_price: Optional[float] = None
    updated_stock: Optional[int] = None


class BulkInventoryUploadRequest(BaseModel):
    seller_id: str
    items: List[BulkInventoryItem]


class BulkInventoryUploadResponse(BaseModel):
    seller_id: str
    transaction_status: str  # COMMITTED, ROLLED_BACK
    total_rows_submitted: int
    successful_updates: int
    failed_rows: int
    row_reports: List[BulkRowResult]
    summary_message: str


class ReturnItemResponse(BaseModel):
    return_id: str
    order_id: str
    seller_id: str
    customer_id: str
    product_id: str
    product_name: str
    quantity: int
    refund_amount: float
    return_reason: str
    evidence_image: Optional[str] = None
    status: str
    inspection_condition: Optional[str] = None
    is_restocked: bool
    created_at: str
    settled_at: Optional[str] = None


class ReturnInspectionRequest(BaseModel):
    action: str = Field(description="APPROVE_AND_REFUND or REJECT_RETURN")
    condition: str = Field(default="RESTOCKABLE_SEALED", description="RESTOCKABLE_SEALED, DAMAGED_DISCARD, TAMPERED")
    inspector_id: str = "seller-admin"
    inspection_notes: Optional[str] = "Inspection verified condition"


class ReturnInspectionResponse(BaseModel):
    return_id: str
    status: str
    is_restocked: bool
    refund_amount: float
    payout_adjustment_id: Optional[str] = None
    payout_reversal_status: str
    message: str


class SellerSettlementResponse(BaseModel):
    payout_id: str
    seller_id: str
    cycle_code: str
    period_start: str
    period_end: str
    gross_gmv: float
    platform_commission_rate: float
    commission_fee: float
    gst_on_commission: float
    total_clawbacks: float
    net_disbursement: float
    payout_status: str
    utr_reference: Optional[str] = None
    settled_at: Optional[str] = None
    adjustments: List[Dict[str, Any]] = []


class CustomerReorderItem(BaseModel):
    product_id: str
    name: str
    hindi_name: str
    brand: str
    category: str
    image: str
    last_ordered_date: str
    days_since_last_order: int
    estimated_depletion_days: int
    recommended_potency: str
    recommended_seller_id: str
    recommended_price: float
    mrp: float
    is_refill_due: bool
    order_id: str

