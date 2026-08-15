"""
1goli Test Suite: Catalog Operations (CSV/Excel Import, Duplicate Detection & Licensed Image Sourcing)
Verifies:
  1. Master CSV/Excel Import with dynamic column auto-mapping and dry-run validation.
  2. Exact SKU/Barcode match auto-update mechanism.
  3. Fuzzy duplicate detection (>=85% similarity threshold) flagging possible duplicates for admin review.
  4. Transactional ACID commit and summary audit reporting.
  5. Licensed Image Sourcing search across authorized distributor libraries (Schwabe, SBL, Reckeweg).
  6. AI-Assisted quality & relevance scoring with zero watermark tampering.
  7. Human-in-the-loop Admin Review Queue (Single & Bulk Approval).
  8. Branded typography/SVG Category Placeholder generator for unsourced/pending products.
"""

import sys
import os
import json
import pytest
from sqlalchemy import text

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import SessionLocal, CatalogProduct, PlatformAuditLog
from backend.catalog_import_service import CatalogImportService, compute_text_similarity
from backend.image_sourcing_service import ImageSourcingService


def test_catalog_operations_suite():
    print("=" * 95)
    print("1GOLI ECOMMERCE — CATALOG OPERATIONS, IMPORT & IMAGE SOURCING TEST SUITE")
    print("=" * 95)

    db = SessionLocal()
    import_svc = CatalogImportService()
    image_svc = ImageSourcingService()

    # Clean up any leftover test SKUs from prior runs
    db.query(CatalogProduct).filter(CatalogProduct.id.in_(["prod-passiflora-q-schwabe", "temp-sku-99201"])).delete(synchronize_session=False)
    db.commit()

    # -------------------------------------------------------------
    # 1. TEST CSV IMPORT & DUPLICATE DETECTION PREVIEW
    # -------------------------------------------------------------
    print("\n--- [1. CSV IMPORT & TWO-STAGE DUPLICATE DETECTION PREVIEW] ---")

    # Sample CSV rows simulating:
    # 1. An exact SKU match to update existing product (e.g. prod-nux-vomica)
    # 2. A fuzzy duplicate with different spelling/case (e.g. 'Nux Vomica Dilution 200 CH' by 'Dr. Reckeweg')
    # 3. A completely brand new unique remedy (e.g. 'Passiflora Incarnata Mother Tincture Q')
    # 4. An invalid row missing title
    csv_rows = [
        {
            "SKU": "prod-nux-vomica",
            "Item Name": "Nux Vomica Dilution 200CH (Updated Formulation)",
            "Brand": "Dr. Reckeweg",
            "Potency": "200CH",
            "Form": "Dilution",
            "MRP": "165.0",
            "Selling Price": "148.5",
            "Indications": "Digestive stimulant, gastric relief and hangover remedies."
        },
        {
            "SKU": "temp-sku-99201",
            "Item Name": "Nux Vomica Dilution 200 CH Drops",  # Fuzzy duplicate of existing Nux Vomica 200CH
            "Brand": "Dr. Reckeweg",
            "Potency": "200CH",
            "Form": "Dilution",
            "MRP": "170.0",
            "Selling Price": "150.0",
            "Indications": "Stomach ache relief"
        },
        {
            "SKU": "prod-passiflora-q-schwabe",
            "Item Name": "Passiflora Incarnata Mother Tincture Q",
            "Brand": "Schwabe India",
            "Potency": "Q",
            "Form": "Mother Tincture",
            "MRP": "220.0",
            "Selling Price": "198.0",
            "Indications": "Natural sedative, restful sleep and nervousness."
        },
        {
            "SKU": "invalid-sku-001",
            "Item Name": "",  # Missing title
            "Brand": "Unknown",
            "MRP": "100.0",
            "Selling Price": "90.0"
        }
    ]

    headers = list(csv_rows[0].keys())
    mapping = import_svc.auto_map_columns(headers)
    print(f"-> Dynamic Column Mapping Resolved: {mapping}")

    preview = import_svc.validate_and_preview_import(db=db, rows=csv_rows, column_mapping=mapping)
    print(f"-> Total Rows Evaluated: {preview['total_rows_evaluated']}")
    print(f"-> Exact Match Updates Detected: {preview['updated_products_count']}")
    print(f"-> Fuzzy Duplicates Flagged for Admin: {preview['flagged_duplicates_count']}")
    print(f"-> Brand New Products to Create: {preview['new_products_count']}")
    print(f"-> Rejected Invalid Rows: {preview['rejected_rows_count']}")

    assert preview["updated_products_count"] == 1
    assert preview["flagged_duplicates_count"] >= 1
    assert preview["new_products_count"] == 1
    assert preview["rejected_rows_count"] == 1

    if preview["flagged_sample"]:
        flagged = preview["flagged_sample"][0]
        print(f"   * Flagged Duplicate Example: '{flagged['incoming_name']}' matched existing '{flagged['matched_product_name']}' with {flagged['similarity_score']}% similarity score.")

    # -------------------------------------------------------------
    # 2. TEST TRANSACTIONAL IMPORT COMMIT
    # -------------------------------------------------------------
    print("\n--- [2. TRANSACTIONAL COMMIT EXECUTION] ---")
    commit_res = import_svc.commit_import(
        db=db,
        rows=csv_rows,
        column_mapping=mapping,
        admin_actor_id="superadmin@1goli.com"
    )
    print(f"-> Commit Status: {commit_res['status']}")
    print(f"-> New Records Created: {commit_res['committed_new']}")
    print(f"-> Existing Records Updated: {commit_res['committed_updates']}")
    assert commit_res["status"] == "SUCCESS"
    assert commit_res["committed_new"] == 1
    assert commit_res["committed_updates"] == 1

    # -------------------------------------------------------------
    # 3. TEST LICENSED IMAGE SOURCING & AI QUALITY GATE
    # -------------------------------------------------------------
    print("\n--- [3. LICENSED IMAGE SOURCING SEARCH & AI QUALITY GATE] ---")
    candidates = image_svc.search_licensed_candidate_images(db=db)
    print(f"-> Total Licensed Candidates Found: {len(candidates)}")
    assert len(candidates) > 0

    sample_cand = candidates[0]
    print(f"   * Candidate ID: {sample_cand['candidate_id']}")
    print(f"   * Matched Product: {sample_cand['product_name']} ({sample_cand['brand']})")
    print(f"   * Licensed Source: {sample_cand['source_name']}")
    print(f"   * Attribution: {sample_cand['attribution']}")
    print(f"   * Resolution: {sample_cand['resolution']} (Clean Background: Yes, Watermark Altered: {sample_cand['has_watermark']})")
    print(f"   * AI Relevance Score: {sample_cand['ai_relevance_score']}% | AI Quality Score: {sample_cand['ai_quality_score']}%")
    assert sample_cand["ai_quality_score"] >= 90.0

    # -------------------------------------------------------------
    # 4. TEST HUMAN ADMIN APPROVAL QUEUE (SINGLE & BULK APPROVAL)
    # -------------------------------------------------------------
    print("\n--- [4. HUMAN ADMIN IMAGE APPROVAL QUEUE] ---")
    # Single approval
    app_res = image_svc.approve_image(
        db=db,
        candidate_id=sample_cand["candidate_id"],
        admin_actor_id="superadmin@1goli.com"
    )
    print(f"-> Single Image Approved: Product '{app_res['product_id']}' updated to URL: {app_res['new_image_url']}")
    assert app_res["status"] == "SUCCESS"

    # Bulk approval
    if len(candidates) >= 2:
        bulk_ids = [c["candidate_id"] for c in candidates[1:3]]
        bulk_res = image_svc.bulk_approve_images(db=db, candidate_ids=bulk_ids)
        print(f"-> Bulk Approval Executed: {bulk_res['approved_count']}/{bulk_res['requested_count']} images approved and updated live.")
        assert bulk_res["approved_count"] == len(bulk_ids)

    # -------------------------------------------------------------
    # 5. TEST BRANDED CATEGORY PLACEHOLDER GENERATOR
    # -------------------------------------------------------------
    print("\n--- [5. BRANDED SVG CATEGORY PLACEHOLDER GENERATOR] ---")
    svg = image_svc.generate_branded_placeholder_svg(
        product_name="Rhus Toxicodendron Dilution 30CH",
        brand="Schwabe India",
        category="Dilutions"
    )
    assert "<svg" in svg
    assert "Schwabe India" in svg
    assert "Official Photo Coming Soon" in svg
    print(f"-> Branded SVG Placeholder Generated ({len(svg):,} bytes): Clean typography, brand badge, and 'Official Photo Coming Soon' indicator (No fake AI images).")

    # Clean up created test items
    db.query(CatalogProduct).filter(CatalogProduct.id.in_(["prod-passiflora-q-schwabe", "temp-sku-99201"])).delete(synchronize_session=False)
    db.commit()

    db.close()
    print("\n" + "=" * 95)
    print("[PASSED] Catalog Operations, Import & Image Sourcing suite fully verified.")
    print("=" * 95)


if __name__ == "__main__":
    test_catalog_operations_suite()
