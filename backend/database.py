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

    id = Column(String(64), primary_key=True, index=True)
    action = Column(String(64), nullable=False)  # SETTING_CHANGED, SELLER_STATUS_CHANGED, PERMISSION_GRANTED, etc.
    entity = Column(String(64), nullable=False)
    old_value = Column(Text, nullable=True)
    new_value = Column(Text, nullable=True)
    actor_id = Column(String(128), nullable=False)
    actor_role = Column(String(64), nullable=False)
    reason = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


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

    product_id = Column(String(64), primary_key=True)
    seller_id = Column(String(64), primary_key=True)
    seller_name = Column(String(128), nullable=False)
    stock = Column(Integer, nullable=False, default=0)
    price = Column(Float, nullable=False)
    mrp = Column(Float, nullable=False)
    discount_percent = Column(Integer, default=0)
    delivery_sla = Column(String(64), default="Tomorrow by 11:00 AM")
    batch_expiry = Column(String(32), default="06/2029")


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

    id = Column(String(64), primary_key=True, index=True)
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


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db():
    Base.metadata.create_all(bind=engine)
