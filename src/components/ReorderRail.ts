import { Product } from '../types';

export function renderReorderRail(reorderProducts: Product[], liveReorderItems?: any[]): string {
  // Use live PostgreSQL order history items if available, otherwise fallback to products
  if (liveReorderItems && liveReorderItems.length > 0) {
    return `
    <section class="reorder-rail-section">
      <div class="container">
        <div class="section-header">
          <div class="section-title-wrap">
            <h2 class="section-title">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                <path d="M21 3v5h-5"/>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                <path d="M8 16H3v5"/>
              </svg>
              Personalized 30-Day Course Refill & Reorder
            </h2>
            <p class="section-subtitle">
              Calculated live from your PostgreSQL order history &mdash; never run out of regular dilutions
            </p>
          </div>
          <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-600); cursor:pointer;" id="btn-view-all-refills">
            Health Profile Reminders &rarr;
          </div>
        </div>

        <div class="reorder-grid">
          ${liveReorderItems.map(item => {
            const isUrgent = item.is_refill_due;
            const badgeClass = isUrgent ? 'cycle-due-urgent' : 'cycle-due-soon';
            const badgeText = `Refill Due (Ordered: ${item.last_ordered_date})`;

            return `
            <div class="reorder-card" style="background:#FFFFFF; border:1px solid #E2E8E5; border-radius:12px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 2px 8px rgba(12,45,39,0.04);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="font-size:11px; font-weight:700; color:#1A6B54; display:flex; align-items:center; gap:4px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83"/></svg>
                  30-Day Cycle
                </span>
                <span class="reorder-cycle-badge ${badgeClass}" style="font-size:10px; font-weight:700; background:${isUrgent ? '#FEE2E2' : '#E8F7F0'}; color:${isUrgent ? '#991B1B' : '#0F8A5F'}; padding:3px 8px; border-radius:20px;">
                  ${badgeText}
                </span>
              </div>

              <div style="display:flex; gap:14px; align-items:center;">
                <img src="${item.image}" alt="${item.name}" style="width:64px; height:64px; object-fit:cover; border-radius:8px; border:1px solid #E2E8E5; flex-shrink:0;" />
                <div style="flex:1;">
                  <div style="font-weight:700; font-size:14px; color:#0C2D27; line-height:1.3;">${item.name}</div>
                  <div style="font-size:12px; color:#64748B; margin-top:2px;">${item.brand} &bull; ${item.recommended_potency}</div>
                  <div style="font-size:11px; color:#1A6B54; margin-top:4px; font-weight:600;">
                    ${item.days_since_last_order} days consumed
                  </div>
                </div>
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px solid #F1F5F9;">
                <div>
                  <div style="font-size:16px; font-weight:800; color:#0C2D27;">₹${item.recommended_price} <span style="font-size:12px; font-weight:500; color:#94A3B8; text-decoration:line-through;">₹${item.mrp}</span></div>
                  <div style="font-size:10px; color:#64748B;">Seller: ${item.recommended_seller_id}</div>
                </div>
                <button class="btn-one-tap-reorder" data-reorder-id="${item.product_id}" data-seller-id="${item.recommended_seller_id}" data-price="${item.recommended_price}" style="background:#1A6B54; color:#FFFFFF; border:none; padding:8px 14px; font-size:12px; font-weight:700; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:6px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                  1-Tap Refill
                </button>
              </div>
            </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
    `;
  }

  if (reorderProducts.length === 0) return '';

  return `
  <section class="reorder-rail-section">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <h2 class="section-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
              <path d="M21 3v5h-5"/>
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
              <path d="M8 16H3v5"/>
            </svg>
            Personalized Reorder & 30-Day Refill Due
          </h2>
          <p class="section-subtitle">
            Based on your course consumption cycle &mdash; never run out of regular dilutions
          </p>
        </div>
        <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-600); cursor:pointer;" id="btn-view-all-refills">
          Manage Health Reminders &rarr;
        </div>
      </div>

      <div class="reorder-grid">
        ${reorderProducts.map(prod => {
          const topOffer = prod.sellerOffers[0];
          const isUrgent = prod.reorderUrgency === 'urgent';
          const badgeClass = isUrgent ? 'cycle-due-urgent' : 'cycle-due-soon';
          const badgeText = isUrgent 
            ? `Refill due in ${30 - (prod.daysSinceLastPurchase || 27)} days` 
            : 'Course active (60%)';

          return `
          <div class="reorder-card" style="background:#FFFFFF; border:1px solid #E2E8E5; border-radius:12px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 2px 8px rgba(12,45,39,0.04);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:11px; font-weight:700; color:#1A6B54; display:flex; align-items:center; gap:4px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83"/></svg>
                30-Day Cycle
              </span>
              <span class="reorder-cycle-badge ${badgeClass}" style="font-size:10px; font-weight:700; background:${isUrgent ? '#FEE2E2' : '#E8F7F0'}; color:${isUrgent ? '#991B1B' : '#0F8A5F'}; padding:3px 8px; border-radius:20px;">
                ${badgeText}
              </span>
            </div>

            <div style="display:flex; gap:14px; align-items:center;">
              <img src="${prod.image}" alt="${prod.name}" style="width:64px; height:64px; object-fit:cover; border-radius:8px; border:1px solid #E2E8E5; flex-shrink:0;" />
              <div style="flex:1;">
                <div style="font-weight:700; font-size:14px; color:#0C2D27; line-height:1.3;">${prod.name}</div>
                <div style="font-size:12px; color:#64748B; margin-top:2px;">${prod.brand} &bull; ${prod.defaultPotency}</div>
                <div style="font-size:11px; color:#1A6B54; margin-top:4px; font-weight:600;">
                  ${prod.explainableReason?.headline || 'Standard 30-day course'}
                </div>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px solid #F1F5F9;">
              <div>
                <div style="font-size:16px; font-weight:800; color:#0C2D27;">₹${topOffer.price} <span style="font-size:12px; font-weight:500; color:#94A3B8; text-decoration:line-through;">₹${prod.mrp}</span></div>
                <div style="font-size:10px; color:#64748B;">Seller: ${topOffer.sellerName || topOffer.sellerId}</div>
              </div>
              <button class="btn-one-tap-reorder" data-reorder-id="${prod.id}" style="background:#1A6B54; color:#FFFFFF; border:none; padding:8px 14px; font-size:12px; font-weight:700; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                1-Tap Refill
              </button>
            </div>
          </div>
          `;
        }).join('')}
      </div>
    </div>
  </section>
  `;
}
