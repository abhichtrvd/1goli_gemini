import { CartItem } from '../types';

export function renderCartCheckoutDrawer(
  items: CartItem[],
  isPrescriptionUploaded: boolean,
  currentPincode: string
): string {
  const subtotal = items.reduce((acc, item) => acc + (item.selectedOffer.price * item.quantity), 0);
  const totalMrp = items.reduce((acc, item) => acc + (item.product.mrp * item.quantity), 0);
  const totalDiscount = totalMrp - subtotal;
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const finalTotal = subtotal + deliveryFee;
  const hasRxItem = items.some(item => item.product.requiresPrescription);

  return `
  <div class="drawer-overlay active" id="cart-drawer-overlay">
    <div class="drawer-container">
      <!-- Drawer Header -->
      <div class="drawer-header">
        <div class="drawer-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Your Cart (${items.length} ${items.length === 1 ? 'Item' : 'Items'})
        </div>
        <button class="btn-modal-close" id="btn-close-cart" style="position:static;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <!-- Drawer Body -->
      <div class="drawer-body">
        ${items.length === 0 ? `
          <div style="text-align:center; padding:40px 20px;">
            <div style="width:64px; height:64px; border-radius:50%; background-color:var(--color-primary-50); color:var(--color-primary-600); display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </div>
            <h3 style="color:var(--color-primary-900); font-size:1.125rem; margin-bottom:6px;">Your cart is empty</h3>
            <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
              Search homeopathic dilutions, mother tinctures, or biochemic salts.
            </p>
            <button class="btn-search-submit" id="btn-cart-browse" style="padding:10px 24px;">Browse Remedies</button>
          </div>
        ` : `
          <!-- Multi-Seller Consolidated Dispatch Preview -->
          <div style="background-color:var(--color-primary-50); border-radius:var(--radius-md); padding:10px 12px; margin-bottom:14px; font-size:0.75rem; color:var(--color-primary-900);">
            <div style="display:flex; justify-content:space-between; font-weight:700; margin-bottom:2px;">
              <span>Consolidated Hyperlocal Dispatch</span>
              <span style="color:var(--color-success-emerald);">SLA: Today by 3:30 PM</span>
            </div>
            <div>Delivering to Pincode <strong>${currentPincode}</strong> via Hyperlocal Cold-Chain Courier</div>
          </div>

          <!-- Cart Items List -->
          <div>
            ${items.map((item, idx) => `
              <div class="cart-item-card">
                <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" />
                <div class="cart-item-details">
                  <div>
                    <div class="cart-item-name">${item.product.name} (${item.selectedPotency})</div>
                    <div class="cart-item-seller">Seller: ${item.selectedOffer.sellerName.split(' ')[0]} &bull; Batch Exp: ${item.selectedOffer.batchExpiry}</div>
                  </div>

                  <div class="cart-qty-row">
                    <div style="font-weight:800; color:var(--color-primary-900);">
                      &#8377;${item.selectedOffer.price * item.quantity}
                      <span style="font-size:0.6875rem; font-weight:500; color:var(--color-text-muted); text-decoration:line-through;">
                        &#8377;${item.product.mrp * item.quantity}
                      </span>
                    </div>

                    <div class="qty-counter">
                      <button class="qty-btn" data-action="cart-decrease" data-index="${idx}">&minus;</button>
                      <span class="qty-val">${item.quantity}</span>
                      <button class="qty-btn" data-action="cart-increase" data-index="${idx}">&#43;</button>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Inline Prescription Upload Module -->
          <div class="rx-upload-box">
            <div class="rx-upload-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
              ${isPrescriptionUploaded ? 'Prescription Verified & Attached' : 'Attach Prescription for Instant Verification'}
            </div>
            <div class="rx-upload-text">
              ${isPrescriptionUploaded 
                ? 'Your doctor prescription is digitally verified. Stored in your encrypted vault for future 1-tap reorders.' 
                : 'Have a doctor prescription? Upload photo for 2-minute pharmacist sign-off, or consult a homeopath.'}
            </div>
            <div class="rx-upload-btn-row">
              <button class="btn-upload-rx" id="btn-inline-upload-rx">
                ${isPrescriptionUploaded ? '&#10003; Re-Upload Photo' : 'Upload Rx Photo'}
              </button>
              <button class="btn-consult-doctor-link" id="btn-cart-consult-doctor">
                Consult Doctor (&#8377;499)
              </button>
            </div>
          </div>

          <!-- Payment Options (Prioritizing UPI for India) -->
          <div style="margin-top:20px;">
            <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900); margin-bottom:8px;">
              Select Payment Method (UPI Default):
            </div>
            <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">
              <label style="border:1px solid var(--color-primary-600); background-color:var(--color-primary-50); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:700; cursor:pointer;">
                <input type="radio" name="payment_mode" value="UPI_AUTO" checked />
                <span>UPI FastPay (QR / VPA)</span>
              </label>
              <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                <input type="radio" name="payment_mode" value="CARDS" />
                <span>Credit / Debit Cards</span>
              </label>
              <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                <input type="radio" name="payment_mode" value="NETBANKING" />
                <span>NetBanking (HDFC/ICICI)</span>
              </label>
              <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                <input type="radio" name="payment_mode" value="COD" />
                <span>Cash on Delivery</span>
              </label>
            </div>
          </div>
        `}
      </div>

      <!-- Drawer Footer with Idempotent Atomic Checkout -->
      ${items.length > 0 ? `
      <div class="drawer-footer">
        <div class="bill-summary-row">
          <span>Item Total (MRP)</span>
          <span>&#8377;${totalMrp}</span>
        </div>
        <div class="bill-summary-row">
          <span>Direct Pharmacy Savings</span>
          <span style="color:var(--color-success-emerald); font-weight:700;">-&#8377;${totalDiscount}</span>
        </div>
        <div class="bill-summary-row">
          <span>Cold-Chain Insulated Shipping</span>
          <span>${deliveryFee === 0 ? '<strong style="color:var(--color-success-emerald);">FREE</strong>' : `&#8377;${deliveryFee}`}</span>
        </div>
        <div class="bill-total-row">
          <span>To Pay</span>
          <span>&#8377;${finalTotal}</span>
        </div>

        <button class="btn-idempotent-checkout" id="btn-submit-idempotent-order">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
          Pay &bull; &#8377;${finalTotal} (Idempotent Atomic Checkout)
        </button>

        <div class="idempotency-lock-notice">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Protected by Idempotency Key: Zero double-charging, real-time inventory lock
        </div>
      </div>
      ` : ''}
    </div>
  </div>
  `;
}
