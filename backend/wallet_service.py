"""
1goli Triple-Wallet Double-Entry Financial Ledger Service
Manages:
  - Customer Wallets (Cashback, refunds, instant credit)
  - Seller Payout Wallets (Gross sales, escrow hold, disbursements)
  - Platform Revenue & Escrow Ledger (Commissions, GST, clawbacks)
Enforces:
  - Strict Double-Entry Principle: Sum(Debits) == Sum(Credits) across every transaction.
  - Wallet freeze protection on compliance violations.
"""

import uuid
from datetime import datetime, UTC
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import text

from .database import WalletAccount, WalletTransaction, PlatformAuditLog


class WalletLedgerService:
    def __init__(self):
        pass

    def get_or_create_account(
        self,
        db: Session,
        owner_id: str,
        account_type: str
    ) -> WalletAccount:
        """Retrieves or provisions a double-entry ledger account."""
        account_id = f"wallet-{account_type.lower()}-{owner_id}"
        account = db.query(WalletAccount).filter(WalletAccount.account_id == account_id).first()
        if not account:
            try:
                account = WalletAccount(
                    account_id=account_id,
                    owner_id=owner_id,
                    account_type=account_type,
                    balance=0.0,
                    is_frozen=False
                )
                db.add(account)
                db.commit()
                db.refresh(account)
            except Exception:
                db.rollback()
                account = db.query(WalletAccount).filter(WalletAccount.account_id == account_id).first()
        return account

    def post_double_entry_transaction(
        self,
        db: Session,
        debit_account_id: str,
        credit_account_id: str,
        amount: float,
        reference_type: str,
        reference_id: str,
        narration: str
    ) -> Dict[str, Any]:
        """
        Executes an atomic double-entry bookkeeping ledger entry:
          - Debits the debit_account (decreases balance or records expense/asset)
          - Credits the credit_account (increases balance or records liability/revenue)
        """
        if amount <= 0:
            raise ValueError(f"Transaction amount must be positive. Received: ₹{amount}")

        if debit_account_id == credit_account_id:
            raise ValueError(f"Debit and credit accounts cannot be identical: {debit_account_id}")

        # Deterministic alphabetical locking order eliminates deadlock under concurrent transfers
        first_id, second_id = sorted([debit_account_id, credit_account_id])
        acc1 = db.query(WalletAccount).filter(WalletAccount.account_id == first_id).with_for_update().first()
        acc2 = db.query(WalletAccount).filter(WalletAccount.account_id == second_id).with_for_update().first()

        debit_acc = acc1 if debit_account_id == first_id else acc2
        credit_acc = acc2 if debit_account_id == first_id else acc1

        if not debit_acc:
            raise ValueError(f"Debit account '{debit_account_id}' does not exist.")
        if not credit_acc:
            raise ValueError(f"Credit account '{credit_account_id}' does not exist.")

        if debit_acc.is_frozen:
            raise ValueError(f"Debit account '{debit_account_id}' is FROZEN: {debit_acc.freeze_reason}")
        if credit_acc.is_frozen:
            raise ValueError(f"Credit account '{credit_account_id}' is FROZEN: {credit_acc.freeze_reason}")

        # Atomic SQL-Level Ledger Balance Mutation
        db.execute(
            text("UPDATE wallet_accounts SET balance = ROUND(CAST(balance - :amt AS numeric), 2) WHERE account_id = :aid"),
            {"amt": amount, "aid": debit_acc.account_id}
        )
        db.execute(
            text("UPDATE wallet_accounts SET balance = ROUND(CAST(balance + :amt AS numeric), 2) WHERE account_id = :aid"),
            {"amt": amount, "aid": credit_acc.account_id}
        )
        db.refresh(debit_acc)
        db.refresh(credit_acc)

        tx_id = f"tx-{int(datetime.now(UTC).timestamp())}-{uuid.uuid4().hex[:6]}"
        tx = WalletTransaction(
            tx_id=tx_id,
            debit_account_id=debit_acc.account_id,
            credit_account_id=credit_acc.account_id,
            amount=amount,
            reference_type=reference_type,
            reference_id=reference_id,
            narration=narration,
            timestamp=datetime.now(UTC)
        )
        db.add(tx)
        db.commit()

        return {
            "tx_id": tx.tx_id,
            "debit_account": debit_acc.account_id,
            "debit_new_balance": debit_acc.balance,
            "credit_account": credit_acc.account_id,
            "credit_new_balance": credit_acc.balance,
            "amount": amount,
            "reference_type": reference_type,
            "reference_id": reference_id,
            "narration": narration,
            "timestamp": tx.timestamp.isoformat()
        }

    def process_order_escrow_settlement(
        self,
        db: Session,
        order_id: str,
        customer_id: str,
        seller_id: str,
        gross_gmv: float,
        commission_rate: float = 0.08,
        gst_rate: float = 0.18
    ) -> Dict[str, Any]:
        """
        Processes multi-party double-entry split for confirmed order:
          1. Customer pays Gross GMV -> Platform Escrow
          2. Platform Escrow -> Seller Wallet (Net payout = GMV - Commission - GST)
          3. Platform Escrow -> Platform Revenue (Commission + GST)
        """
        # Provision accounts
        cust_wallet = self.get_or_create_account(db, customer_id, "CUSTOMER")
        seller_wallet = self.get_or_create_account(db, seller_id, "SELLER")
        escrow_acc = self.get_or_create_account(db, "1goli-escrow", "PLATFORM_ESCROW")
        revenue_acc = self.get_or_create_account(db, "1goli-revenue", "PLATFORM_REVENUE")

        commission = round(gross_gmv * commission_rate, 2)
        gst = round(commission * gst_rate, 2)
        total_platform_fee = round(commission + gst, 2)
        seller_net_payout = round(gross_gmv - total_platform_fee, 2)

        # Step 1: Customer -> Escrow
        tx1 = self.post_double_entry_transaction(
            db=db,
            debit_account_id=cust_wallet.account_id,
            credit_account_id=escrow_acc.account_id,
            amount=gross_gmv,
            reference_type="ORDER_PAYMENT",
            reference_id=order_id,
            narration=f"Payment received for Order {order_id}"
        )

        # Step 2: Escrow -> Seller Wallet (Net)
        tx2 = self.post_double_entry_transaction(
            db=db,
            debit_account_id=escrow_acc.account_id,
            credit_account_id=seller_wallet.account_id,
            amount=seller_net_payout,
            reference_type="SELLER_DISBURSEMENT",
            reference_id=order_id,
            narration=f"Net earnings credited for Order {order_id}"
        )

        # Step 3: Escrow -> Platform Revenue
        tx3 = self.post_double_entry_transaction(
            db=db,
            debit_account_id=escrow_acc.account_id,
            credit_account_id=revenue_acc.account_id,
            amount=total_platform_fee,
            reference_type="PLATFORM_COMMISSION",
            reference_id=order_id,
            narration=f"Platform fee (₹{commission:.2f}) + GST (₹{gst:.2f}) on Order {order_id}"
        )

        return {
            "order_id": order_id,
            "gross_gmv": gross_gmv,
            "seller_net_payout": seller_net_payout,
            "platform_commission": commission,
            "gst_on_commission": gst,
            "total_platform_fee": total_platform_fee,
            "transactions": [tx1["tx_id"], tx2["tx_id"], tx3["tx_id"]],
            "seller_balance": seller_wallet.balance,
            "revenue_balance": revenue_acc.balance
        }

    def freeze_account(
        self,
        db: Session,
        account_id: str,
        freeze: bool,
        reason: str,
        actor_id: str = "superadmin@1goli.com"
    ) -> Dict[str, Any]:
        """Freezes or unfreezes a wallet account."""
        acc = db.query(WalletAccount).filter(WalletAccount.account_id == account_id).first()
        if not acc:
            raise ValueError(f"Account {account_id} not found.")

        acc.is_frozen = freeze
        acc.freeze_reason = reason if freeze else None
        db.commit()

        audit = PlatformAuditLog(
            actor_id=actor_id,
            actor_role="SUPER_ADMIN",
            action_type="WALLET_FREEZE_TOGGLE",
            entity_id=account_id,
            old_value=f"is_frozen={not freeze}",
            new_value=f"is_frozen={freeze}, reason={reason}",
            reason="Risk & Compliance enforcement"
        )
        db.add(audit)
        db.commit()

        return {
            "account_id": acc.account_id,
            "is_frozen": acc.is_frozen,
            "freeze_reason": acc.freeze_reason
        }

    def reconcile_global_ledger(self, db: Session) -> Dict[str, Any]:
        """
        Calculates independent sums of all debits and all credits across the entire wallet_transactions table.
        Double-entry invariant: Total Debits == Total Credits.
        """
        debit_sum_row = db.execute(text("SELECT COALESCE(SUM(amount), 0.0) FROM wallet_transactions WHERE debit_account_id IS NOT NULL")).fetchone()
        credit_sum_row = db.execute(text("SELECT COALESCE(SUM(amount), 0.0) FROM wallet_transactions WHERE credit_account_id IS NOT NULL")).fetchone()

        total_debits = round(float(debit_sum_row[0]), 2)
        total_credits = round(float(credit_sum_row[0]), 2)
        discrepancy = round(abs(total_debits - total_credits), 2)
        is_balanced = (discrepancy == 0.0)

        return {
            "total_debits": total_debits,
            "total_credits": total_credits,
            "discrepancy": discrepancy,
            "is_balanced": is_balanced
        }


# Global singleton instance
wallet_ledger_service = WalletLedgerService()

