export function renderTrustStrip(): string {
  return `
  <section class="trust-strip">
    <div class="container">
      <div class="trust-strip-inner">
        <!-- 1. Licensed Pharmacy Guarantee -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">100% Genuine Pharmacy Certified</div>
            <div class="trust-text-secondary">Licensed DL-20B/314 &bull; Direct Brand Stock</div>
          </div>
        </div>

        <!-- 2. Cold Chain & Radiation Shield -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">Insulated Cold-Chain Packing</div>
            <div class="trust-text-secondary">Protected from heat & sunlight during transit</div>
          </div>
        </div>

        <!-- 3. Certified Pharmacist Batch Review -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
              <path d="M9 14l2 2 4-4"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">Pharmacist Verified Batches</div>
            <div class="trust-text-secondary">Every seal checked before dispatch</div>
          </div>
        </div>

        <!-- 4. Atomic Idempotent Checkout SLA -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">Hyperlocal 2-Hour Delivery</div>
            <div class="trust-text-secondary">Real-time carrier SLA & zero double-charge</div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}
