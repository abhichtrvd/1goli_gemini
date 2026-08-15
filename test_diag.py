import asyncio
import httpx
from backend.main import app

async def run_diag():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as c:
        r = await c.post('/api/v1/agent/cart/idempotent-checkout', json={
            'idempotency_key': 'diag-test-1',
            'items': [{'product_id': 'prod-berberis-aquifolium', 'potency': 'Q', 'qty': 1, 'seller_id': 'seller-apex'}],
            'delivery_pincode': '110001',
            'payment_mode': 'UPI_AUTO'
        })
        print("Status code:", r.status_code)
        print("Response text:", r.text)

if __name__ == "__main__":
    asyncio.run(run_diag())
