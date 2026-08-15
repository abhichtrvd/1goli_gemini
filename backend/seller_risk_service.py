"""
1goli Seller Fraud & Risk Scoring Engine
Provides:
  - Real-time Seller Fraud Risk Scoring (0 - 100)
  - Configurable Policy Enforcement (Flag for Admin Review by default; Auto-Freeze only behind explicit platform toggle)
  - Immutable Risk Audit Logging with Evidence Breakdown and Appealability
"""

import json
from datetime import datetime, UTC
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session

from .database import (
    Seller,
    SellerHealthMetric,
    OrderReturn,
    PlatformAuditLog,
    PlatformSetting,
    WalletAccount
)
from .wallet_service import wallet_ledger_service


class SellerRiskService:
    def __init__(self):
        pass

    def evaluate_seller_fraud_risk(
        self,
        db: Session,
        seller_id: str,
        recent_complaints: int = 0,
        unfulfilled_rate_pct: float = 0.0,
        tampered_returns_count: int = 0
    ) -> Dict[str, Any]:
        """
        Computes composite Seller Fraud Risk Score (0 - 100):
          - Unfulfilled / Cancellation rate (0 - 30 pts)
          - Counterfeit / Authenticity complaints (0 - 40 pts)
          - Tampered / Wrong item dispatch (0 - 30 pts)

        Enforcement Guardrail:
          - By default, CRITICAL_FRAUD triggers 'FLAG_FOR_ADMIN_REVIEW' with dispute/appeal rights.
          - Automatic account/wallet freezing occurs ONLY if 'auto_freeze_on_critical_fraud' is explicitly enabled in PlatformSettings.
        """
        seller = db.query(Seller).filter(Seller.seller_id == seller_id).first()
        if not seller:
            raise ValueError(f"Seller {seller_id} not found.")

        # 1. Unfulfilled Rate Score (0 - 30 pts)
        if unfulfilled_rate_pct > 15.0:
            unfulfilled_score = 30.0
        elif unfulfilled_rate_pct > 5.0:
            unfulfilled_score = 15.0
        else:
            unfulfilled_score = round(unfulfilled_rate_pct * 1.5, 1)

        # 2. Authenticity Complaints Score (0 - 40 pts)
        if recent_complaints >= 3:
            authenticity_score = 40.0
        elif recent_complaints >= 1:
            authenticity_score = 25.0
        else:
            authenticity_score = 0.0

        # 3. Tampered Returns / Wrong Dispatches (0 - 30 pts)
        if tampered_returns_count >= 3:
            tamper_score = 30.0
        elif tampered_returns_count >= 1:
            tamper_score = 15.0
        else:
            tamper_score = 0.0

        total_risk_score = round(unfulfilled_score + authenticity_score + tamper_score, 1)

        # Check configurable platform setting for auto-freeze
        setting_auto_freeze = db.query(PlatformSetting).filter(
            PlatformSetting.key == "auto_freeze_on_critical_fraud"
        ).first()
        auto_freeze_enabled = (setting_auto_freeze.value.lower() == "true") if setting_auto_freeze else False

        # Action Policy
        if total_risk_score < 30.0:
            tier = "HEALTHY"
            action = "NO_ACTION_REQUIRED"
            is_frozen = False
            message = "Seller health and authenticity metrics in good standing."
        elif total_risk_score < 60.0:
            tier = "ELEVATED_MONITORING"
            action = "ENHANCED_BATCH_INSPECTION"
            is_frozen = False
            message = "Seller placed under proactive batch inspection."
        elif total_risk_score < 90.0:
            tier = "RESTRICTED"
            action = "ESCROW_PAYOUT_DELAY_14_DAYS"
            is_frozen = False
            message = "Payout settlement window extended to 14 days pending quality review."
        else:
            tier = "CRITICAL_FRAUD"
            if auto_freeze_enabled:
                action = "AUTO_WALLET_FREEZE_AND_SUSPEND"
                is_frozen = True
                seller.status = "SUSPENDED"
                seller_wallet_id = f"wallet-seller-{seller_id}"
                wallet_acc = db.query(WalletAccount).filter(WalletAccount.account_id == seller_wallet_id).first()
                if wallet_acc:
                    wallet_acc.is_frozen = True
                    wallet_acc.freeze_reason = f"CRITICAL Fraud Risk Score ({total_risk_score}/100)"
                message = "Seller suspended and wallet frozen automatically per platform policy."
            else:
                action = "FLAG_FOR_ADMIN_REVIEW"
                is_frozen = False
                message = "Critical fraud risk detected. Flagged for Super Admin review with evidence dossier."

            # Structured Evidence-Based Audit Log
            audit = PlatformAuditLog(
                actor_id="system-risk-engine",
                actor_role="SYSTEM",
                action_type="SELLER_FRAUD_RISK_EVALUATED",
                entity_id=seller_id,
                old_value=f"status={seller.status}",
                new_value=f"risk_score={total_risk_score}, action={action}, auto_freeze={auto_freeze_enabled}",
                reason=(
                    f"Fraud evaluation: unfulfilled_rate={unfulfilled_rate_pct}%, "
                    f"complaints={recent_complaints}, tampered_returns={tampered_returns_count}. "
                    f"Appealable: True."
                )
            )
            db.add(audit)
            db.commit()

        return {
            "seller_id": seller_id,
            "seller_name": seller.seller_name,
            "fraud_risk_score": total_risk_score,
            "risk_tier": tier,
            "action_enforced": action,
            "is_wallet_frozen": is_frozen,
            "auto_freeze_policy_enabled": auto_freeze_enabled,
            "appealable": True,
            "message": message,
            "score_breakdown": {
                "unfulfilled_score": unfulfilled_score,
                "authenticity_complaints_score": authenticity_score,
                "tamper_dispatch_score": tamper_score
            }
        }


# Global singleton instance
seller_risk_service = SellerRiskService()
