"""
1goli Google Shopping / Merchant Center Product Feed Generator
Generates:
  - Google Merchant Center compliant RSS 2.0 XML product feed with xmlns:g="http://base.google.com/ns/1.0"
  - Real-time catalog synchronization with inventory stock status (in_stock vs out_of_stock)
  - Strict Feed Validation: Excludes incomplete or invalid products (missing image, empty title, zero price)
    with full exclusion audit telemetry to prevent Google Merchant account suspensions.
"""

import html
from typing import Dict, Any, List, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import text

from .database import CatalogProduct, Inventory


class GoogleMerchantFeedService:
    """
    Automated Google Shopping XML feed generator adhering to Google Merchant Center specifications.
    """

    BASE_URL = "https://1goli.com"
    GOOGLE_PRODUCT_CATEGORY = "Health & Beauty > Health Care > Alternative Medicine"

    def generate_merchant_xml(self, db: Session) -> Tuple[str, Dict[str, Any]]:
        """
        Generates compliant RSS 2.0 XML product feed and returns audit summary.
        """
        products = db.query(CatalogProduct).all()

        # Query all available inventory counts by product_id
        inv_counts = {}
        inv_rows = db.execute(
            text("SELECT product_id, SUM(stock) as total_stock, MIN(price) as min_price FROM inventory GROUP BY product_id")
        ).fetchall()
        for r in inv_rows:
            inv_counts[r[0]] = {"stock": r[1] or 0, "min_price": r[2]}

        xml_items = []
        excluded_products = []

        for p in products:
            # 1. Validation Rules (Google Merchant Center Strict Requirements)
            reasons = []
            if not p.name or not p.name.strip():
                reasons.append("Missing product title")
            if not p.image or not p.image.strip() or "placeholder" in p.image.lower():
                reasons.append("Missing valid high-resolution image URL")
            if not p.best_price or p.best_price <= 0:
                reasons.append("Invalid or zero price")

            if reasons:
                excluded_products.append({
                    "product_id": p.id,
                    "name": p.name or "Unnamed Product",
                    "reasons": reasons
                })
                continue

            # 2. Determine Availability and Live Price
            inv_data = inv_counts.get(p.id, {"stock": 0, "min_price": p.best_price})
            total_stock = inv_data["stock"]
            effective_price = inv_data["min_price"] if inv_data["min_price"] is not None else p.best_price
            availability = "in_stock" if total_stock > 0 else "out_of_stock"

            # 3. Clean Text Fields & Resolve Compliant Product Image (Licensed or Branded SVG Placeholder only)
            title = html.escape(f"{p.name} - {p.brand} ({p.default_potency or ''})".strip())
            desc_raw = f"{p.indicative_uses or p.name}. Hindi Symptoms: {p.symptoms_hindi or ''}. Safety Warning: {p.safety_warning or 'Use under physician guidance.'}"
            description = html.escape(desc_raw[:4900])
            link = f"{self.BASE_URL}/product/{p.id}"

            # Strict Image Policy: Licensed manufacturer asset or branded SVG placeholder. NEVER generic stock photos.
            img_raw = (p.image or "").strip()
            if img_raw.startswith("https://assets.1goli.com/licensed/") or img_raw.startswith("https://assets.1goli.com/manufacturers/"):
                resolved_image = img_raw
            elif img_raw.startswith("/assets/products/"):
                resolved_image = f"{self.BASE_URL}{img_raw}"
            else:
                # Unapproved, generic stock, or missing images fall back to the branded SVG placeholder
                resolved_image = f"{self.BASE_URL}/api/v1/catalog/images/placeholder/{p.id}"

            image_link = html.escape(resolved_image)
            brand = html.escape(p.brand or "1goli")
            category_type = html.escape(f"Homeopathy > {p.category.capitalize() if p.category else 'Remedies'}")

            item_xml = f"""    <item>
      <g:id>{html.escape(p.id)}</g:id>
      <g:title>{title}</g:title>
      <g:description>{description}</g:description>
      <g:link>{link}</g:link>
      <g:image_link>{image_link}</g:image_link>
      <g:availability>{availability}</g:availability>
      <g:price>{effective_price:.2f} INR</g:price>
      <g:brand>{brand}</g:brand>
      <g:condition>new</g:condition>
      <g:google_product_category>{html.escape(self.GOOGLE_PRODUCT_CATEGORY)}</g:google_product_category>
      <g:product_type>{category_type}</g:product_type>
      <g:identifier_exists>no</g:identifier_exists>
    </item>"""
            xml_items.append(item_xml)

        # 4. Construct Complete XML Document
        items_joined = "\n".join(xml_items)
        xml_output = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>1goli Healthcare &amp; Homeopathy Product Feed</title>
    <link>{self.BASE_URL}</link>
    <description>India's Open Multi-Seller Homeopathic &amp; Health Commerce Catalog</description>
{items_joined}
  </channel>
</rss>"""

        summary = {
            "total_catalog_products": len(products),
            "included_feed_products": len(xml_items),
            "excluded_products_count": len(excluded_products),
            "excluded_sample": excluded_products[:5]
        }

        return xml_output, summary
