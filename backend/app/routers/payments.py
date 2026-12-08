"""
Razorpay Standard Web Checkout API Router.
Provides order creation (`POST /api/create-order`) and HMAC-SHA256 payment
signature verification (`POST /api/verify-payment`).
"""
import datetime
import hashlib
import hmac
import os
import uuid
from typing import Any, Dict, Optional

import razorpay
import razorpay.errors
from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import PaymentOrder
from . import auth

router = APIRouter(prefix="/api", tags=["Payments"])


class CreateOrderRequest(BaseModel):
    amount: Optional[int] = None
    currency: str = "INR"
    receipt: Optional[str] = None
    plan_id: Optional[str] = None
    billing_cycle: Optional[str] = None


class VerifyPaymentRequest(BaseModel):
    razorpay_order_id: Optional[str] = None
    razorpay_payment_id: Optional[str] = None
    razorpay_signature: Optional[str] = None


def _get_optional_user_id(authorization: Optional[str]) -> Optional[str]:
    if not authorization or not authorization.startswith("Bearer "):
        return None
    token = authorization[len("Bearer "):].strip()
    payload = auth.decode_jwt_token(token)
    return str(payload["sub"]) if payload and payload.get("sub") else None


def _razorpay_credentials() -> tuple[str, str]:
    key_id = os.getenv("RAZORPAY_KEY_ID", "").strip()
    key_secret = os.getenv("RAZORPAY_KEY_SECRET", "").strip()
    return key_id, key_secret


@router.post("/create-order")
def create_order(
    payload: CreateOrderRequest,
    authorization: Optional[str] = Header(default=None),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Create a Razorpay Order after validating amount >= 100 smallest units."""
    if payload.amount is None or payload.amount < 100:
        raise HTTPException(
            status_code=400,
            detail="Invalid order amount. Minimum amount is 100 paise.",
        )

    currency = (payload.currency or "INR").strip().upper()
    if len(currency) != 3 or not currency.isalpha():
        raise HTTPException(status_code=400, detail="Currency must be a valid 3-letter ISO code.")

    key_id, key_secret = _razorpay_credentials()
    if not key_id or not key_secret:
        raise HTTPException(
            status_code=401,
            detail="Razorpay API credentials are not configured on the server.",
        )

    receipt = (payload.receipt or f"ctf_rcpt_{uuid.uuid4().hex[:12]}")[:40]
    notes: Dict[str, str] = {}
    if payload.plan_id:
        notes["plan_id"] = payload.plan_id[:64]
    if payload.billing_cycle:
        notes["billing_cycle"] = payload.billing_cycle[:32]

    order_payload: Dict[str, Any] = {
        "amount": int(payload.amount),
        "currency": currency,
        "receipt": receipt,
    }
    if notes:
        order_payload["notes"] = notes

    try:
        client = razorpay.Client(auth=(key_id, key_secret))
        rzp_order = client.order.create(data=order_payload)
    except razorpay.errors.BadRequestError as exc:
        msg = str(exc)
        lower = msg.lower()
        if "authentication" in lower or "unauthorized" in lower or "api key" in lower:
            raise HTTPException(status_code=401, detail=f"Razorpay authentication failed: {msg}")
        raise HTTPException(status_code=500, detail=f"Razorpay order creation failed: {msg}")
    except (razorpay.errors.GatewayError, razorpay.errors.ServerError, Exception) as exc:
        msg = str(exc)
        if "401" in msg or "authentication" in msg.lower():
            raise HTTPException(status_code=401, detail=f"Razorpay authentication failed: {msg}")
        raise HTTPException(status_code=500, detail=f"Razorpay order creation error: {msg}")

    order_id = str(rzp_order.get("id") or "")
    if not order_id:
        raise HTTPException(status_code=500, detail="Razorpay did not return an order ID.")

    user_id = _get_optional_user_id(authorization)
    record = PaymentOrder(
        user_id=user_id,
        razorpay_order_id=order_id,
        amount=int(rzp_order.get("amount", payload.amount)),
        currency=str(rzp_order.get("currency", currency)),
        receipt=str(rzp_order.get("receipt", receipt)),
        plan_id=payload.plan_id,
        billing_cycle=payload.billing_cycle,
        status="created",
    )
    db.add(record)
    db.commit()

    return {
        "order_id": record.razorpay_order_id,
        "amount": record.amount,
        "currency": record.currency,
        "receipt": record.receipt,
        "key_id": key_id,
    }


@router.post("/verify-payment")
def verify_payment(
    payload: VerifyPaymentRequest,
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Verify Razorpay Checkout payment signature using HMAC-SHA256."""
    order_id = (payload.razorpay_order_id or "").strip()
    payment_id = (payload.razorpay_payment_id or "").strip()
    signature = (payload.razorpay_signature or "").strip()

    if not order_id or not payment_id or not signature:
        raise HTTPException(
            status_code=400,
            detail="Missing required payment verification fields.",
        )

    _, key_secret = _razorpay_credentials()
    if not key_secret:
        raise HTTPException(
            status_code=401,
            detail="Razorpay API secret is not configured on the server.",
        )

    signed_payload = f"{order_id}|{payment_id}".encode("utf-8")
    expected_signature = hmac.new(
        key_secret.encode("utf-8"),
        signed_payload,
        hashlib.sha256,
    ).hexdigest()

    if not hmac.compare_digest(expected_signature, signature):
        raise HTTPException(
            status_code=400,
            detail="Payment signature mismatch. Order was not marked as paid.",
        )

    record = (
        db.query(PaymentOrder)
        .filter(PaymentOrder.razorpay_order_id == order_id)
        .first()
    )
    if record:
        record.razorpay_payment_id = payment_id
        record.status = "paid"
        record.verified_at = datetime.datetime.utcnow()
        db.commit()

    return {
        "success": True,
        "verified": True,
        "order_id": order_id,
        "payment_id": payment_id,
        "status": "paid",
    }
