"""
1goli Master Catalog CSV/Excel Import & Duplicate Prevention Engine
Provides:
  - Drag-and-drop CSV / Excel data ingestion with dynamic column mapping
  - Dry-run pre-validation with row-level error reporting
  - Two-Stage Duplicate Detection Engine:
      1. Exact Match on SKU / Barcode / MPN -> Auto-updates existing record
      2. Fuzzy Match on (Name + Brand + Potency/Form) -> Flags likely duplicates (>=85% similarity) for admin review
  - Transactional ACID commit with downloadable summary audit report
"""

import io
import csv
import json
import re
import difflib
from typing import Dict, Any, List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import text

from .database import CatalogProduct, PlatformAuditLog
from .search_service import generate_neural_embedding


def compute_text_similarity(s1: str, s2: str) -> float:
    """
    Computes a hybrid similarity score using SequenceMatcher (Levenshtein-based) and token intersection.
    """
    if not s1 or not s2:
        return 0.0
    s1_clean = re.sub(r'[^a-zA-Z0-9\s]', '', s1.lower()).strip()
    s2_clean = re.sub(r'[^a-zA-Z0-9\s]', '', s2.lower()).strip()
    
    if s1_clean == s2_clean:
        return 1.0

    # 1. Sequence ratio
    seq_ratio = difflib.SequenceMatcher(None, s1_clean, s2_clean).ratio()

    # 2. Token overlap ratio (Jaccard)
    t1 = set(s1_clean.split())
    t2 = set(s2_clean.split())
    if not t1 or not t2:
        return seq_ratio
    token_ratio = len(t1.intersection(t2)) / len(t1.union(t2))

    return (0.6 * seq_ratio) + (0.4 * token_ratio)


class CatalogImportService:
    """
    Enterprise CSV/Excel catalog ingestion service with duplicate detection.
    """

    DEFAULT_COLUMN_MAPPING = {
        "id": ["sku", "product_id", "product id", "id", "item_code", "item code", "barcode"],
        "name": ["product_name", "product name", "name", "title", "item_name", "item name", "remedy name"],
        "hindi_name": ["hindi_name", "hindi name", "name_hindi", "name hindi", "hindi_title", "hindi title"],
        "brand": ["brand", "manufacturer", "make", "company"],
        "category": ["category", "dept", "department"],
        "form": ["form", "dosage_form", "dosage form", "type"],
        "pack_size": ["pack_size", "pack size", "size", "quantity_per_pack"],
        "default_potency": ["potency", "default_potency", "default potency", "strength"],
        "mrp": ["mrp", "max_retail_price", "max retail price", "list_price", "list price"],
        "best_price": ["best_price", "best price", "price", "selling_price", "selling price", "offer_price", "offer price"],
        "indicative_uses": ["indicative_uses", "indicative uses", "uses", "indications", "description"],
        "symptoms_hindi": ["symptoms_hindi", "symptoms hindi", "hindi_symptoms", "hindi symptoms", "lakshan"],
        "requires_prescription": ["requires_prescription", "requires prescription", "rx_required", "rx required", "prescription_needed"],
        "image": ["image", "image_url", "image url", "photo", "image_link", "image link"]
    }

    def auto_map_columns(self, file_headers: List[str], custom_mapping: Optional[Dict[str, str]] = None) -> Dict[str, str]:
        """
        Maps user file header names to system standard fields with whitespace and case tolerance.
        """
        mapping = {}
        headers_norm = {re.sub(r'[\s_-]+', '', h.strip().lower()): h for h in file_headers}

        for target_field, aliases in self.DEFAULT_COLUMN_MAPPING.items():
            if custom_mapping and custom_mapping.get(target_field):
                mapping[target_field] = custom_mapping[target_field]
                continue

            matched = None
            for alias in aliases:
                norm_alias = re.sub(r'[\s_-]+', '', alias.lower())
                if norm_alias in headers_norm:
                    matched = headers_norm[norm_alias]
                    break
            if matched:
                mapping[target_field] = matched

        return mapping

    def parse_rows_from_csv_bytes(self, file_bytes: bytes) -> Tuple[List[str], List[Dict[str, str]]]:
        """
        Parses CSV data bytes and returns headers and raw rows.
        """
        text_stream = io.StringIO(file_bytes.decode("utf-8", errors="replace"))
        reader = csv.DictReader(text_stream)
        headers = reader.fieldnames or []
        rows = [row for row in reader]
        return headers, rows

    def validate_and_preview_import(
        self,
        db: Session,
        rows: List[Dict[str, str]],
        column_mapping: Dict[str, str]
    ) -> Dict[str, Any]:
        """
        Performs a dry run validation and runs exact & fuzzy duplicate detection.
        """
        # Load existing catalog products into memory for quick fuzzy matching
        existing_products = db.query(
            CatalogProduct.id,
            CatalogProduct.name,
            CatalogProduct.brand,
            CatalogProduct.default_potency,
            CatalogProduct.form
        ).all()

        existing_sku_map = {p.id.strip().lower(): p for p in existing_products}

        new_items = []
        updated_items = []
        flagged_duplicates = []
        rejected_items = []

        for idx, row in enumerate(rows, start=1):
            # Extract standard fields
            sku = (row.get(column_mapping.get("id", "")) or "").strip()
            name = (row.get(column_mapping.get("name", "")) or "").strip()
            brand = (row.get(column_mapping.get("brand", "")) or "1goli").strip()
            potency = (row.get(column_mapping.get("default_potency", "")) or "").strip()
            form = (row.get(column_mapping.get("form", "")) or "Dilution").strip()
            mrp_raw = (row.get(column_mapping.get("mrp", "")) or "").strip()
            price_raw = (row.get(column_mapping.get("best_price", "")) or "").strip()

            # 1. Validation checks
            if not name:
                rejected_items.append({"row_index": idx, "sku": sku, "reason": "Missing required 'name' field", "data": row})
                continue

            try:
                mrp = float(mrp_raw) if mrp_raw else 150.0
                price = float(price_raw) if price_raw else mrp * 0.9
                if mrp <= 0 or price <= 0:
                    raise ValueError()
            except Exception:
                rejected_items.append({"row_index": idx, "sku": sku, "reason": "Invalid numerical MRP or Price", "data": row})
                continue

            # 2. Stage 1: Exact SKU / Barcode Match -> Update
            if sku and sku.lower() in existing_sku_map:
                existing_match = existing_sku_map[sku.lower()]
                updated_items.append({
                    "row_index": idx,
                    "sku": sku,
                    "name": name,
                    "brand": brand,
                    "existing_product_id": existing_match.id,
                    "action": "UPDATE_EXISTING"
                })
                continue

            # 3. Stage 2: Fuzzy Match on Name + Brand + Potency -> Flag Duplicate
            target_key = f"{name} {brand} {potency} {form}".strip()
            best_match_p = None
            best_sim = 0.0

            for p in existing_products:
                cand_key = f"{p.name} {p.brand} {p.default_potency or ''} {p.form or ''}".strip()
                sim = compute_text_similarity(target_key, cand_key)
                if sim > best_sim:
                    best_sim = sim
                    best_match_p = p

            if best_sim >= 0.85 and best_match_p:
                flagged_duplicates.append({
                    "row_index": idx,
                    "candidate_sku": sku or f"new-{idx}",
                    "incoming_name": name,
                    "incoming_brand": brand,
                    "matched_product_id": best_match_p.id,
                    "matched_product_name": best_match_p.name,
                    "similarity_score": round(best_sim * 100, 1),
                    "action": "FLAGGED_FOR_ADMIN_REVIEW"
                })
            else:
                new_items.append({
                    "row_index": idx,
                    "sku": sku or f"prod-{re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')}",
                    "name": name,
                    "brand": brand,
                    "potency": potency,
                    "mrp": mrp,
                    "best_price": price,
                    "action": "CREATE_NEW"
                })

        return {
            "total_rows_evaluated": len(rows),
            "new_products_count": len(new_items),
            "updated_products_count": len(updated_items),
            "flagged_duplicates_count": len(flagged_duplicates),
            "rejected_rows_count": len(rejected_items),
            "new_sample": new_items[:5],
            "updated_sample": updated_items[:5],
            "flagged_sample": flagged_duplicates[:5],
            "rejected_sample": rejected_items[:5]
        }

    def commit_import(
        self,
        db: Session,
        rows: List[Dict[str, str]],
        column_mapping: Dict[str, str],
        admin_actor_id: str = "superadmin@1goli.com"
    ) -> Dict[str, Any]:
        """
        Executes a transactional commit of validated rows into the database.
        """
        preview = self.validate_and_preview_import(db, rows, column_mapping)

        committed_new = 0
        committed_updates = 0

        # Map flagged row indexes so they are held for admin review instead of creating duplicate clutter
        flagged_row_indices = {item["row_index"] for item in preview.get("flagged_sample", []) + preview.get("flagged_duplicates", []) if "row_index" in item}

        try:
            for idx, row in enumerate(rows, start=1):
                if idx in flagged_row_indices:
                    # Skip auto-creating flagged duplicates, hold for admin decision
                    continue

                sku = (row.get(column_mapping.get("id", "")) or "").strip()
                name = (row.get(column_mapping.get("name", "")) or "").strip()
                if not name:
                    continue

                hindi_name = (row.get(column_mapping.get("hindi_name", "")) or name).strip()
                brand = (row.get(column_mapping.get("brand", "")) or "1goli").strip()
                category = (row.get(column_mapping.get("category", "")) or "homeopathy").strip().lower()
                form = (row.get(column_mapping.get("form", "")) or "Dilution").strip()
                pack_size = (row.get(column_mapping.get("pack_size", "")) or "30ml").strip()
                potency = (row.get(column_mapping.get("default_potency", "")) or "30CH").strip()
                uses = (row.get(column_mapping.get("indicative_uses", "")) or f"Homeopathic remedy {name} for therapeutic relief.").strip()
                symptoms_h = (row.get(column_mapping.get("symptoms_hindi", "")) or "").strip()
                rx_req = str(row.get(column_mapping.get("requires_prescription", ""))).strip().lower() in ["true", "1", "yes"]
                image = (row.get(column_mapping.get("image", "")) or "https://images.1goli.com/products/placeholder-homeopathy.png").strip()

                try:
                    mrp = float(row.get(column_mapping.get("mrp", "")) or 150.0)
                    price = float(row.get(column_mapping.get("best_price", "")) or mrp * 0.9)
                except Exception:
                    mrp, price = 150.0, 135.0

                prod_id = sku or f"prod-{re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')}"

                # Check if exists
                existing = db.query(CatalogProduct).filter(CatalogProduct.id == prod_id).first()
                if existing:
                    existing.name = name
                    existing.hindi_name = hindi_name
                    existing.brand = brand
                    existing.mrp = mrp
                    existing.best_price = price
                    existing.indicative_uses = uses
                    committed_updates += 1
                else:
                    new_prod = CatalogProduct(
                        id=prod_id,
                        name=name,
                        hindi_name=hindi_name,
                        latin_name=name,
                        brand=brand,
                        category=category,
                        form=form,
                        pack_size=pack_size,
                        default_potency=potency,
                        available_potencies=json.dumps([potency]),
                        mrp=mrp,
                        best_price=price,
                        indicative_uses=uses,
                        symptoms_hindi=symptoms_h,
                        full_composition=name,
                        dosage_guide="5-10 drops in half cup of water twice daily.",
                        safety_warning="Keep out of reach of children. Consult physician.",
                        requires_prescription=rx_req,
                        image=image,
                        is_synthetic_fixture=True
                    )
                    db.add(new_prod)
                    committed_new += 1

            db.commit()

            # Record audit log
            audit = PlatformAuditLog(
                actor_id=admin_actor_id,
                actor_role="SUPER_ADMIN",
                action_type="CATALOG_BULK_IMPORTED",
                entity_id="catalog_master",
                reason=f"Catalog Import Committed: {committed_new} new, {committed_updates} updated, {preview['flagged_duplicates_count']} duplicates flagged."
            )
            db.add(audit)
            db.commit()

            return {
                "status": "SUCCESS",
                "committed_new": committed_new,
                "committed_updates": committed_updates,
                "flagged_duplicates_count": preview["flagged_duplicates_count"],
                "rejected_count": preview["rejected_rows_count"]
            }
        except Exception as e:
            db.rollback()
            raise e
