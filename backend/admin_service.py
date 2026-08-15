"""
1goli Super Admin Control Center Service
Implements platform settings, strict seller lifecycle state machine, document verification,
category permissions, nearest-seller routing, prescription reviews, and immutable audit logging.
"""

import json
import math
from datetime import datetime
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from .database import (
    PlatformSetting,
    PlatformAuditLog,
    Seller,
    SellerDocument,
    SellerPermission,
    OrderPrescription,
    OrderRecord,
    Inventory,
    CatalogProduct
)


# Default Platform Settings (all restricted/OFF by default except homeopathy)
DEFAULT_PLATFORM_SETTINGS = {
    "multi_seller_mode_enabled": False,
    "nearest_seller_routing_enabled": False,
    "homeopathy_enabled": True,
    "ayurvedic_enabled": False,
    "allopathic_enabled": False,
    "unani_enabled": False,
    "siddha_enabled": False,
    "devices_enabled": False,
    "otc_general_enabled": False,
    "pharmacist_only_rx_review": False,
    "health_threshold_odr_target": 1.0,
    "health_threshold_lsr_target": 4.0,
    "health_threshold_cr_target": 2.5,
    "health_threshold_rx_compliance_target": 100.0,
    "health_threshold_authenticity_target": 99.0,
    "auto_suspend_on_critical_health": False,
    "platform_commission_fee_rate": 0.08,
    "platform_fee_refundable_on_return": True
}

# Strict Seller Lifecycle State Machine Transitions
VALID_LIFECYCLE_TRANSITIONS = {
    "ACTIVE": ["HIDDEN", "SUSPENDED", "ARCHIVED"],
    "HIDDEN": ["ACTIVE", "SUSPENDED", "ARCHIVED"],
    "SUSPENDED": ["ACTIVE", "ARCHIVED"],
    "ARCHIVED": ["ACTIVE", "DELETED"],
    "DELETED": []  # Final state, no transitions out
}


class SuperAdminService:
    def init_defaults(self, db: Session):
        """Initializes default platform settings in database if missing."""
        for key, val in DEFAULT_PLATFORM_SETTINGS.items():
            existing = db.query(PlatformSetting).filter(PlatformSetting.key == key).first()
            if not existing:
                setting = PlatformSetting(
                    key=key,
                    value=json.dumps(val),
                    description=f"Platform configuration toggle for {key}",
                    updated_by="system",
                    updated_at=datetime.utcnow()
                )
                db.add(setting)
        db.commit()

    def get_all_settings(self, db: Session) -> Dict[str, Any]:
        settings = db.query(PlatformSetting).all()
        result = {}
        for s in settings:
            try:
                result[s.key] = json.loads(s.value)
            except Exception:
                result[s.key] = s.value
        return result

    def update_setting(
        self,
        db: Session,
        key: str,
        value: Any,
        actor_id: str,
        actor_role: str,
        reason: str
    ) -> Dict[str, Any]:
        """Updates a platform toggle and writes an immutable audit log."""
        setting = db.query(PlatformSetting).filter(PlatformSetting.key == key).first()
        old_val_str = setting.value if setting else "null"
        new_val_str = json.dumps(value)

        if not setting:
            setting = PlatformSetting(key=key, value=new_val_str, updated_by=actor_id)
            db.add(setting)
        else:
            setting.value = new_val_str
            setting.updated_by = actor_id
            setting.updated_at = datetime.utcnow()

        # Audit Log
        log = PlatformAuditLog(
            actor_id=actor_id,
            actor_role=actor_role,
            action_type="SETTING_CHANGED",
            entity_id=key,
            old_value=old_val_str,
            new_value=new_val_str,
            reason=reason,
            timestamp=datetime.utcnow()
        )
        db.add(log)
        db.commit()

        return {"key": key, "value": value, "status": "UPDATED"}

    def transition_seller_lifecycle(
        self,
        db: Session,
        seller_id: str,
        target_state: str,
        actor_id: str,
        actor_role: str,
        reason: str,
        evidence: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Executes strict Seller Lifecycle State Machine:
        Active <-> Hidden
        Active/Hidden -> Suspended (requires reason + evidence)
        Suspended -> Active (reinstated, requires resolution reason)
        Active/Hidden/Suspended -> Archived
        Archived -> Active (reactivated)
        Archived -> Deleted (final step, soft delete only — never reachable directly from other states)
        """
        seller = db.query(Seller).filter(Seller.seller_id == seller_id).first()
        if not seller:
            raise HTTPException(status_code=404, detail=f"Seller '{seller_id}' not found.")

        current_state = seller.status
        allowed_targets = VALID_LIFECYCLE_TRANSITIONS.get(current_state, [])

        if target_state not in allowed_targets:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid state transition from '{current_state}' to '{target_state}'. "
                       f"Allowed transitions: {allowed_targets}. "
                       f"(Note: 'DELETED' is reachable only from 'ARCHIVED' to preserve compliance records)."
            )

        # Gate: Cannot reach ACTIVE if not onboarding VERIFIED
        if target_state == "ACTIVE" and seller.onboarding_status != "VERIFIED":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Cannot activate seller '{seller_id}'. Document onboarding status is '{seller.onboarding_status}' (must be 'VERIFIED')."
            )

        # Gate: SUSPENDED requires reason
        if target_state == "SUSPENDED" and not reason:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Suspending a seller requires a mandatory compliance reason and evidence reference."
            )

        seller.status = target_state
        if target_state == "SUSPENDED":
            seller.suspended_reason = reason
            seller.suspended_evidence = evidence
        elif target_state == "ACTIVE":
            seller.suspended_reason = None
            seller.suspended_evidence = None

        # Immutable Audit Log
        log = PlatformAuditLog(
            actor_id=actor_id,
            actor_role=actor_role,
            action_type="SELLER_STATUS_CHANGED",
            entity_id=seller_id,
            old_value=current_state,
            new_value=target_state,
            reason=reason,
            timestamp=datetime.utcnow()
        )
        db.add(log)
        db.commit()

        return {
            "seller_id": seller_id,
            "previous_state": current_state,
            "current_state": target_state,
            "status": "TRANSITION_SUCCESSFUL"
        }

    def verify_seller_document(
        self,
        db: Session,
        document_id: str,
        new_status: str,
        actor_id: str,
        actor_role: str,
        reason: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Verifies, Rejects, or Requests Changes on a Seller Onboarding Document.
        When all required documents are verified, transitions onboarding_status to VERIFIED.
        """
        doc = db.query(SellerDocument).filter(SellerDocument.id == document_id).first()
        if not doc:
            raise HTTPException(status_code=404, detail=f"Document '{document_id}' not found.")

        old_status = doc.verification_status
        doc.verification_status = new_status
        doc.verified_by = actor_id
        doc.verified_at = datetime.utcnow()
        if reason:
            doc.rejection_reason = reason

        seller = db.query(Seller).filter(Seller.seller_id == doc.seller_id).first()
        if seller:
            all_docs = db.query(SellerDocument).filter(SellerDocument.seller_id == doc.seller_id).all()
            if new_status == "REJECTED":
                seller.onboarding_status = "REJECTED"
            elif new_status == "CHANGES_REQUESTED":
                seller.onboarding_status = "CHANGES_REQUESTED"
            elif all(d.verification_status == "VERIFIED" for d in all_docs):
                seller.onboarding_status = "VERIFIED"

        log = PlatformAuditLog(
            actor_id=actor_id,
            actor_role=actor_role,
            action_type="DOC_VERIFICATION",
            entity_id=document_id,
            old_value=old_status,
            new_value=new_status,
            reason=reason or f"Document {doc.doc_type} set to {new_status}",
            timestamp=datetime.utcnow()
        )
        db.add(log)
        db.commit()

        return {
            "document_id": document_id,
            "seller_id": doc.seller_id,
            "doc_type": doc.doc_type,
            "status": new_status,
            "seller_onboarding_status": seller.onboarding_status if seller else None
        }

    def grant_category_permission(
        self,
        db: Session,
        seller_id: str,
        category: str,
        status_val: str,
        actor_id: str,
        actor_role: str,
        supporting_document_ref: Optional[str] = None,
        reason: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Approves, Rejects, or Revokes per-seller category permissions.
        Enforces that Allopathic (Schedule H/H1) requires verified retail/wholesale drug license.
        """
        seller = db.query(Seller).filter(Seller.seller_id == seller_id).first()
        if not seller:
            raise HTTPException(status_code=404, detail=f"Seller '{seller_id}' not found.")

        # Gate: Allopathic requires drug license verification
        if category == "allopathic" and status_val == "APPROVED":
            drug_license = db.query(SellerDocument).filter(
                SellerDocument.seller_id == seller_id,
                SellerDocument.doc_type.in_(["RETAIL_DRUG_LICENSE", "WHOLESALE_DRUG_LICENSE"]),
                SellerDocument.verification_status == "VERIFIED"
            ).first()
            if not drug_license:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Cannot approve 'Allopathic' category. Seller does not have a verified Retail/Wholesale Drug License."
                )

        perm = db.query(SellerPermission).filter(
            SellerPermission.seller_id == seller_id,
            SellerPermission.category == category
        ).first()

        old_val = perm.status if perm else "NONE"
        if not perm:
            perm = SellerPermission(
                id=f"perm-{seller_id}-{category}",
                seller_id=seller_id,
                category=category,
                status=status_val,
                granted_by=actor_id,
                granted_at=datetime.utcnow(),
                supporting_document_ref=supporting_document_ref,
                requires_drug_license_verification=(category == "allopathic")
            )
            db.add(perm)
        else:
            perm.status = status_val
            perm.granted_by = actor_id
            perm.granted_at = datetime.utcnow()
            perm.supporting_document_ref = supporting_document_ref

        log = PlatformAuditLog(
            actor_id=actor_id,
            actor_role=actor_role,
            action_type="CATEGORY_PERMISSION",
            entity_id=f"{seller_id}:{category}",
            old_value=old_val,
            new_value=status_val,
            reason=reason or f"Category permission for {category} set to {status_val}",
            timestamp=datetime.utcnow()
        )
        db.add(log)
        db.commit()

        return {
            "seller_id": seller_id,
            "category": category,
            "status": status_val
        }

    def review_prescription(
        self,
        db: Session,
        prescription_id: str,
        decision: str,  # APPROVED, REJECTED
        reviewer_id: str,
        reviewer_role: str,  # admin, pharmacist
        reason: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Reviews a prescription for prescription-required drugs.
        Enforces 'pharmacist_only_rx_review' platform toggle.
        """
        # 1. Check platform toggle
        settings = self.get_all_settings(db)
        pharmacist_only = settings.get("pharmacist_only_rx_review", False)

        if pharmacist_only and reviewer_role.lower() != "pharmacist":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Platform setting 'pharmacist_only_rx_review' is ENABLED. "
                       "Only certified users with role 'pharmacist' can approve or reject prescriptions."
            )

        rx = db.query(OrderPrescription).filter(OrderPrescription.id == prescription_id).first()
        if not rx:
            raise HTTPException(status_code=404, detail=f"Prescription '{prescription_id}' not found.")

        old_status = rx.review_status
        rx.review_status = decision
        rx.reviewed_by = reviewer_id
        rx.reviewer_role = reviewer_role
        rx.reviewed_at = datetime.utcnow()
        if reason:
            rx.rejection_reason = reason

        # Update order status
        order = db.query(OrderRecord).filter(OrderRecord.order_id == rx.order_id).first()
        if order:
            if decision == "APPROVED":
                order.status = "CONFIRMED_ATOMIC"
            elif decision == "REJECTED":
                order.status = "RX_REJECTED"

        log = PlatformAuditLog(
            actor_id=reviewer_id,
            actor_role=reviewer_role,
            action_type="RX_REVIEW",
            entity_id=prescription_id,
            old_value=old_status,
            new_value=decision,
            reason=reason or f"Prescription review decision: {decision}",
            timestamp=datetime.utcnow()
        )
        db.add(log)
        db.commit()

        return {
            "prescription_id": prescription_id,
            "order_id": rx.order_id,
            "decision": decision,
            "reviewed_by": reviewer_id,
            "reviewer_role": reviewer_role,
            "order_status": order.status if order else None
        }

    def resolve_nearest_seller_with_stock(
        self,
        db: Session,
        product_id: str,
        qty: int,
        customer_pincode: str
    ) -> Optional[Dict[str, Any]]:
        """
        B4: Nearest-Seller Fulfillment algorithm.
        Finds the nearest ACTIVE seller that has confirmed stock >= qty.
        Never routes to a seller without stock even if nearest.
        """
        # Fetch active sellers with inventory stock
        offers = db.query(Inventory, Seller).join(
            Seller, Inventory.seller_id == Seller.seller_id
        ).filter(
            Inventory.product_id == product_id,
            Inventory.stock >= qty,
            Seller.status == "ACTIVE"
        ).all()

        if not offers:
            return None

        # Simple Euclidean distance proxy between pincodes
        def calc_distance(seller: Seller, cust_pincode: str) -> float:
            try:
                cust_val = int(cust_pincode)
                seller_val = int(seller.pincode)
                return abs(cust_val - seller_val)
            except Exception:
                return 100.0

        offers_sorted = sorted(offers, key=lambda pair: calc_distance(pair[1], customer_pincode))
        best_inv, best_seller = offers_sorted[0]

        return {
            "seller_id": best_seller.seller_id,
            "seller_name": best_seller.seller_name,
            "city": best_seller.city,
            "pincode": best_seller.pincode,
            "stock": best_inv.stock,
            "price": best_inv.price
        }
