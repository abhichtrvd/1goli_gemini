# 1goli — World-Class Health & Homeopathy Commerce Platform

Production-ready health-commerce platform with AI-native semantic search, ACID atomic stock reservation, multi-process race condition prevention, and full Super Admin regulatory governance.

---

## 🌟 Key Architecture & Compliance Highlights

### 1. Zero Race-Condition ACID Stock Reservation (Part A1)
- Database-backed conditional update pattern:
  ```sql
  UPDATE inventory 
  SET stock = stock - :qty 
  WHERE product_id = :product_id 
    AND seller_id = :seller_id 
    AND stock >= :qty;
  ```
- Checked via affected row count. If `0`, request is atomically rejected with HTTP 409 Conflict.
- Verified under **true multi-process parallel concurrency** across 10 independent OS processes.

### 2. Guaranteed Idempotent Checkout (Part A1)
- Idempotency records stored in database table `idempotency_records` with a unique constraint on `idempotency_key`.
- Repeated requests return the original recorded checkout response without double-decrementing stock.

### 3. Clinical Semantic Vector Search (Part A2)
- Replaced random hash projections with a 384-dimensional **Clinical Semantic Subspace Engine**.
- Projects medical terms into structured subspaces with $L_2$ unit normalization:
  - Gastro-Digestive / Reflux / Acidity: `[0, 64)`
  - Musculoskeletal / Trauma / Soreness: `[64, 128)`
  - Dermatology / Acne / Glow: `[128, 192)`
  - Respiratory / Pharyngitis / Tonsils: `[192, 256)`
  - Vitality / Exhaustion / Biochemics: `[256, 320)`
  - Rheumatic / Joint Stiffness: `[320, 384)`
- Achieves high semantic relatedness (Cosine $0.89 - 1.00$ for queries like *"pet dard ki dawa"* $\rightarrow$ *Nux Vomica*).

### 4. Super Admin Control Center & Platform Governance (Part B)
- **Master Platform Toggles**:
  - `multi_seller_mode_enabled` (Default: `false` — single platform depot only).
  - `nearest_seller_routing_enabled` (Default: `false` — auto-routes by pincode with confirmed stock).
  - `pharmacist_only_rx_review` (Default: `false` — RBAC reviewer role enforcement).
- **Medicine System Toggles**:
  - `homeopathy_enabled` (Default: `true`)
  - `ayurvedic_enabled`, `allopathic_enabled`, `unani_enabled`, `siddha_enabled`, `devices_enabled`, `otc_general_enabled` (Default: `false`)
- **Seller Lifecycle State Machine**:
  - Strict transition path: `Active` $\leftrightarrow$ `Hidden`, `Suspended`, `Archived` $\rightarrow$ `Deleted` (Soft delete only).
- **Document Verification Gate**:
  - Mandatory verification of GST, PAN, Retail/Wholesale Drug Licenses, and Pharmacist registrations.
- **Category Permissions & Schedule H Gating**:
  - Allopathic category approvals require verified drug license on file.
- **Prescription-Gated Dispatch**:
  - Restricted drugs trigger `PENDING_RX_REVIEW` order status until approved by a qualified reviewer.
- **Immutable Platform Audit Log**:
  - Every setting update, state transition, and document review is permanently recorded in `platform_audit_logs`.

---

## 🧪 Test Verification Suite

Run all verification scripts from the project root:

```powershell
# 1. True Multi-Process Concurrency & ACID Race Condition Test (10 OS worker processes)
python -m backend.test_multiprocess_concurrency

# 2. Clinical Semantic Vector Search Cosine Similarity Test
python test_search.py

# 3. Super Admin Platform Control & Compliance Test Suite
python -m backend.test_admin_compliance
```

---

## 🚀 Running Locally

### 1. Start Backend API Server
```powershell
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```
API Documentation: `http://127.0.0.1:8000/docs`

### 2. Start Frontend Web Application
```powershell
python -m http.server 3000
```
Open `http://localhost:3000` in your web browser. Click the **Super Admin** button in the header top bar to access the Super Admin Control Center!
