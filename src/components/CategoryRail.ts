import { ProductCategory } from '../types';

export interface CategoryItem {
  id: ProductCategory | 'all';
  label: string;
  hindiLabel: string;
  subtext: string;
  svgIcon: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    label: 'All Medicines',
    hindiLabel: 'सभी दवाइयां',
    subtext: 'Catalog Core',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
  },
  {
    id: 'dilution',
    label: 'Dilutions',
    hindiLabel: 'डायल्यूशन (30CH/200CH)',
    subtext: 'Schwabe & SBL',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>`
  },
  {
    id: 'mother_tincture',
    label: 'Mother Tinctures',
    hindiLabel: 'मदर टिंचर (Q)',
    subtext: 'Botanical Extracts',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 0-7.54 16.59L12 22l7.54-3.41A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>`
  },
  {
    id: 'patent_drops',
    label: 'Patent & R-Drops',
    hindiLabel: 'डॉ. रेकवेग ड्रॉप्स',
    subtext: 'R1 to R89 Drops',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    id: 'biochemic',
    label: 'Biochemics',
    hindiLabel: 'बायोकेमिक साल्ट्स (6X)',
    subtext: 'Tissue Salts',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>`
  },
  {
    id: 'trituration',
    label: 'Triturations',
    hindiLabel: 'ट्रिच्युरेशन टैबलेट्स',
    subtext: 'Purified Pellets',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`
  },
  {
    id: 'cosmetic',
    label: 'Herbal Care',
    hindiLabel: 'हर्बल शैम्पू व क्रीम',
    subtext: 'Skin & Hair',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  },
  {
    id: 'devices',
    label: 'Home Devices',
    hindiLabel: 'बीपी व शुगर मॉनिटर',
    subtext: 'Omron & AccuChek',
    svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`
  }
];

export function renderCategoryRail(activeCategory: string): string {
  return `
  <section class="category-rail-section">
    <div class="container">
      <div class="category-rail">
        ${CATEGORIES.map(cat => `
          <div class="category-pill ${activeCategory === cat.id ? 'active' : ''}" data-category-id="${cat.id}">
            <div class="category-icon-box">
              ${cat.svgIcon}
            </div>
            <div class="category-label">${cat.label}</div>
            <div class="category-subtext">${cat.subtext}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
}
