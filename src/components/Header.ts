export function renderHeader(
  cartCount: number,
  currentLang: string,
  currentPincode: string
): string {
  const langLabels: Record<string, string> = {
    en: 'English',
    hi: 'हिन्दी (Hindi)',
    hinglish: 'Hinglish',
    bn: 'বাংলা (Bengali)',
    ta: 'தமிழ் (Tamil)',
    mr: 'मराठी (Marathi)'
  };

  return `
  <header class="header-wrapper">
    <!-- Trust & Delivery Top Bar -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <div class="top-bar-left">
          <div class="pincode-picker" id="btn-pincode-picker" title="Change delivery pincode">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Deliver to <strong>${currentPincode} (Delhi NCR)</strong> &bull; <span style="color:#6EE7B7">Hyperlocal in 2 hrs</span></span>
          </div>
        </div>

        <div class="top-bar-right">
          <span style="font-size:0.75rem; color:#A7F3D0; display:flex; align-items:center; gap:4px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22L12 2zm0 3.5l7.5 13H4.5L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>
            100% Genuine Pharmacy Certified
          </span>

          <select class="lang-selector" id="select-language" title="Select preferred language">
            <option value="en" ${currentLang === 'en' ? 'selected' : ''}>English</option>
            <option value="hi" ${currentLang === 'hi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
            <option value="hinglish" ${currentLang === 'hinglish' ? 'selected' : ''}>Hinglish</option>
            <option value="bn" ${currentLang === 'bn' ? 'selected' : ''}>বাংলা (Bengali)</option>
            <option value="ta" ${currentLang === 'ta' ? 'selected' : ''}>தமிழ் (Tamil)</option>
            <option value="mr" ${currentLang === 'mr' ? 'selected' : ''}>मराठी (Marathi)</option>
          </select>

          <button class="header-action-btn" id="btn-open-wa" style="color:#A7F3D0; padding:2px 8px; font-size:0.75rem;">
            WhatsApp Order
          </button>
          <button class="header-action-btn" id="btn-open-agent-api" style="color:#93C5FD; padding:2px 8px; font-size:0.75rem;">
            Agentic API
          </button>
          <button class="header-action-btn" id="btn-open-seller-central" style="background:#16463C; color:#A7F3D0; border:1px solid #2C7A65; padding:2px 10px; font-size:0.75rem; border-radius:4px; font-weight:700; display:flex; align-items:center; gap:4px;">
            <span>📦</span> Seller Central
          </button>
          <button class="header-action-btn" id="btn-open-super-admin" style="background:#1E293B; color:#F59E0B; border:1px solid #F59E0B; padding:2px 10px; font-size:0.75rem; border-radius:4px; font-weight:700; display:flex; align-items:center; gap:4px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Super Admin
          </button>
        </div>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="main-header">
      <div class="container main-header-inner">
        <!-- Logo -->
        <a href="#" class="brand-logo" id="btn-brand-home">
          <div class="brand-symbol">
            <span>1</span>
          </div>
          <div>
            <div style="display:flex; align-items:baseline;">
              <span class="brand-name">1goli</span>
              <span class="brand-badge">Health</span>
            </div>
            <div style="font-size:0.625rem; font-weight:700; color:var(--color-primary-600); letter-spacing:0.5px;">
              HOMEOPATHY & TRUST COMMERCE
            </div>
          </div>
        </a>

        <!-- Dominant Search Bar (World-Class UX: Dominant element like Amazon/Google) -->
        <div class="search-container">
          <div class="search-input-wrapper" id="main-search-bar-trigger">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5" style="margin-right:6px;">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              class="search-input" 
              id="header-search-input"
              placeholder="Search medicine (e.g. 'Arnica 30'), symptom ('pet dard', 'gala kharab'), or brand..."
              readonly
            />
            <div class="search-actions">
              <button class="btn-search-voice" id="btn-trigger-voice" title="Speak in Hindi/English (Voice Search)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </svg>
              </button>
              <button class="btn-search-lens" id="btn-trigger-visual" title="Visual Prescription / Bottle Scanner">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </button>
              <button class="btn-search-submit" id="btn-submit-search">
                Find
              </button>
            </div>
          </div>
        </div>

        <!-- Right User Actions -->
        <div class="header-actions">
          <button class="header-action-btn" id="btn-open-doctor-consult">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <polyline points="17 11 19 13 23 9"/>
            </svg>
            <span>Doctor Consult</span>
          </button>

          <button class="header-action-btn" id="btn-open-health-profile">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>Health Profile</span>
          </button>

          <button class="header-action-btn" id="btn-open-orders">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            <span>Track Orders</span>
          </button>

          <button class="header-action-btn" id="btn-open-cart" style="background-color:var(--color-primary-50); padding:8px 12px; border-radius:var(--radius-pill);">
            <div style="position:relative; display:flex; align-items:center;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              ${cartCount > 0 ? `<span class="badge-count">${cartCount}</span>` : ''}
            </div>
            <span style="font-weight:700; color:var(--color-primary-900);">Cart</span>
          </button>
        </div>
      </div>
    </div>
  </header>
  `;
}
