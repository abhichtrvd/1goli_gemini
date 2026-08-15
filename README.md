# 1goli — World-Class Health & Homeopathy Commerce Platform

Production-ready health-commerce platform featuring PostgreSQL 18 native `pgvector` HNSW vector search, ACID atomic stock reservation, multi-process race condition prevention, Amazon-grade Seller Central Portal, Super Admin regulatory governance, and live consumption-cycle reorder history.

---

## 🌟 Architecture & Key Features

### 1. Amazon Seller Central Portal & Multi-Seller Governance
- **Executive KPI Dashboard**: Live tracking of Gross Sales, Net Payout, Units Sold, Active SKUs, Buy Box Win Rate (real-time price competition across multi-seller inventory in PostgreSQL), and Return Rates.
- **Account Health Engine**:
  - Continuous monitoring of Order Defect Rate (ODR < 1.0%), Late Shipment Rate (LSR < 4.0%), Pre-fulfillment Cancellation Rate (CR < 2.5%), Valid Tracking Rate (VTR > 95%), Prescription Compliance (100%), and Authenticity (99.0%).
  - Configurable health thresholds stored in PostgreSQL `platform_settings`.
  - Admin review flag vs. auto-suspend policy toggle.
- **Transactional Bulk Catalog & Inventory Upload**:
  - Supports CSV/JSON multi-row catalog ingestion with row-by-row validation, price/stock checks, and downloadable error reports.
- **Returns, Restock & Payout Reversal Pipeline**:
  - Full reverse logistics workflow: Return request $\rightarrow$ Warehouse Inspection (Sellable vs. Damaged) $\rightarrow$ Atomic inventory restock $\rightarrow$ Automatic payout reversal / clawback recorded in immutable `seller_payout_adjustments` ledger.
  - **Configurable Commission Policy (`platform_fee_refundable_on_return`)**: When enabled (default), marketplace commission & GST are refunded on returns, ensuring sellers only pay back net disbursements. When disabled, the platform retains commission as a return-processing fee with transparent audit disclosures.
  - **Partial Return Proration**: Continuous proportional proration for item-level partial returns.
- **Team Permissions & RBAC**: Granular role-based controls for Store Managers, Inventory Specialists, Returns Handlers, and Auditors.

### 2. Live PostgreSQL Reorder Rail ("Buy Again")
- Direct backend integration via `/api/v1/user/reorder-history`.
- Dynamic consumption calculation based on 30-day medical cycles, displaying real-time refill urgency badges (*"Refill due in 3 days"*, *"Due today"*, *"Overdue"*) and instant 1-tap reordering.

### 3. Native pgvector HNSW Semantic Search
- PostgreSQL 18 native `vector(384)` column on `catalog_products` with `hnsw (embedding_vec vector_cosine_ops)`.
- Pretrained multilingual neural embeddings (`sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2`).
- Sub-millisecond vector similarity search using native pgvector `<=>` cosine distance operator.

### 4. Zero Race-Condition ACID Stock Reservation
- Database-backed atomic conditional update pattern:
  ```sql
  UPDATE inventory 
  SET stock = stock - :qty 
  WHERE product_id = :product_id 
    AND seller_id = :seller_id 
    AND stock >= :qty;
  ```
- Checked via affected row count. If `0`, atomically rejected with HTTP 409 Conflict. Zero overselling verified under 10-buyer concurrent load.

### 5. Guaranteed Idempotent Checkout
- Idempotency records stored in database table `idempotency_records` with a unique constraint on `idempotency_key`. Duplicate requests return cached order payload with zero duplicate charges.

### 6. Super Admin Control Center & Regulatory Governance
- **Master Platform Toggles**: `multi_seller_mode_enabled`, `nearest_seller_routing_enabled`, `pharmacist_only_rx_review`.
- **System Toggles**: Gating for Homeopathy, Ayurvedic, Allopathic (Schedule H), Unani, Siddha, Medical Devices, and General OTC.
- **Seller Lifecycle State Machine**: Enforces strict transitions (`ACTIVE`, `HIDDEN`, `SUSPENDED`, `ARCHIVED`, `DELETED`).
- **Prescription Review & Immutable Audit Logging**: Complete traceability for every setting modification and order approval.

---

## 🧪 Automated Test & Scale Benchmark Suite

```powershell
# Run the full 11-test automated suite (Admin Compliance, Concurrency, Buy Box, HNSW Search)
python -m pytest backend/ -v

# Run Scale Database Seeding Engine (2,880 Products, 18 Sellers, 9,988 Inventory Offers)
python backend/seed_scale_fixture.py

# Run Scale HNSW Vector Search Benchmark (EXPLAIN ANALYZE, ef_search parameter tuning, 6 symptom spot-checks)
python backend/test_scale_vector_search.py

# Run Scale Buy Box Window-Function Query Benchmark (EXPLAIN ANALYZE on 10,002 offers)
python backend/test_scale_buy_box.py

# Run Scale Concurrency Stress Test (75 concurrent checkouts across 25 SKUs + atomic stock races)
python backend/test_scale_concurrency.py
```

---

## 🚀 Running Locally

### 1. Database Setup & Vector Migration
```powershell
python backend/seed_scale_fixture.py
```

### 2. Start Backend API Server
```powershell
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```
Interactive OpenAPI Documentation: `http://127.0.0.1:8000/docs`

### 3. Start Frontend Web Application
```powershell
python -m http.server 3000
```
Open `http://localhost:3000` in your web browser. Access the **Seller Central** and **Super Admin** control centers directly from the top navigation bar!
