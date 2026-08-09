import asyncio
import httpx
from backend.main import app
from backend.database import SessionLocal, Inventory, text

async def run():
    db = SessionLocal()
    db.execute(text("UPDATE inventory SET stock = 1 WHERE product_id = 'prod-arnica' AND seller_id = 'seller-shanti-express'"))
    db.commit()
    db.close()

    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        payload = {
            "idempotency_key": "single-test-run-1",
            "items": [{"product_id": "prod-arnica", "potency": "30CH", "qty": 1, "seller_id": "seller-shanti-express"}],
            "delivery_pincode": "110001",
            "payment_mode": "UPI_AUTO"
        }
        r = await client.post("/api/v1/agent/cart/idempotent-checkout", json=payload)
        print("Single request result:", r.status_code, r.text)

asyncio.run(run())
