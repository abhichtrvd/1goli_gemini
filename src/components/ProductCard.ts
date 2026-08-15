import { Product, Potency } from '../types';

export function renderProductCard(
  product: Product, 
  selectedPotencyMap: Record<string, Potency>,
  isMultiSeller: boolean = false
): string {
  const activePotency = selectedPotencyMap[product.id] || product.defaultPotency;
  const bestOffer = product.sellerOffers[0] || {
    id: 'offer-direct',
    sellerId: 'seller-bareilly-dn',
    sellerName: '1goli Central Bareilly Depot',
    sellerCity: 'Bareilly',
    price: product.bestPrice,
    discountPercent: 12,
    deliverySla: '2-Day Express Delivery',
    batchExpiry: '08/2028',
    badgeType: 'official'
  };
  const fastestOffer = product.sellerOffers.find(o => o.badgeType === 'fastest_sla') || bestOffer;

  const explainableTag = product.explainableReason ? `
    <div class="explainable-ai-tag" title="${product.explainableReason.explanation}">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/>
      </svg>
      <span><strong>AI Context:</strong> ${product.explainableReason.headline}</span>
    </div>
  ` : '';

  const rxBadge = product.requiresPrescription ? `
    <span class="badge-rx-gate">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
      Rx Needed
    </span>
  ` : `
    <span style="font-size:0.6875rem; color:var(--color-primary-700); font-weight:700;">
      100% Genuine Seal
    </span>
  `;

  const sellersBadge = isMultiSeller ? `
    <span class="badge-sellers-count">
      ${product.totalSellers} Sellers from &#8377;${product.bestPrice}
    </span>
  ` : `
    <span class="badge-single-seller" style="background:#0F172A; color:#38BDF8; font-size:10px; font-weight:700; padding:2px 8px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      1goli Direct Official Store
    </span>
  `;

  const compareOrViewBtn = isMultiSeller ? `
    <button class="btn-card-pdp" data-action="open-pdp" data-product-id="${product.id}">
      Compare ${product.totalSellers} Sellers
    </button>
  ` : `
    <button class="btn-card-pdp" data-action="open-pdp" data-product-id="${product.id}" style="background:#0F172A; color:#F8FAFC;">
      View Details
    </button>
  `;

  return `
  <div class="product-card" data-product-id="${product.id}">
    <div class="card-top-badges">
      ${rxBadge}
      ${sellersBadge}
    </div>

    <div class="product-img-wrapper" data-action="open-pdp" data-product-id="${product.id}">
      <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
    </div>

    <div class="product-brand">${product.brand}</div>
    <h3 class="product-title" data-action="open-pdp" data-product-id="${product.id}">
      ${product.name}
    </h3>

    <div class="product-indications">
      ${product.indicativeUses.slice(0, 2).join(' &bull; ')}
    </div>

    ${explainableTag}

    <!-- Potency Selector Pills -->
    <div class="potency-selector">
      ${product.availablePotencies.map(p => `
        <button 
          class="potency-pill ${activePotency === p ? 'active' : ''}" 
          data-action="select-potency" 
          data-product-id="${product.id}" 
          data-potency="${p}">
          ${p}
        </button>
      `).join('')}
    </div>

    <!-- Price & Fulfillment Preview -->
    <div class="card-price-ladder">
      <div class="price-row">
        <span class="current-price">&#8377;${bestOffer.price}</span>
        <span class="original-mrp">&#8377;${product.mrp}</span>
        <span class="discount-badge">${bestOffer.discountPercent}% OFF</span>
      </div>

      <div class="seller-sla-preview">
        <span class="sla-fastest">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
          ${isMultiSeller ? fastestOffer.deliverySla : 'Bareilly Hub &bull; 2-Day Express'}
        </span>
        <span style="font-size:0.6875rem; color:var(--color-text-muted);">
          ${isMultiSeller ? `${bestOffer.sellerName.split(' ')[0]} Store` : 'Direct Dispensing'}
        </span>
      </div>

      <div class="card-action-row">
        ${compareOrViewBtn}
        <button class="btn-card-add" data-action="quick-add" data-product-id="${product.id}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Add
        </button>
      </div>
    </div>
  </div>
  `;
}
