import { Product, SellerOffer, Potency } from '../types';
import { SELLER_SCORECARDS } from '../mockData';

export function renderProductDetailModal(
  product: Product,
  selectedPotency: Potency,
  selectedOfferId: string,
  isMultiSeller: boolean = false
): string {
  const activeOffer = product.sellerOffers.find(o => o.id === selectedOfferId) || product.sellerOffers[0];
  const scorecard = SELLER_SCORECARDS[activeOffer.sellerId];

  const multiSellerLadderHtml = `
    <!-- Multi-Seller Price Comparison Ladder (Core 1goli Differentiator) -->
    <div class="seller-ladder-box">
      <div class="ladder-header">
        <div class="ladder-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          Multi-Seller Price & SLA Comparison Ladder (${product.sellerOffers.length} Licensed Stores)
        </div>
        <span style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">
          Live Verified Pricing
        </span>
      </div>

      ${product.sellerOffers.map((offer, idx) => {
        const isSelected = offer.id === activeOffer.id;
        let badgeHtml = '';
        if (idx === 0) {
          badgeHtml = '<span class="seller-badge-pill" style="background:#1A6B54; color:#FFFFFF; font-weight:700; padding:2px 8px; border-radius:4px; font-size:10px;">★ Featured Offer (Buy Box)</span>';
        } else if (offer.badgeType === 'best_price') {
          badgeHtml = '<span class="seller-badge-pill badge-best-price">Lowest Price</span>';
        } else if (offer.badgeType === 'fastest_sla') {
          badgeHtml = '<span class="seller-badge-pill badge-fastest-sla">Fastest 2-Hr Delivery</span>';
        } else if (offer.badgeType === 'official') {
          badgeHtml = '<span class="seller-badge-pill badge-top-rated">Official Depot</span>';
        }

        return `
        <div class="seller-offer-row ${isSelected ? 'selected' : ''}" data-action="select-seller-offer" data-offer-id="${offer.id}">
          <div class="seller-meta">
            <div class="seller-name-row">
              <input type="radio" name="pdp_seller" ${isSelected ? 'checked' : ''} />
              <span>${offer.sellerName}</span>
              ${badgeHtml}
            </div>
            <div class="seller-score-summary">
              ${offer.sellerCity} &bull; SLA: <strong>${offer.deliverySla}</strong> &bull; Batch Exp: ${offer.batchExpiry}
            </div>
          </div>

          <div class="seller-price-col">
            <div class="seller-offer-price">&#8377;${offer.price}</div>
            <div class="seller-offer-sla">${offer.discountPercent}% OFF</div>
          </div>
        </div>
        `;
      }).join('')}
    </div>
  `;

  const singleSellerDirectBoxHtml = `
    <!-- Single-Seller Certified Direct Fulfillment Box -->
    <div class="single-seller-fulfillment-box" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:var(--radius-md); padding:16px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
        <div>
          <span style="background:#0F172A; color:#38BDF8; font-size:10px; font-weight:700; padding:2px 8px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            1GOLI DIRECT VERIFIED DISPENSING
          </span>
          <h3 style="font-size:1.05rem; font-weight:700; color:var(--color-primary-900); margin:8px 0 2px;">
            ${activeOffer.sellerName}
          </h3>
          <div style="font-size:0.75rem; color:var(--color-text-secondary);">
            Central Licensed Depot (${activeOffer.sellerCity}) &bull; Batch Exp: <strong>${activeOffer.batchExpiry}</strong>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.375rem; font-weight:800; color:var(--color-primary-900);">&#8377;${activeOffer.price}</div>
          <div style="font-size:0.75rem; color:var(--color-success-emerald); font-weight:700;">${activeOffer.discountPercent}% OFF</div>
          <div style="font-size:0.6875rem; color:var(--color-text-muted); text-decoration:line-through;">MRP &#8377;${product.mrp}</div>
        </div>
      </div>
      <div style="font-size:0.6875rem; color:#0369A1; background:#E0F2FE; padding:6px 10px; border-radius:4px; display:flex; align-items:center; gap:6px; margin-top:10px;">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
        <span>Single-Seller Mode Active: Standard central warehouse fulfillment with sealed batch assurance.</span>
      </div>
    </div>
  `;

  return `
  <div class="modal-overlay active" id="pdp-modal-overlay">
    <div class="modal-container">
      <button class="btn-modal-close" id="btn-close-pdp">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div class="pdp-grid">
        <!-- Left: Image Gallery & Authenticity Strip -->
        <div class="pdp-gallery">
          <div class="pdp-main-img-box">
            <img src="${product.image}" alt="${product.name}" class="pdp-main-img" />
          </div>

          <div style="background-color:var(--color-primary-50); border:1px solid var(--color-primary-100); border-radius:var(--radius-md); padding:12px;">
            <div style="display:flex; align-items:center; gap:6px; font-weight:700; color:var(--color-primary-900); font-size:0.8125rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-primary-600)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              100% Genuine Manufacturer Batch Guarantee
            </div>
            <div style="font-size:0.6875rem; color:var(--color-text-secondary); margin-top:3px;">
              Direct procurement from ${product.brand}. Cold-chain temperature checked and sealed in radiation-shield tamper pouch.
            </div>
          </div>
        </div>

        <!-- Right: Details, Price Comparison Ladder or Single Seller Box, and Cart Actions -->
        <div>
          <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); text-transform:uppercase;">
            ${product.brand} &bull; ${product.form}
          </div>
          <h1 style="font-size:1.5rem; margin:4px 0 8px; color:var(--color-primary-900);">
            ${product.name}
          </h1>
          <div style="font-size:0.875rem; color:var(--color-primary-700); font-weight:600; margin-bottom:12px;">
            ${product.hindiName}
          </div>

          <!-- Potency Selector -->
          <div style="margin-bottom:16px;">
            <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900); margin-bottom:6px;">
              Select Potency:
            </div>
            <div class="potency-selector">
              ${product.availablePotencies.map(p => `
                <button 
                  class="potency-pill ${selectedPotency === p ? 'active' : ''}" 
                  data-action="pdp-change-potency" 
                  data-potency="${p}">
                  ${p}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Fulfillment View: Multi-Seller Ladder vs Single-Seller Box -->
          ${isMultiSeller ? multiSellerLadderHtml : singleSellerDirectBoxHtml}

          <!-- Customer-Visible Seller Transparency Scorecard -->
          ${scorecard && isMultiSeller ? `
          <div class="seller-scorecard-modal">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900);">
                Seller Transparency Scorecard: ${scorecard.sellerName.split(' ')[0]}
              </div>
              <span style="font-size:0.6875rem; color:var(--color-text-muted);">DL: ${scorecard.licenseNo}</span>
            </div>
            <div class="score-grid">
              <div class="score-stat-box">
                <div class="score-stat-val">${scorecard.authenticityScore}%</div>
                <div class="score-stat-lbl">Authenticity Record</div>
              </div>
              <div class="score-stat-box">
                <div class="score-stat-val">${scorecard.onTimeDeliverySla}%</div>
                <div class="score-stat-lbl">On-Time SLA</div>
              </div>
              <div class="score-stat-box">
                <div class="score-stat-val">${scorecard.coldChainComplianceScore}%</div>
                <div class="score-stat-lbl">Cold-Chain Audited</div>
              </div>
            </div>
          </div>
          ` : ''}

          <!-- Add to Cart & Trust Callout -->
          <div style="margin-top:20px; display:flex; gap:12px;">
            <button class="btn-card-add" id="pdp-btn-add-cart" style="flex:1; padding:12px 20px; font-size:1rem; border-radius:var(--radius-md);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Add to Cart &bull; &#8377;${activeOffer.price}
            </button>
            <button class="btn-search-voice" id="pdp-btn-express-buy" title="1-Click Express Checkout" style="padding:12px 18px; border-radius:var(--radius-md); background:var(--color-secondary-600); color:#000; font-weight:700;">
              Instant Buy
            </button>
          </div>

          <div style="margin-top:14px; display:flex; align-items:center; gap:8px; font-size:0.75rem; color:var(--color-text-muted);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            256-Bit SSL Encrypted &bull; Direct Manufacturer Sealed &bull; 7-Day Easy Replacement
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
}
