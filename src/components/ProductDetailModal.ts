import { Product, SellerOffer, Potency } from '../types';
import { SELLER_SCORECARDS } from '../mockData';

export function renderProductDetailModal(
  product: Product,
  selectedPotency: Potency,
  selectedOfferId: string
): string {
  const activeOffer = product.sellerOffers.find(o => o.id === selectedOfferId) || product.sellerOffers[0];
  const scorecard = SELLER_SCORECARDS[activeOffer.sellerId];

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

        <!-- Right: Details, Multi-Seller Price Comparison Ladder, and Cart Actions -->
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

            ${product.sellerOffers.map(offer => {
              const isSelected = offer.id === activeOffer.id;
              let badgeHtml = '';
              if (offer.badgeType === 'best_price') badgeHtml = '<span class="seller-badge-pill badge-best-price">Lowest Price</span>';
              if (offer.badgeType === 'fastest_sla') badgeHtml = '<span class="seller-badge-pill badge-fastest-sla">Fastest 2-Hr Delivery</span>';
              if (offer.badgeType === 'official') badgeHtml = '<span class="seller-badge-pill badge-top-rated">Official Depot</span>';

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

          <!-- Customer-Visible Seller Transparency Scorecard -->
          ${scorecard ? `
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
                <div class="score-stat-lbl">On-Time Dispatch</div>
              </div>
              <div class="score-stat-box">
                <div class="score-stat-val">&#9733; ${scorecard.customerRating}</div>
                <div class="score-stat-lbl">${scorecard.totalReviews.toLocaleString()} Verified Reviews</div>
              </div>
            </div>
          </div>
          ` : ''}

          <!-- Action Buttons -->
          <div style="display:flex; gap:10px; margin-top:20px;">
            <button class="btn-card-add" id="btn-pdp-add-to-cart" style="flex:2; padding:14px; font-size:1rem; justify-content:center;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Add to Cart (&nbsp;&#8377;${activeOffer.price}&nbsp;)
            </button>
            <button class="btn-card-pdp" id="btn-pdp-notify-drop" style="flex:1; padding:14px; font-size:0.8125rem;">
              Notify Price Drop
            </button>
          </div>

          <!-- Structured & Human-Verified Remedy Information -->
          <div class="remedy-spec-box">
            <h4 style="font-size:0.9375rem; color:var(--color-primary-900); margin-bottom:8px;">
              Structured Clinical Specifications
            </h4>
            <div class="remedy-spec-row">
              <div class="remedy-spec-label">Composition</div>
              <div class="remedy-spec-val">${product.fullComposition}</div>
            </div>
            <div class="remedy-spec-row">
              <div class="remedy-spec-label">Indications</div>
              <div class="remedy-spec-val">${product.indicativeUses.join(', ')}</div>
            </div>
            <div class="remedy-spec-row">
              <div class="remedy-spec-label">Dosage Guide</div>
              <div class="remedy-spec-val">${product.dosageGuide}</div>
            </div>
            <div class="remedy-spec-row">
              <div class="remedy-spec-label">AI Safety Notice</div>
              <div class="remedy-spec-val" style="color:var(--color-alert-amber);">${product.safetyWarning}</div>
            </div>
          </div>

          <!-- Frequently Paired Remedies with Plain-Language Explanations -->
          ${product.frequentlyPaired && product.frequentlyPaired.length > 0 ? `
          <div style="margin-top:20px; background-color:var(--color-surface-alt); border-radius:var(--radius-md); padding:12px;">
            <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900); margin-bottom:6px;">
              Frequently Paired by Homeopathic Doctors
            </div>
            ${product.frequentlyPaired.map(p => `
              <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8125rem; margin-top:6px;">
                <div>
                  <strong>${p.name}</strong> &mdash; <span style="color:var(--color-text-secondary);">${p.reason}</span>
                </div>
                <button class="btn-card-add" data-action="quick-add" data-product-id="${p.id}" style="padding:4px 10px; font-size:0.75rem;">
                  + Add &#8377;${p.price}
                </button>
              </div>
            `).join('')}
          </div>
          ` : ''}
        </div>
      </div>
    </div>
  </div>
  `;
}
