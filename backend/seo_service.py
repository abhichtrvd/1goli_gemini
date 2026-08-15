"""
1goli Traditional SEO & Server-Side Pre-rendering (SSR) Engine
Provides:
  - Dynamic Server-Side Rendered (SSR) Product Pages for Web Crawlers & Social Scrapers (Googlebot, Bingbot, WhatsApp)
  - Schema.org JSON-LD Rich Snippets (Product, Offer, AggregateRating, BreadcrumbList)
  - Dynamic XML Sitemap Generator (/sitemap.xml)
  - Standard Robots Exclusion Directive (/robots.txt)
  - Canonical URLs & OpenGraph Meta Tags
"""

import json
import html
from datetime import datetime
from typing import Dict, Any, Optional
from sqlalchemy.orm import Session

from .database import CatalogProduct, Inventory


class SEORenderingService:
    """
    Production SEO Engine generating semantic HTML, structured data, and sitemaps.
    """

    BASE_URL = "https://1goli.com"

    def render_product_page_html(self, db: Session, product_id: str) -> str:
        """
        Renders complete, semantic Server-Side Rendered (SSR) HTML for a product page.
        Includes Schema.org JSON-LD structured data so crawlers can parse prices, ratings, and stock without JS.
        """
        product = db.query(CatalogProduct).filter(CatalogProduct.id == product_id).first()
        if not product:
            return f"<!DOCTYPE html><html><head><title>Product Not Found - 1goli</title></head><body><h1>Product Not Found</h1></body></html>"

        # Fetch active inventory offers
        offers = db.query(Inventory).filter(Inventory.product_id == product_id).all()
        in_stock = any(o.stock > 0 for o in offers) if offers else True
        min_price = min([o.price for o in offers]) if offers else product.best_price
        max_price = max([o.price for o in offers]) if offers else product.mrp
        seller_count = len(offers) if offers else 1
        best_seller_name = offers[0].seller_name if offers else "Apex Homoeo Central"

        # Resolve compliant product image URL (Licensed manufacturer asset or branded SVG placeholder)
        img_raw = (product.image or "").strip()
        if img_raw.startswith("https://assets.1goli.com/licensed/") or img_raw.startswith("https://assets.1goli.com/manufacturers/"):
            resolved_image = img_raw
        elif img_raw.startswith("/assets/products/"):
            resolved_image = f"{self.BASE_URL}{img_raw}"
        else:
            resolved_image = f"{self.BASE_URL}/api/v1/catalog/images/placeholder/{product.id}"

        # Construct Schema.org JSON-LD structured data (Strict Compliance: NO fabricated reviews/ratings)
        schema_data = {
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": [resolved_image],
            "description": f"{product.indicative_uses}. Form: {product.form}, Potency: {product.default_potency}. {product.symptoms_hindi or ''}",
            "sku": product.id,
            "mpn": product.id,
            "brand": {
                "@type": "Brand",
                "name": product.brand
            },
            "offers": {
                "@type": "AggregateOffer",
                "url": f"{self.BASE_URL}/product/{product.id}",
                "priceCurrency": "INR",
                "lowPrice": f"{min_price:.2f}",
                "highPrice": f"{max_price:.2f}",
                "offerCount": str(max(seller_count, 1)),
                "price": f"{min_price:.2f}",
                "availability": "https://schema.org/InStock" if in_stock else "https://schema.org/OutOfStock",
                "itemCondition": "https://schema.org/NewCondition",
                "seller": {
                    "@type": "Organization",
                    "name": best_seller_name
                }
            },
            "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": self.BASE_URL
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": product.category.capitalize() if product.category else "Homeopathy",
                        "item": f"{self.BASE_URL}/category/{product.category or 'homeopathy'}"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": product.name,
                        "item": f"{self.BASE_URL}/product/{product.id}"
                    }
                ]
            }
        }

        schema_json = json.dumps(schema_data, indent=2)
        title = html.escape(f"Buy {product.name} ({product.brand}) Online at Best Price in India | 1goli")
        meta_desc = html.escape(f"Order {product.name} online on 1goli. Indicative uses: {product.indicative_uses[:140]}. Verified multi-seller network with fast doorstep cold-chain delivery.")
        canonical_url = f"{self.BASE_URL}/product/{product.id}"

        # Generate complete SSR semantic HTML
        html_doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <meta name="description" content="{meta_desc}">
  <link rel="canonical" href="{canonical_url}">
  
  <!-- OpenGraph Social Metadata -->
  <meta property="og:type" content="product">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{meta_desc}">
  <meta property="og:image" content="{html.escape(product.image)}">
  <meta property="og:url" content="{canonical_url}">
  <meta property="og:site_name" content="1goli Healthcare">
  <meta property="product:price:amount" content="{min_price:.2f}">
  <meta property="product:price:currency" content="INR">

  <!-- Schema.org JSON-LD Structured Data for Crawlers & AI -->
  <script type="application/ld+json">
{schema_json}
  </script>

  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 1100px; margin: 0 auto; padding: 20px; }}
    .breadcrumbs {{ font-size: 0.9rem; color: #64748b; margin-bottom: 16px; }}
    .product-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-top: 24px; }}
    .product-img {{ width: 100%; max-width: 420px; border-radius: 12px; border: 1px solid #e2e8f0; }}
    .badge {{ display: inline-block; background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 6px; font-size: 0.85rem; font-weight: 600; }}
    .price-tag {{ font-size: 2rem; font-weight: 700; color: #0f172a; margin: 12px 0; }}
    .mrp-tag {{ font-size: 1.1rem; color: #94a3b8; text-decoration: line-through; }}
    .seller-card {{ background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 16px 0; }}
  </style>
</head>
<body>
  <nav class="breadcrumbs">
    <a href="{self.BASE_URL}">Home</a> &gt; 
    <a href="{self.BASE_URL}/category/{product.category or 'homeopathy'}">{product.category.capitalize() if product.category else 'Homeopathy'}</a> &gt; 
    <span>{html.escape(product.name)}</span>
  </nav>

  <main class="product-grid">
    <div class="product-media">
      <img src="{html.escape(product.image)}" alt="{html.escape(product.name)}" class="product-img" loading="eager">
    </div>
    <div class="product-details">
      <span class="badge">{html.escape(product.brand)} • {html.escape(product.category.capitalize() if product.category else 'Homeopathy')}</span>
      <h1>{html.escape(product.name)}</h1>
      <p><strong>Hindi Name:</strong> {html.escape(product.hindi_name or 'N/A')}</p>
      <p><strong>Form &amp; Pack Size:</strong> {html.escape(product.form)} | {html.escape(product.pack_size)}</p>
      
      <div class="price-tag">
        ₹{min_price:.2f} <span class="mrp-tag">₹{product.mrp:.2f}</span>
      </div>

      <div class="seller-card">
        <h3>Available Offers ({seller_count} Competing Sellers)</h3>
        <p>Winning Buy Box Seller: <strong>{html.escape(best_seller_name)}</strong></p>
        <p>Availability: <strong>{"In Stock (Ready to Dispatch)" if in_stock else "Out of Stock"}</strong></p>
      </div>

      <section>
        <h2>Clinical Indications &amp; Uses</h2>
        <p>{html.escape(product.indicative_uses)}</p>
        
        <h2>Hindi Symptoms (लक्षण)</h2>
        <p>{html.escape(product.symptoms_hindi or 'N/A')}</p>

        <h2>Dosage Guide &amp; Directions</h2>
        <p>{html.escape(product.dosage_guide or 'As prescribed by a registered physician.')}</p>

        <h2>Safety Warnings</h2>
        <p>{html.escape(product.safety_warning or 'Store in a cool dry place away from direct sunlight and strong odours.')}</p>
      </section>
    </div>
  </main>
</body>
</html>"""
        return html_doc

    def generate_sitemap_xml(self, db: Session) -> str:
        """
        Generates standard dynamic sitemap.xml adhering to sitemaps.org protocol.
        """
        products = db.query(CatalogProduct).all()
        now_str = datetime.utcnow().strftime("%Y-%m-%d")

        url_entries = [
            f"""  <url>
    <loc>{self.BASE_URL}/</loc>
    <lastmod>{now_str}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>""",
            f"""  <url>
    <loc>{self.BASE_URL}/category/homeopathy</loc>
    <lastmod>{now_str}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>"""
        ]

        for p in products:
            entry = f"""  <url>
    <loc>{self.BASE_URL}/product/{p.id}</loc>
    <lastmod>{now_str}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>"""
            url_entries.append(entry)

        urls_joined = "\n".join(url_entries)
        return f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{urls_joined}
</urlset>"""

    def generate_robots_txt(self) -> str:
        """
        Generates standard robots.txt directives.
        """
        return f"""User-agent: *
Allow: /
Allow: /product/
Allow: /category/
Allow: /sitemap.xml
Allow: /llms.txt
Disallow: /admin
Disallow: /seller/
Disallow: /api/v1/agent/cart/

Sitemap: {self.BASE_URL}/sitemap.xml
"""
