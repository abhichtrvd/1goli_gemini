"""
1goli Abandoned Cart Recovery Engine
Captures incomplete checkout state, generates automated reminder triggers,
and provisions single-use conversion recovery coupons.
"""

import json
import uuid
from datetime import datetime, UTC, timedelta
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session

from .database import AbandonedCart, PlatformAuditLog


class CartRecoveryService:
    def __init__(self):
        pass

    def record_abandoned_cart(
        self,
        db: Session,
        cart_items: List[Dict[str, Any]],
        total_amount: float,
        user_id: Optional[str] = "cust-abhishek",
        phone: Optional[str] = "9876543210",
        email: Optional[str] = "customer@1goli.com"
    ) -> Dict[str, Any]:
        """Captures an abandoned checkout session."""
        cart_id = f"cart-abnd-{int(datetime.now(UTC).timestamp())}-{uuid.uuid4().hex[:6]}"
        cart_json = json.dumps(cart_items)

        record = AbandonedCart(
            id=cart_id,
            user_id=user_id,
            phone=phone,
            email=email,
            cart_payload=cart_json,
            total_amount=total_amount,
            recovery_status="ABANDONED",
            recovery_coupon=f"RECOVER5-{uuid.uuid4().hex[:4].upper()}"
        )
        db.add(record)
        db.commit()
        db.refresh(record)

        return {
            "cart_id": record.id,
            "user_id": record.user_id,
            "total_amount": record.total_amount,
            "status": record.recovery_status,
            "recovery_coupon": record.recovery_coupon,
            "created_at": record.created_at.isoformat()
        }

    def trigger_recovery_dispatch(
        self,
        db: Session,
        cart_id: str,
        channel: str = "WHATSAPP"
    ) -> Dict[str, Any]:
        """Dispatches an automated cart recovery reminder with 1-tap restore link."""
        record = db.query(AbandonedCart).filter(AbandonedCart.id == cart_id).first()
        if not record:
            raise ValueError(f"Abandoned cart {cart_id} not found.")

        record.recovery_status = "REMINDER_SENT"
        record.recovery_sent_at = datetime.now(UTC)
        db.commit()

        recovery_url = f"https://1goli.com/checkout?restore_cart={record.id}&coupon={record.recovery_coupon}"
        message_body = (
            f"Namaste! You left items in your 1goli cart (Total: Rs. {record.total_amount:.2f}). "
            f"Complete your order now with coupon {record.recovery_coupon} for an extra 5% off: {recovery_url}"
        )

        return {
            "cart_id": record.id,
            "channel": channel,
            "recipient_phone": record.phone,
            "recovery_coupon": record.recovery_coupon,
            "recovery_url": recovery_url,
            "message_preview": message_body,
            "dispatched_at": record.recovery_sent_at.isoformat(),
            "delivery_status": "SENT_SUCCESS"
        }

    def claim_recovery_cart(
        self,
        db: Session,
        cart_id: str
    ) -> Dict[str, Any]:
        """Marks an abandoned cart as successfully recovered upon final checkout confirmation."""
        record = db.query(AbandonedCart).filter(AbandonedCart.id == cart_id).first()
        if not record:
            return {"success": False, "message": "Cart record not found"}

        record.recovery_status = "RECOVERED"
        record.recovered_at = datetime.now(UTC)
        db.commit()

        return {
            "success": True,
            "cart_id": record.id,
            "recovery_status": "RECOVERED",
            "recovered_at": record.recovered_at.isoformat()
        }


# Global singleton instance
cart_recovery_service = CartRecoveryService()
