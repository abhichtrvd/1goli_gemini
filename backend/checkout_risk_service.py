"""
1goli Unified Checkout & COD/RTO Risk Engine
GoKwik-style high-conversion checkout features:
  - Pincode Address Intelligence (Auto-resolve City, State & Logistics Tier)
  - 1-Click Repeat Checkout for Returning Customers
  - Real-Time COD & RTO (Return-to-Origin) Prediction & Policy Gating
  - Configurable Platform Risk Thresholds
"""

import json
from datetime import datetime, UTC
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session

from .database import (
    UserAddress,
    OrderRecord,
    OrderReturn,
    PlatformSetting,
    PlatformAuditLog,
    CatalogProduct,
    Inventory
)

# Known Indian PIN Code Intelligence Map (Fallback Directory)
PINCODE_DIRECTORY = {
    "110001": {"city": "New Delhi", "state": "Delhi", "tier": "TIER_1", "rto_risk_pct": 2.1},
    "110016": {"city": "New Delhi", "state": "Delhi", "tier": "TIER_1", "rto_risk_pct": 2.4},
    "201301": {"city": "Noida", "state": "Uttar Pradesh", "tier": "TIER_1", "rto_risk_pct": 3.2},
    "122001": {"city": "Gurugram", "state": "Haryana", "tier": "TIER_1", "rto_risk_pct": 2.8},
    "243001": {"city": "Bareilly", "state": "Uttar Pradesh", "tier": "TIER_2", "rto_risk_pct": 4.5},
    "400001": {"city": "Mumbai", "state": "Maharashtra", "tier": "TIER_1", "rto_risk_pct": 1.9},
    "560001": {"city": "Bengaluru", "state": "Karnataka", "tier": "TIER_1", "rto_risk_pct": 1.8},
    "700001": {"city": "Kolkata", "state": "West Bengal", "tier": "TIER_1", "rto_risk_pct": 3.8},
    "600001": {"city": "Chennai", "state": "Tamil Nadu", "tier": "TIER_1", "rto_risk_pct": 2.0},
    "500001": {"city": "Hyderabad", "state": "Telangana", "tier": "TIER_1", "rto_risk_pct": 2.2}
}


class CheckoutRiskService:
    def __init__(self):
        pass

    def lookup_pincode_intelligence(self, pincode: str) -> Dict[str, Any]:
        """Resolves City, State, Tier and default RTO risk for an Indian postal pincode."""
        p_clean = str(pincode).strip()
        if not (len(p_clean) == 6 and p_clean.isdigit()):
            return {
                "valid": False,
                "pincode": p_clean,
                "error": "Invalid Indian postal PIN code format. Must be exactly 6 numeric digits."
            }

        if p_clean in PINCODE_DIRECTORY:
            info = PINCODE_DIRECTORY[p_clean]
            return {
                "valid": True,
                "pincode": p_clean,
                "city": info["city"],
                "state": info["state"],
                "tier": info["tier"],
                "baseline_rto_risk_pct": info["rto_risk_pct"]
            }

        # Dynamic state inference based on Indian postal zones (First 2 digits)
        prefix = int(p_clean[:2])
        if prefix in [11]:
            state = "Delhi"
        elif prefix in [12, 13]:
            state = "Haryana"
        elif prefix in [14, 15]:
            state = "Punjab"
        elif prefix in [16]:
            state = "Chandigarh"
        elif prefix in [17]:
            state = "Himachal Pradesh"
        elif prefix in [18, 19]:
            state = "Jammu & Kashmir"
        elif prefix in range(20, 29):
            state = "Uttar Pradesh"
        elif prefix in range(30, 35):
            state = "Rajasthan"
        elif prefix in range(36, 40):
            state = "Gujarat"
        elif prefix in range(40, 45):
            state = "Maharashtra"
        elif prefix in range(45, 49):
            state = "Madhya Pradesh"
        elif prefix in range(50, 54):
            state = "Andhra Pradesh / Telangana"
        elif prefix in range(56, 60):
            state = "Karnataka"
        elif prefix in range(60, 65):
            state = "Tamil Nadu"
        elif prefix in range(67, 70):
            state = "Kerala"
        elif prefix in range(70, 75):
            state = "West Bengal"
        elif prefix in range(75, 78):
            state = "Odisha"
        elif prefix in range(80, 86):
            state = "Bihar / Jharkhand"
        else:
            state = "India"

        return {
            "valid": True,
            "pincode": p_clean,
            "city": f"Sector {p_clean[:3]}",
            "state": state,
            "tier": "TIER_2",
            "baseline_rto_risk_pct": 5.0
        }

    def save_user_address(
        self,
        db: Session,
        user_id: str,
        name: str,
        phone: str,
        address_line: str,
        pincode: str,
        is_default: bool = False
    ) -> Dict[str, Any]:
        """Saves a validated delivery address for 1-click repeat checkout."""
        geo = self.lookup_pincode_intelligence(pincode)
        if not geo["valid"]:
            raise ValueError(geo["error"])

        if is_default:
            db.query(UserAddress).filter(UserAddress.user_id == user_id).update({"is_default": False})

        addr_id = f"addr-{user_id}-{int(datetime.now(UTC).timestamp())}"
        address = UserAddress(
            id=addr_id,
            user_id=user_id,
            name=name,
            phone=phone,
            address_line=address_line,
            city=geo["city"],
            state=geo["state"],
            pincode=pincode,
            is_default=is_default
        )
        db.add(address)
        db.commit()
        db.refresh(address)

        return {
            "address_id": address.id,
            "user_id": address.user_id,
            "name": address.name,
            "phone": address.phone,
            "address_line": address.address_line,
            "city": address.city,
            "state": address.state,
            "pincode": address.pincode,
            "is_default": address.is_default
        }

    def get_user_addresses(self, db: Session, user_id: str) -> List[Dict[str, Any]]:
        """Fetches all saved addresses for a customer."""
        records = db.query(UserAddress).filter(UserAddress.user_id == user_id).order_by(UserAddress.is_default.desc()).all()
        return [
            {
                "address_id": r.id,
                "name": r.name,
                "phone": r.phone,
                "address_line": r.address_line,
                "city": r.city,
                "state": r.state,
                "pincode": r.pincode,
                "is_default": r.is_default
            }
            for r in records
        ]

    def evaluate_cod_rto_risk(
        self,
        db: Session,
        customer_id: str,
        delivery_pincode: str,
        order_amount: float
    ) -> Dict[str, Any]:
        """
        Computes composite COD Return-To-Origin (RTO) Risk Score (0 - 100).
        Formula:
          RTO_Score = (Customer_History_Weight * 40%) + (Pincode_Risk_Weight * 30%) + (Cart_Value_Weight * 30%)
        """
        # 1. Customer History Score (0 - 40 pts)
        past_orders = db.query(OrderRecord).filter(OrderRecord.order_payload.like(f"%{customer_id}%")).limit(20).all()
        total_orders = len(past_orders)
        
        # Check returns/clawbacks
        past_returns = db.query(OrderReturn).filter(OrderReturn.customer_id == customer_id).limit(20).all()
        total_returns = len(past_returns)

        if total_orders == 0:
            cust_score = 15.0  # Neutral for new user
        else:
            return_rate = total_returns / max(total_orders, 1)
            if return_rate > 0.4:
                cust_score = 40.0  # High return history
            elif return_rate > 0.2:
                cust_score = 25.0
            else:
                cust_score = 5.0   # Verified reliable customer

        # 2. Pincode Tier Risk Score (0 - 30 pts)
        pincode_info = self.lookup_pincode_intelligence(delivery_pincode)
        tier = pincode_info.get("tier", "TIER_2")
        baseline_rto = pincode_info.get("baseline_rto_risk_pct", 5.0)

        if tier == "TIER_1":
            pincode_score = 5.0
        elif tier == "TIER_2":
            pincode_score = 15.0
        else:
            pincode_score = 28.0

        if baseline_rto > 6.0:
            pincode_score = min(30.0, pincode_score + 10.0)

        # 3. Cart Value Risk Score (0 - 30 pts)
        if order_amount <= 500.0:
            value_score = 4.0
        elif order_amount <= 1500.0:
            value_score = 12.0
        elif order_amount <= 3000.0:
            value_score = 20.0
        else:
            value_score = 30.0  # High ticket COD carries substantial RTO exposure

        total_risk_score = round(cust_score + pincode_score + value_score, 1)

        # Retrieve admin policy thresholds from platform_settings
        setting_max_cod = db.query(PlatformSetting).filter(PlatformSetting.key == "cod_max_order_limit").first()
        max_cod_limit = float(setting_max_cod.value) if setting_max_cod else 3000.0

        # Action Decision
        if total_risk_score < 35.0:
            risk_tier = "LOW_RISK"
            cod_allowed = True
            action_required = "DIRECT_COD_APPROVED"
            deposit_required = 0.0
            prepaid_incentive_discount_pct = 0.0
            message = "Eligible for instant 1-tap Cash on Delivery."
        elif total_risk_score <= 70.0:
            risk_tier = "MEDIUM_RISK"
            cod_allowed = True
            action_required = "OTP_OR_RESERVATION_DEPOSIT"
            deposit_required = 50.0  # Rs. 50 refundable delivery commitment deposit
            prepaid_incentive_discount_pct = 3.0
            message = "Moderate RTO risk. Requires SMS OTP confirmation or Rs. 50 advance delivery reservation."
        else:
            risk_tier = "HIGH_RISK"
            cod_allowed = False
            action_required = "PREPAID_ONLY_OR_DEPOSIT"
            deposit_required = round(order_amount * 0.20, 2)  # 20% advance deposit
            prepaid_incentive_discount_pct = 5.0
            message = "High RTO risk profile. COD restricted. Pay online to get extra 5% instant discount."

        if order_amount > max_cod_limit:
            cod_allowed = False
            risk_tier = "HIGH_RISK"
            action_required = "EXCEEDS_MAX_COD_LIMIT"
            message = f"Order total exceeds max allowed COD limit of Rs. {max_cod_limit:.2f}. Please choose UPI or Card payment."

        return {
            "rto_risk_score": total_risk_score,
            "risk_tier": risk_tier,
            "cod_allowed": cod_allowed,
            "action_required": action_required,
            "deposit_required_inr": deposit_required,
            "prepaid_incentive_discount_pct": prepaid_incentive_discount_pct,
            "score_breakdown": {
                "customer_history_score": cust_score,
                "pincode_risk_score": pincode_score,
                "cart_value_score": value_score
            },
            "pincode_details": pincode_info,
            "message": message
        }


# Global singleton instance
checkout_risk_service = CheckoutRiskService()
