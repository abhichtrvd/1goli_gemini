"""
1goli Database Engine & SQLAlchemy Schema
Provides live connection to PostgreSQL with dedicated non-superuser role (onegoli_app_user)
and environment variable configuration via .env.
"""

import os
import json
from datetime import datetime, timedelta
from typing import Generator
from dotenv import load_dotenv
from sqlalchemy import (
    create_engine,
    Column,
    String,
    Integer,
    Float,
    Text,
    Boolean,
    DateTime,
    UniqueConstraint,
    text,
    event
)
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import declarative_base, sessionmaker, Session
from pgvector.sqlalchemy import Vector

# Load environment variables from .env file
load_dotenv()

# Dedicated Application Role Database Configuration from .env
DB_USER = os.getenv("DB_USER", "onegoli_app_user")
DB_PASSWORD = os.getenv("DB_PASSWORD", "SecureOneGoliPass2026!")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME", "onegoli_prod")

DEFAULT_DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
DATABASE_URL = os.getenv("DATABASE_URL", DEFAULT_DATABASE_URL)

is_postgres = DATABASE_URL.startswith("postgresql")

if is_postgres:
    engine = create_engine(
        DATABASE_URL,
        pool_size=20,
        max_overflow=30,
        pool_timeout=30,
        pool_pre_ping=True,
        echo=False
    )
else:
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False, "timeout": 30},
        echo=False
    )

    @event.listens_for(engine, "connect")
    def set_sqlite_pragma(dbapi_connection, connection_record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA journal_mode=WAL")
        cursor.execute("PRAGMA synchronous=NORMAL")
        cursor.execute("PRAGMA busy_timeout=10000")
        cursor.close()

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# ---------------------------------------------------------
# Part B: Platform Control, Settings & Audit Logs
# ---------------------------------------------------------

class PlatformSetting(Base):
    __tablename__ = "platform_settings"

    key = Column(String(128), primary_key=True, index=True)
    value = Column(Text, nullable=False)  # JSON serialized value
    description = Column(Text, nullable=True)
    updated_by = Column(String(128), default="system")
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class PlatformAuditLog(Base):
    __tablename__ = "platform_audit_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    actor_id = Column(String(128), nullable=False)
    actor_role = Column(String(64), nullable=False)
    action_type = Column(String(64), nullable=False)  # SETTING_CHANGED, SELLER_STATUS_CHANGED, PERMISSION_GRANTED, etc.
    entity_id = Column(String(128), nullable=False)
    old_value = Column(Text, nullable=True)
    new_value = Column(Text, nullable=True)
    reason = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)


# ---------------------------------------------------------
# Part B: Multi-Seller Governance & Permissions
# ---------------------------------------------------------

class Seller(Base):
    __tablename__ = "sellers"

    seller_id = Column(String(64), primary_key=True, index=True)
    seller_name = Column(String(128), nullable=False)
    city = Column(String(64), nullable=False)
    state = Column(String(64), nullable=False)
    pincode = Column(String(10), nullable=False)
    latitude = Column(Float, default=28.6139)   # Default Delhi coords
    longitude = Column(Float, default=77.2090)
    status = Column(String(32), default="ACTIVE")  # ACTIVE, HIDDEN, SUSPENDED, ARCHIVED, DELETED
    onboarding_status = Column(String(32), default="VERIFIED")  # DOCUMENTS_SUBMITTED, UNDER_REVIEW, VERIFIED, REJECTED, CHANGES_REQUESTED
    suspended_reason = Column(Text, nullable=True)
    suspended_evidence = Column(Text, nullable=True)
    authenticity_score = Column(Float, default=99.0)
    on_time_delivery_sla = Column(Float, default=98.5)
    customer_rating = Column(Float, default=4.9)
    total_reviews = Column(Integer, default=120)
    pharmacist_on_staff = Column(Boolean, default=True)
    return_rate = Column(Float, default=0.5)
    license_no = Column(String(128), default="DL-2024-HOM-9092")
    is_synthetic_fixture = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class SellerDocument(Base):
    __tablename__ = "seller_documents"

    id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    doc_type = Column(String(64), nullable=False)  # GST_CERTIFICATE, PAN_CARD, RETAIL_DRUG_LICENSE, etc.
    doc_number = Column(String(128), nullable=False)
    doc_url = Column(String(512), nullable=False)
    verification_status = Column(String(32), default="PENDING")  # PENDING, VERIFIED, REJECTED, CHANGES_REQUESTED
    verified_by = Column(String(128), nullable=True)
    rejection_reason = Column(Text, nullable=True)
    submitted_at = Column(DateTime, default=datetime.utcnow)
    verified_at = Column(DateTime, nullable=True)


class SellerPermission(Base):
    __tablename__ = "seller_permissions"

    id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    category = Column(String(64), nullable=False)  # homeopathy, ayurvedic, allopathic, etc.
    status = Column(String(32), default="REQUESTED")  # REQUESTED, APPROVED, REJECTED, REVOKED
    granted_by = Column(String(128), nullable=True)
    granted_at = Column(DateTime, nullable=True)
    supporting_document_ref = Column(String(128), nullable=True)
    requires_drug_license_verification = Column(Boolean, default=False)


# ---------------------------------------------------------
# Part B: Prescription Review & Compliance Table
# ---------------------------------------------------------

class OrderPrescription(Base):
    __tablename__ = "order_prescriptions"

    id = Column(String(64), primary_key=True, index=True)
    order_id = Column(String(64), nullable=False, index=True)
    customer_id = Column(String(64), default="cust-abhishek")
    prescription_url = Column(String(512), nullable=False)
    review_status = Column(String(32), default="PENDING_RX_REVIEW")  # PENDING_RX_REVIEW, APPROVED, REJECTED
    reviewed_by = Column(String(128), nullable=True)
    reviewer_role = Column(String(64), nullable=True)  # admin, pharmacist
    rejection_reason = Column(Text, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    reviewed_at = Column(DateTime, nullable=True)


# ---------------------------------------------------------
# Part C: Amazon Seller Central Models (Tier 1)
# ---------------------------------------------------------

class SellerHealthMetric(Base):
    __tablename__ = "seller_health_metrics"

    id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    period_start = Column(DateTime, nullable=False)
    period_end = Column(DateTime, nullable=False)
    total_orders = Column(Integer, default=0)
    defective_orders = Column(Integer, default=0)
    late_shipments = Column(Integer, default=0)
    seller_cancellations = Column(Integer, default=0)
    rx_violations = Column(Integer, default=0)
    authenticity_complaints = Column(Integer, default=0)
    order_defect_rate = Column(Float, default=0.0)
    late_shipment_rate = Column(Float, default=0.0)
    cancellation_rate = Column(Float, default=0.0)
    rx_compliance_rate = Column(Float, default=100.0)
    authenticity_rate = Column(Float, default=100.0)
    composite_health_score = Column(Float, default=100.0)  # 0.0 to 100.0
    health_status = Column(String(32), default="HEALTHY")  # HEALTHY, AT_RISK, CRITICAL
    needs_admin_review = Column(Boolean, default=False)
    review_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class OrderReturn(Base):
    __tablename__ = "order_returns"

    return_id = Column(String(64), primary_key=True, index=True)
    order_id = Column(String(64), nullable=False, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    customer_id = Column(String(64), default="cust-abhishek")
    product_id = Column(String(64), nullable=False)
    quantity = Column(Integer, default=1)
    refund_amount = Column(Float, nullable=False)
    return_reason = Column(String(128), nullable=False)  # DAMAGED_IN_TRANSIT, WRONG_ITEM_SENT, EXPIRED_NEAR_EXPIRY, DEFECTIVE, CUSTOMER_CANCELLED
    evidence_image = Column(String(512), nullable=True)
    status = Column(String(32), default="REQUESTED")  # REQUESTED, PICKUP_SCHEDULED, RECEIVED_INSPECTED, APPROVED_REFUNDED, REJECTED
    inspection_condition = Column(String(32), nullable=True)  # RESTOCKABLE_SEALED, DAMAGED_DISCARD, TAMPERED
    is_restocked = Column(Boolean, default=False)
    payout_adjustment_id = Column(String(64), nullable=True)
    inspected_by = Column(String(128), nullable=True)
    inspection_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    settled_at = Column(DateTime, nullable=True)


class SellerPayoutRecord(Base):
    __tablename__ = "seller_payout_records"

    payout_id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    cycle_code = Column(String(64), nullable=False)  # e.g. "CYCLE-2026-W32"
    period_start = Column(DateTime, nullable=False)
    period_end = Column(DateTime, nullable=False)
    gross_gmv = Column(Float, default=0.0)
    platform_commission_rate = Column(Float, default=0.08)  # 8%
    commission_fee = Column(Float, default=0.0)
    gst_on_commission = Column(Float, default=0.0)  # 18% on platform fee
    total_clawbacks = Column(Float, default=0.0)  # Reversed payouts from returns
    net_disbursement = Column(Float, default=0.0)
    payout_status = Column(String(32), default="SCHEDULED")  # SCHEDULED, PROCESSING, SETTLED, ON_HOLD
    utr_reference = Column(String(64), nullable=True)
    settled_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class SellerPayoutAdjustment(Base):
    __tablename__ = "seller_payout_adjustments"

    adjustment_id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    order_id = Column(String(64), nullable=False)
    return_id = Column(String(64), nullable=True)
    original_payout_id = Column(String(64), nullable=True)
    amount = Column(Float, nullable=False)  # Negative adjustment for refund clawback
    reason = Column(String(256), nullable=False)
    status = Column(String(32), default="PENDING_NEXT_CYCLE")  # PENDING_NEXT_CYCLE, DEDUCTED
    applied_payout_id = Column(String(64), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)



# ---------------------------------------------------------
# Commerce & Catalog Tables
# ---------------------------------------------------------

class IdempotencyRecord(Base):
    __tablename__ = "idempotency_records"

    key = Column(String(128), primary_key=True, index=True)
    request_hash = Column(String(64), nullable=False)
    response_payload = Column(Text, nullable=False)
    status = Column(String(32), default="COMPLETED")
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime, default=lambda: datetime.utcnow() + timedelta(hours=24))


class Inventory(Base):
    __tablename__ = "inventory"

    product_id = Column(String(256), primary_key=True)
    seller_id = Column(String(64), primary_key=True)
    seller_name = Column(String(128), nullable=False)
    stock = Column(Integer, nullable=False, default=0)
    price = Column(Float, nullable=False)
    mrp = Column(Float, nullable=False)
    discount_percent = Column(Integer, default=0)
    delivery_sla = Column(String(64), default="Tomorrow by 11:00 AM")
    batch_expiry = Column(String(32), default="06/2029")
    is_synthetic_fixture = Column(Boolean, default=False)


class OrderRecord(Base):
    __tablename__ = "orders"

    order_id = Column(String(64), primary_key=True, index=True)
    idempotency_key = Column(String(128), unique=True, nullable=False, index=True)
    customer_name = Column(String(128), nullable=False)
    delivery_pincode = Column(String(10), nullable=False)
    total_amount = Column(Float, nullable=False)
    payment_mode = Column(String(32), default="UPI_AUTO")
    status = Column(String(32), default="CONFIRMED_ATOMIC")  # PENDING_RX_REVIEW, CONFIRMED_ATOMIC, CANCELLED
    allocated_seller_id = Column(String(64), default="seller-apex")
    order_payload = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class CatalogProduct(Base):
    __tablename__ = "catalog_products"

    id = Column(String(256), primary_key=True, index=True)
    name = Column(String(256), nullable=False, index=True)
    hindi_name = Column(String(256), nullable=False)
    latin_name = Column(String(256), nullable=False)
    brand = Column(String(128), nullable=False)
    category = Column(String(64), nullable=False)  # homeopathy, ayurvedic, allopathic, etc.
    form = Column(String(128), nullable=False)
    pack_size = Column(String(64), nullable=False)
    default_potency = Column(String(32), nullable=False)
    available_potencies = Column(Text, nullable=False)
    mrp = Column(Float, nullable=False)
    best_price = Column(Float, nullable=False)
    indicative_uses = Column(Text, nullable=False)
    symptoms_hindi = Column(Text, nullable=False)
    full_composition = Column(Text, nullable=False)
    dosage_guide = Column(Text, nullable=False)
    safety_warning = Column(Text, nullable=False)
    requires_prescription = Column(Boolean, default=False)  # Admin catalog level flag inherited by all sellers
    image = Column(String(512), nullable=False)
    embedding_json = Column(Text, nullable=True)  # Serialized 384-dimensional dense semantic vector
    embedding_vec = Column(Vector(384), nullable=True)  # Native PostgreSQL pgvector vector(384)
    is_synthetic_fixture = Column(Boolean, default=False)


# ---------------------------------------------------------
# Section 0: Admin-Configurable Integration Layer
# ---------------------------------------------------------

class IntegrationConfig(Base):
    __tablename__ = "integration_configs"

    id = Column(String(64), primary_key=True, index=True)  # e.g. "payment_gateway", "logistics_3pl", "ai_brain", "doctor_video", "whatsapp_api", "sms_otp"
    category = Column(String(64), nullable=False)  # PAYMENT, LOGISTICS, AI, VIDEO, MESSAGING, SMS
    provider = Column(String(64), nullable=False)  # RAZORPAY, CASHFREE, SHIPROCKET, TWILIO, LIVEKIT, GEMINI, OPENAI, etc.
    is_active = Column(Boolean, default=True)
    is_sandbox = Column(Boolean, default=True)
    encrypted_credentials = Column(Text, nullable=False)  # AES-256 encrypted JSON string of credentials
    masked_preview = Column(Text, nullable=False)  # Safe preview with masked secrets for UI display
    last_tested_at = Column(DateTime, nullable=True)
    last_tested_status = Column(String(32), nullable=True)  # SUCCESS, FAILED
    last_tested_latency_ms = Column(Float, nullable=True)
    last_tested_message = Column(Text, nullable=True)
    updated_by = Column(String(128), default="superadmin@1goli.com")
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


# ---------------------------------------------------------
# Section 1: Unified GoKwik Checkout & Risk Models
# ---------------------------------------------------------

class UserAddress(Base):
    __tablename__ = "user_addresses"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), nullable=False, index=True)
    name = Column(String(128), nullable=False)
    phone = Column(String(20), nullable=False)
    address_line = Column(String(256), nullable=False)
    city = Column(String(64), nullable=False)
    state = Column(String(64), nullable=False)
    pincode = Column(String(10), nullable=False)
    is_default = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class AbandonedCart(Base):
    __tablename__ = "abandoned_carts"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), nullable=True, index=True)
    phone = Column(String(20), nullable=True)
    email = Column(String(128), nullable=True)
    cart_payload = Column(Text, nullable=False)
    total_amount = Column(Float, nullable=False)
    recovery_status = Column(String(32), default="ABANDONED")  # ABANDONED, REMINDER_SENT, RECOVERED, EXPIRED
    recovery_coupon = Column(String(64), nullable=True)
    recovery_sent_at = Column(DateTime, nullable=True)
    recovered_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


# ---------------------------------------------------------
# Section 5: Seller Central Tier 2 & 3 Models
# ---------------------------------------------------------

class SellerCoupon(Base):
    __tablename__ = "seller_coupons"

    id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    code = Column(String(64), unique=True, index=True, nullable=False)
    discount_type = Column(String(32), default="PERCENTAGE")  # PERCENTAGE, FIXED_AMOUNT
    discount_value = Column(Float, nullable=False)
    min_order_amount = Column(Float, default=0.0)
    max_discount_cap = Column(Float, nullable=True)
    budget_cap = Column(Float, default=5000.0)
    total_utilized = Column(Float, default=0.0)
    is_active = Column(Boolean, default=True)
    valid_from = Column(DateTime, default=datetime.utcnow)
    valid_until = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class SellerSupportTicket(Base):
    __tablename__ = "seller_support_tickets"

    ticket_id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    subject = Column(String(256), nullable=False)
    category = Column(String(64), default="PAYMENTS")  # PAYMENTS, LOGISTICS, BUY_BOX, ACCOUNT_HEALTH, INVENTORY
    priority = Column(String(32), default="MEDIUM")  # LOW, MEDIUM, HIGH, URGENT
    status = Column(String(32), default="OPEN")  # OPEN, IN_PROGRESS, RESOLVED, CLOSED
    messages_json = Column(Text, nullable=False)  # Thread array of messages with sender, timestamp, body
    assigned_admin = Column(String(128), nullable=True)
    sla_due_at = Column(DateTime, nullable=False)
    resolved_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class SellerHelpArticle(Base):
    __tablename__ = "seller_help_articles"

    id = Column(String(64), primary_key=True, index=True)
    slug = Column(String(128), unique=True, index=True, nullable=False)
    title = Column(String(256), nullable=False)
    category = Column(String(64), index=True, nullable=False)  # ONBOARDING, COMPLIANCE, INVENTORY_FEFO, PAYMENTS, BUY_BOX
    summary = Column(String(512), nullable=False)
    content_markdown = Column(Text, nullable=False)
    is_published = Column(Boolean, default=True)
    created_by = Column(String(128), default="admin@1goli.com")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


# ---------------------------------------------------------
# Section 7: Triple-Wallet Double-Entry Financial Ledger
# ---------------------------------------------------------

class WalletAccount(Base):
    __tablename__ = "wallet_accounts"

    account_id = Column(String(64), primary_key=True, index=True)  # e.g. "wallet-cust-abhishek", "wallet-seller-bareilly-dn", "wallet-platform-revenue"
    owner_id = Column(String(64), nullable=False, index=True)
    account_type = Column(String(32), nullable=False)  # CUSTOMER, SELLER, PLATFORM_REVENUE, PLATFORM_ESCROW
    currency = Column(String(10), default="INR")
    balance = Column(Float, default=0.0)
    is_frozen = Column(Boolean, default=False)
    freeze_reason = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class WalletTransaction(Base):
    __tablename__ = "wallet_transactions"

    tx_id = Column(String(64), primary_key=True, index=True)
    debit_account_id = Column(String(64), nullable=False, index=True)
    credit_account_id = Column(String(64), nullable=False, index=True)
    amount = Column(Float, nullable=False)
    reference_type = Column(String(64), nullable=False)  # ORDER_PAYMENT, SELLER_DISBURSEMENT, RETURN_REFUND, PLATFORM_COMMISSION, CASHBACK
    reference_id = Column(String(128), nullable=False, index=True)
    narration = Column(String(256), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)


# ---------------------------------------------------------
# Section 6: Central AI Brain Autonomous Audit Log
# ---------------------------------------------------------

class AIBrainLog(Base):
    __tablename__ = "ai_brain_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    action_phase = Column(String(32), nullable=False)  # OBSERVE, ANALYZE, DECIDE, SAFETY_CHECK, EXECUTE, LEARN
    trigger_event = Column(String(128), nullable=False)
    observation_summary = Column(Text, nullable=False)
    decision_payload = Column(Text, nullable=False)
    safety_check_passed = Column(Boolean, default=True)
    safety_rule_violated = Column(String(128), nullable=True)
    execution_result = Column(Text, nullable=True)
    mode = Column(String(32), default="ACTIVE")  # ACTIVE, SAFE_MODE, OFF
    timestamp = Column(DateTime, default=datetime.utcnow)



# ---------------------------------------------------------
# Section 8: Tier 3 FB1G, FEFO, B2B Bulk Sourcing & Teleconsult Models
# ---------------------------------------------------------

class FB1GShipmentASN(Base):
    __tablename__ = "fb1g_shipment_asns"

    asn_id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    destination_hub = Column(String(64), default="FB1G-BLY-01")  # Bareilly Central Depot
    sku_items_json = Column(Text, nullable=False)  # [{sku_id, batch_no, expiry_date, quantity}]
    total_units = Column(Integer, default=0)
    status = Column(String(32), default="DRAFT")  # DRAFT, IN_TRANSIT, RECEIVED_QC, STOCKED, REJECTED
    tracking_awb = Column(String(64), nullable=True)
    qc_passed_units = Column(Integer, default=0)
    qc_rejected_units = Column(Integer, default=0)
    qc_notes = Column(Text, nullable=True)
    received_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class FEFOLiquidationCampaign(Base):
    __tablename__ = "fefo_liquidation_campaigns"

    campaign_id = Column(String(64), primary_key=True, index=True)
    seller_id = Column(String(64), nullable=False, index=True)
    sku_id = Column(String(64), nullable=False, index=True)
    batch_no = Column(String(64), nullable=False)
    expiry_date = Column(String(32), nullable=False)
    days_to_expiry = Column(Integer, nullable=False)
    original_price = Column(Float, nullable=False)
    discount_pct = Column(Float, nullable=False)
    liquidation_price = Column(Float, nullable=False)
    bundle_sku_id = Column(String(64), nullable=True)
    status = Column(String(32), default="ACTIVE")  # ACTIVE, PAUSED, EXPIRED, SOLD_OUT
    created_at = Column(DateTime, default=datetime.utcnow)


class B2BBulkListing(Base):
    __tablename__ = "b2b_bulk_listings"

    listing_id = Column(String(64), primary_key=True, index=True)
    manufacturer_seller_id = Column(String(64), nullable=False, index=True)
    brand_name = Column(String(128), nullable=False)
    product_name = Column(String(256), nullable=False)
    carton_moq = Column(Integer, default=5)  # Minimum Order Quantity in cartons
    units_per_carton = Column(Integer, default=24)
    wholesale_price_per_carton = Column(Float, nullable=False)
    mrp_per_carton = Column(Float, nullable=False)
    available_cartons = Column(Integer, default=50)
    gst_rate_pct = Column(Float, default=12.0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class B2BBulkPurchaseOrder(Base):
    __tablename__ = "b2b_bulk_purchase_orders"

    po_id = Column(String(64), primary_key=True, index=True)
    buyer_seller_id = Column(String(64), nullable=False, index=True)
    listing_id = Column(String(64), nullable=False, index=True)
    cartons_ordered = Column(Integer, nullable=False)
    total_amount = Column(Float, nullable=False)
    gst_amount = Column(Float, nullable=False)
    status = Column(String(32), default="PLACED")  # PLACED, ESCROW_LOCKED, DISPATCHED, DELIVERED
    invoice_number = Column(String(64), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class TeleconsultationBooking(Base):
    __tablename__ = "teleconsultation_bookings"

    booking_id = Column(String(64), primary_key=True, index=True)
    patient_name = Column(String(128), nullable=False)
    patient_phone = Column(String(20), nullable=False)
    doctor_id = Column(String(64), nullable=False, index=True)
    doctor_name = Column(String(128), nullable=False)
    scheduled_at = Column(DateTime, default=datetime.utcnow)
    consultation_type = Column(String(32), default="VIDEO")  # VIDEO, AUDIO
    room_id = Column(String(128), nullable=False)
    status = Column(String(32), default="SCHEDULED")  # SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class DoctorPrescription(Base):
    __tablename__ = "doctor_prescriptions"

    prescription_id = Column(String(64), primary_key=True, index=True)
    booking_id = Column(String(64), nullable=False, index=True)
    doctor_id = Column(String(64), nullable=False, index=True)
    patient_name = Column(String(128), nullable=False)
    diagnosis = Column(String(256), nullable=False)
    prescribed_items_json = Column(Text, nullable=False)  # [{sku_id, name, potency, dosage, frequency_per_day, duration_days}]
    rx_signed_at = Column(DateTime, default=datetime.utcnow)
    pharmacist_verified = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)



def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        try:
            db.close()
        except Exception:
            pass


def init_db():
    Base.metadata.create_all(bind=engine)

