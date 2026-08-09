import { Product } from '../types';

export function renderReorderRail(reorderProducts: Product[]): string {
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
          <div class="reorder-card">
            <span class="reorder-cycle-badge ${badgeClass}">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
              ${badgeText}
            </span>

            <img src="${prod.image}" alt="${prod.name}" class="reorder-img" />

            <div class="reorder-info">
              <div>
                <div class="reorder-name">${prod.name}</div>
                <div class="reorder-potency">${prod.brand} &bull; ${prod.defaultPotency}</div>
                <div style="font-size:0.6875rem; color:var(--color-primary-700); margin-top:2px;">
                  ${prod.explainableReason?.headline || 'Standard 30-day course'}
                </div>
              </div>

              <div class="reorder-bottom">
                <div class="reorder-price">&#8377;${topOffer.price} <span style="font-size:0.75rem; font-weight:500; color:var(--color-text-muted); text-decoration:line-through;">&#8377;${prod.mrp}</span></div>
                <button class="btn-one-tap-reorder" data-reorder-id="${prod.id}" title="1-Tap Reorder">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                  1-Tap Reorder
                </button>
              </div>
            </div>
          </div>
          `;
        }).join('')}
      </div>
    </div>
  </section>
  `;
}
