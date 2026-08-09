"""
1goli Backend — Production Database-Backed Idempotency & Atomic Stock Reservation
Guarantees zero double-charging and eliminates overselling race conditions at the database level.
"""

import json
import threading
from datetime import datetime, timedelta
from typing import Dict, Any, Optional, List
from sqlalchemy.orm import Session
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException, status
from .database import IdempotencyRecord, Inventory, OrderRecord

_STOCK_MUTEX = threading.Lock()


class DatabaseIdempotencyService:
    def check_existing_key(self, db: Session, idempotency_key: str) -> Optional[Dict[str, Any]]:
        """
        Queries the database for existing idempotency records.
        If found, returns the exact serialized response payload previously stored.
        """
        record = db.query(IdempotencyRecord).filter(IdempotencyRecord.key == idempotency_key).first()
        if record:
            return json.loads(record.response_payload)
        return None

    def reserve_stock_atomic(
        self,
        db: Session,
        items: List[Dict[str, Any]]
    ) -> None:
        """
        Executes atomic conditional updates at the SQL level:
        UPDATE inventory SET stock = stock - :qty WHERE product_id = :product_id AND seller_id = :seller_id AND stock >= :qty
        
        If affected rowcount is 0, it indicates insufficient stock or a concurrent race condition,
        and immediately aborts with HTTP 409 Conflict.
        """
        with _STOCK_MUTEX:
            for item in items:
                product_id = item["product_id"]
                seller_id = item.get("seller_id", "seller-apex")
                qty = item.get("qty", 1)

                # Atomic conditional SQL execution
                sql = text("""
                    UPDATE inventory 
                    SET stock = stock - :qty 
                    WHERE product_id = :product_id 
                      AND seller_id = :seller_id 
                      AND stock >= :qty
                """)

                result = db.execute(
                    sql,
                    {"qty": qty, "product_id": product_id, "seller_id": seller_id}
                )

                if result.rowcount == 0:
                    # Concurrent conflict or stock exhausted
                    db.rollback()
                    raise HTTPException(
                        status_code=status.HTTP_409_CONFLICT,
                        detail=f"Stock reservation failed for item '{product_id}' (seller '{seller_id}'). Insufficient stock or concurrent race condition prevented."
                    )
            # Do NOT commit here — keep open as part of single atomic checkout transaction

    def record_completed_checkout(
        self,
        db: Session,
        idempotency_key: str,
        request_hash: str,
        order_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Persists the order and stores the idempotency key in the database.
        If a concurrent thread committed with the same key in parallel, catches the unique constraint violation,
        rolls back, and safely returns the winning thread's response.
        """
        payload_str = json.dumps(order_data)

        try:
            # 1. Insert order record
            order_rec = OrderRecord(
                order_id=order_data["order_id"],
                idempotency_key=idempotency_key,
                customer_name=order_data.get("customer_name", "Abhishek Roy"),
                delivery_pincode=order_data.get("delivery_pincode", "110001"),
                total_amount=order_data["total_amount"],
                payment_mode=order_data.get("payment_mode", "UPI_AUTO"),
                status="CONFIRMED_ATOMIC",
                order_payload=payload_str
            )
            db.add(order_rec)

            # 2. Insert idempotency record
            idem_rec = IdempotencyRecord(
                key=idempotency_key,
                request_hash=request_hash,
                response_payload=payload_str,
                status="COMPLETED",
                created_at=datetime.utcnow(),
                expires_at=datetime.utcnow() + timedelta(hours=24)
            )
            db.add(idem_rec)
            db.commit()
            return order_data

        except IntegrityError:
            db.rollback()
            # Concurrent race winner committed first; fetch winning response
            record = db.query(IdempotencyRecord).filter(IdempotencyRecord.key == idempotency_key).first()
            if record:
                return json.loads(record.response_payload)
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Concurrent transaction conflict. Please retry."
            )
