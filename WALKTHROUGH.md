# 1goli Platform Walkthrough — Production Architecture & Verification

This document provides the comprehensive, verified architectural walkthrough of the **1goli Ecommerce Platform**, covering the PostgreSQL 18 native `pgvector` HNSW index implementation, query planner execution plans (`EXPLAIN ANALYZE`), ACID atomic stock reservation, dedicated role security, multi-seller governance, and automated test suite results.

---

## 1. System Architecture & Project Layout

The repository located at `C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini` is organized into a modular full-stack architecture:

```
1goli ecommerce gemini/
├── index.html                               # Modern HTML shell (Plus Jakarta Sans, Inter, SEO meta)
├── README.md                                # Comprehensive system documentation
├── WALKTHROUGH.md                           # Detailed architectural and verification walkthrough
├── .env.example                             # Environment configuration template (zero leaked secrets)
├── .gitignore                               # Excludes .env, *.db, models/, pgvector_src/, cache
├── test_search.py                           # Real database vector search verification script
├── migrate_vector_hnsw.py                   # PostgreSQL 18 pgvector & HNSW index migration script
├── src/                                     # Pure TypeScript Frontend & UI Design System
│   ├── styles.css                           # Curated color palette (Forest Slate, Jade, Warm Ivory)
│   ├── types.ts                             # TypeScript data models and API schemas
│   ├── mockData.ts                          # Catalog remedies and seller data
│   ├── searchEngine.ts                      # Client-side search & multilingual NLU coordinator
│   ├── app.ts                               # Full application state coordinator
│   ├── app.bundle.js                        # Zero-dependency browser bundle
│   └── components/
│       ├── Header.ts                        # Dominant search bar, voice trigger, location SLA
│       ├── TrustStrip.ts                    # Licensed pharmacy guarantee, cold-chain assurance
│       ├── ReorderRail.ts                   # 30-day consumption cycle & 1-tap reorder
│       ├── CategoryRail.ts                  # Icon-first navigation with admin category locks
│       ├── ProductCard.ts                   # Multi-seller price preview & AI explanation badge
│       ├── ProductDetailModal.ts            # Single PDP ladder (Lowest vs 2-Hr vs Brand Depot)
│       ├── CartCheckoutDrawer.ts            # Persistent cart, Rx upload, atomic checkout trigger
│       ├── SearchModal.ts                   # Search overlay with audio waveform recorder
│       ├── SuperAdminModal.ts               # Super Admin Control Center & compliance dashboard
│       ├── DoctorConsultModal.ts            # BHMS/MD tele-booking & digital Rx flow
│       ├── WhatsAppSimulator.ts             # Conversational WhatsApp commerce simulator
│       ├── HealthProfileModal.ts            # Encrypted chronic care profile
│       └── AgenticAPIDrawer.ts              # OpenAPI playground for AI shopping agents
└── backend/                                 # Production Python/FastAPI Backend
    ├── main.py                              # FastAPI gateway with CORS, OpenAPI, and admin routes
    ├── database.py                          # PostgreSQL engine, connection pooling, table schemas
    ├── models.py                            # Pydantic v2 schemas and validation contracts
    ├── search_service.py                    # 384-dimensional dense vector HNSW cosine search
    ├── idempotency.py                       # Atomic conditional SQL update & idempotency store
    ├── admin_service.py                     # Super Admin platform settings & governance service
    ├── test_concurrency.py                  # Automated asynchronous race condition test suite
    └── test_admin_compliance.py             # Super Admin compliance and audit log test suite
```

---

## 2. Module-by-Module Audit & Status Matrix

| Module / Component | Status | Details & Implementation Truth |
| :--- | :--- | :--- |
| **Native pgvector HNSW Indexing** | **REAL** | PostgreSQL 18 native `vector(384)` column on `catalog_products` with `hnsw (embedding_vec vector_cosine_ops)`. Live `EXPLAIN ANALYZE` confirms `Index Scan using idx_catalog_products_embedding_hnsw` with native `<=>` operator. |
| **Atomic Stock Reservation** | **REAL** | Atomic conditional SQL statement (`UPDATE inventory SET stock = stock - :qty WHERE product_id = :pid AND seller_id = :sid AND stock >= :qty`) checked via affected row count. **Zero overselling verified via live 10-buyer race test.** |
| **Idempotency Service** | **REAL** | PostgreSQL table (`idempotency_records`) with unique primary key constraint. Duplicate keys immediately return cached payload. **Zero double-charging verified via 10-request concurrent load test.** |
| **Least Privilege Role Security** | **REAL** | Dedicated application role `onegoli_app_user` with restricted DML permissions on `catalog_products`, `inventory`, `orders`, `idempotency_records`, and `platform_settings`. All tests run under this role. |
| **FastAPI Backend Gateway** | **REAL** | Live FastAPI server running with SQLAlchemy session dependency injection (`Depends(get_db)`), Pydantic v2 validation, and OpenAPI documentation at `/docs`. |
| **Super Admin Governance** | **REAL** | Database tables for `platform_settings`, `platform_audit_logs`, `sellers`, `seller_documents`, `seller_permissions`, and `order_prescriptions`. Audited state transitions and category gates. |
| **Single PDP & Multi-Seller Ladder** | **PARTIAL** | Complete interactive UI in [`ProductDetailModal.ts`](file:///c:/Users/abhic/OneDrive/Development/1goli%20ecommerce%20gemini/src/components/ProductDetailModal.ts) comparing Lowest Price vs Fastest 2-Hr Hyperlocal vs Brand Depot; backed by live inventory offers in PostgreSQL. |
| **30-Day Reorder Rail ("Buy Again")** | **PARTIAL** | Interactive UI tracking consumption cycles (*"Refill due in 3 days"*); stored in `localStorage`, ready to bind to user order history endpoint. |
| **Doctor Tele-Clinic Booking** | **PARTIAL** | Interactive scheduling UI and digital Rx cart injection; tele-consultation video stream is simulated (ready for Twilio / LiveKit in production). |
| **WhatsApp Commerce** | **SIMULATED** | Interactive browser UI simulator for rural/low-literacy users. Clearly labeled as a UI Prototype. |

---

## 3. Native pgvector & HNSW Query Planner Verification

### 3.1 Database Schema & Index Definition

The `catalog_products` table uses a native 384-dimensional dense vector column indexed with HNSW:

```sql
-- 1. Table Column Definition
ALTER TABLE catalog_products ADD COLUMN embedding_vec vector(384);

-- 2. Real HNSW Cosine Index
CREATE INDEX idx_catalog_products_embedding_hnsw 
ON catalog_products 
USING hnsw (embedding_vec vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
```

### 3.2 Native Query Rewrite (`backend/search_service.py`)

The search engine constructs native PostgreSQL vector queries utilizing pgvector's `<=>` (cosine distance) operator directly in `ORDER BY`:

```sql
SELECT 
    p.id,
    p.name,
    p.hindi_name,
    p.brand,
    p.category,
    p.best_price,
    p.mrp,
    ROUND(((p.mrp - p.best_price) / NULLIF(p.mrp, 0) * 100)::numeric, 0) AS discount_percent,
    p.image,
    p.requires_prescription,
    p.indicative_uses,
    p.symptoms_hindi,
    (1.0 - (p.embedding_vec <=> CAST(:query_vec AS vector))) AS cosine_similarity
FROM catalog_products p
WHERE p.embedding_vec IS NOT NULL
  AND (:has_filter = FALSE OR p.category = ANY(:categories))
ORDER BY p.embedding_vec <=> CAST(:query_vec AS vector) ASC
LIMIT :limit;
```

### 3.3 Live Query Planner Plan (`EXPLAIN ANALYZE`)

Executed under the dedicated non-superuser role `onegoli_app_user` on `onegoli_prod`:

```text
Limit  (cost=12.04..16.12 rows=5 width=1630) (actual time=0.243..0.284 rows=5.00 loops=1)
  Output: id, name, hindi_name, brand, category, best_price, mrp, ('1'::double precision - (embedding_vec <=> '[-0.02246...]'::vector)), (embedding_vec <=> '[-0.02246...]'::vector)
  Buffers: shared hit=38
  ->  Index Scan using idx_catalog_products_embedding_hnsw on public.catalog_products p  (cost=12.04..16.12 rows=5 width=1630) (actual time=0.243..0.284 rows=5.00 loops=1)
        Output: id, name, hindi_name, brand, category, best_price, mrp, ('1'::double precision - (embedding_vec <=> '[-0.02246...]'::vector)), (embedding_vec <=> '[-0.02246...]'::vector)
        Order By: (p.embedding_vec <=> '[-0.022460995,-0.01832238,-0.038420837,...]'::vector)
        Filter: (p.embedding_vec IS NOT NULL)
        Index Searches: 1
        Buffers: shared hit=38
Planning:
  Buffers: shared hit=51
Planning Time: 0.396 ms
Execution Time: 0.498 ms
```

### Plan Highlights:
- **Planner Node**: `Index Scan using idx_catalog_products_embedding_hnsw`
- **Index Searches**: `1`
- **Execution Time**: `0.498 ms`

---

## 4. Live Concurrency & Race Condition Verification

Automated asynchronous concurrency tests ([`backend/test_concurrency.py`](file:///c:/Users/abhic/OneDrive/Development/1goli%20ecommerce%20gemini/backend/test_concurrency.py)) were executed against the live PostgreSQL database:

```bash
python -m backend.test_concurrency
```

### Test 1: 10 Simultaneous Requests with Identical Idempotency Key
```text
======================================================================
TEST 1: CONCURRENT IDEMPOTENCY KEY VERIFICATION (10 SIMULTANEOUS REQUESTS)
======================================================================
-> Requests fired: 10
-> Status codes received: [200, 200, 200, 200, 200, 200, 200, 200, 200, 200]
-> Unique order IDs returned: {'1GOLI-1786252183225-04fc35'}
-> Remaining stock in database: 9 (Expected: 9, decremented by exactly 1 unit)
-> Result: [PASSED] Guaranteed zero double-charging verified under concurrent load.
```

### Test 2: 10 Concurrent Buyers Competing for 1 Unit of Stock
```text
======================================================================
TEST 2: ATOMIC INVENTORY RACE CONDITION TEST (10 CONCURRENT BUYERS FOR 1 UNIT)
======================================================================
-> Requests fired simultaneously: 10
-> Response status codes: [409, 409, 409, 409, 200, 409, 409, 409, 409, 409]
-> Successful checkouts (HTTP 200): 1 (Expected: 1)
-> Rejected concurrent conflicts (HTTP 409): 9 (Expected: 9)
-> Final inventory stock in database: 0 (Expected: 0, never negative)
-> Result: [PASSED] Atomic database-level conditional update verified. Zero overselling.
```

---

## 5. Live Hybrid Semantic Search Verification

Multilingual neural embeddings from `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` (384-dim) combined with indication token matching ([`test_search.py`](file:///c:/Users/abhic/OneDrive/Development/1goli%20ecommerce%20gemini/test_search.py)):

```text
===========================================================================
HYBRID SEMANTIC SEARCH RESULTS (Top Matches)
===========================================================================

QUERY: 'pet dard ki dawa'
Top Matches (3 returned):
  [1] Berberis Aquifolium Mother Tincture Q    | Native Cosine Sim: 0.3426 | Hybrid: 0.3148
      Matched Indication: SQL neural match (0.3426) with symptom/indication relevance
  [2] Arnica Montana Dilution 30CH             | Native Cosine Sim: 0.2725 | Hybrid: 0.2658
      Matched Indication: SQL neural match (0.2725) with symptom/indication relevance
  [3] Five Phos 6X Biochemic Salt              | Native Cosine Sim: 0.3478 | Hybrid: 0.2434
      Matched Indication: SQL neural match (0.3478)

QUERY: 'chot dard'
Top Matches (3 returned):
  [1] Arnica Montana Dilution 30CH             | Native Cosine Sim: 0.2265 | Hybrid: 0.4586
      Matched Indication: SQL neural match (0.2265) with symptom/indication relevance
  [2] Nux Vomica Dilution 200CH                | Native Cosine Sim: 0.1911 | Hybrid: 0.2838
      Matched Indication: SQL neural match (0.1911) with symptom/indication relevance
  [3] Berberis Aquifolium Mother Tincture Q    | Native Cosine Sim: 0.2513 | Hybrid: 0.1759
      Matched Indication: SQL neural match (0.2513)

QUERY: 'arnica montana'
Top Matches (3 returned):
  [1] Arnica Montana Dilution 30CH             | Native Cosine Sim: 0.3020 | Hybrid: 0.5114
      Matched Indication: SQL neural match (0.3020) with symptom/indication relevance
  [2] Berberis Aquifolium Mother Tincture Q    | Native Cosine Sim: 0.2404 | Hybrid: 0.1683
      Matched Indication: SQL neural match (0.2404)
  [3] Nux Vomica Dilution 200CH                | Native Cosine Sim: 0.1438 | Hybrid: 0.1007
      Matched Indication: SQL neural match (0.1438)
```

---

## 6. How to Run Locally

Navigate to `C:\Users\abhic\OneDrive\Development\1goli ecommerce gemini`:

```bash
# 1. Run the pgvector migration & HNSW index setup:
python migrate_vector_hnsw.py

# 2. Run the database vector search verification:
python test_search.py

# 3. Run the live concurrency and race condition test suite:
python -m backend.test_concurrency

# 4. Start the FastAPI backend server:
uvicorn backend.main:app --reload --port 8000
# OpenAPI Interactive Documentation available at: http://localhost:8000/docs

# 5. Serve the Frontend Web Application:
python -m http.server 3000
# Frontend Application available at: http://localhost:3000/index.html
```

---

## 7. Version Control & Git Repository

The repository is synced with GitHub:
- **Repository URL**: [https://github.com/abhichtrvd/1goli_gemini](https://github.com/abhichtrvd/1goli_gemini)
- **Branch**: `main`
- **Security Audit**: `.env` and database files are protected by `.gitignore` and have never been committed to git history.
