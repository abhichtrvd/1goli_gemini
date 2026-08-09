import { Order } from '../types';

export function renderOrderTrackingModal(order: Order): string {
  return `
  <div class="modal-overlay active" id="orders-modal-overlay">
    <div class="modal-container" style="max-width:620px;">
      <button class="btn-modal-close" id="btn-close-orders-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div>
            <span style="font-size:0.6875rem; font-weight:800; background-color:var(--color-success-light); color:var(--color-success-emerald); padding:2px 8px; border-radius:var(--radius-pill); text-transform:uppercase;">
              ${order.status.replace(/_/g, ' ')}
            </span>
            <h2 style="font-size:1.25rem; color:var(--color-primary-900); margin-top:4px;">
              Order #${order.orderId}
            </h2>
            <div style="font-size:0.75rem; color:var(--color-text-muted);">
              Placed on ${order.createdAt} &bull; Idempotent Key: <code style="font-family:var(--font-family-mono); font-size:0.6875rem;">${order.idempotencyKey.slice(0, 16)}...</code>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.25rem; font-weight:800; color:var(--color-primary-900);">&#8377;${order.finalTotal}</div>
            <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">Paid via ${order.paymentMode}</div>
          </div>
        </div>

        <!-- Real Carrier SLA Box -->
        <div style="background-color:var(--color-primary-50); border:1px solid var(--color-primary-100); border-radius:var(--radius-md); padding:12px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.8125rem; color:var(--color-primary-900);">
            <span>Carrier SLA: ${order.carrierPartner}</span>
            <span style="color:var(--color-success-emerald);">${order.deliveryEstimate}</span>
          </div>
          <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:2px;">
            Delivering to: ${order.deliveryAddress.addressLine}, ${order.deliveryAddress.city} - ${order.deliveryAddress.pincode}
          </div>
        </div>

        <!-- Milestone Timeline Tracker -->
        <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:24px; position:relative; padding-left:24px; border-left:2px solid var(--color-primary-600);">
          ${order.milestones.map(m => `
            <div style="position:relative;">
              <div style="position:absolute; left:-31px; top:0; width:12px; height:12px; border-radius:50%; background-color:${m.completed ? 'var(--color-primary-600)' : 'var(--color-border-medium)'}; border:2px solid #FFFFFF;"></div>
              <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.875rem; color:var(--color-primary-900);">
                <span>${m.title}</span>
                <span style="font-size:0.75rem; color:var(--color-text-muted);">${m.timestamp}</span>
              </div>
              <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:2px;">
                ${m.description}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- 1-Tap Voice & Order Reorder Button -->
        <div style="display:flex; gap:10px;">
          <button class="btn-card-add" id="btn-reorder-past-order" style="flex:1; justify-content:center; padding:12px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
              <path d="M21 3v5h-5"/>
            </svg>
            1-Tap Repeat This Order
          </button>
          <button class="btn-card-pdp" id="btn-order-support" style="flex:1; padding:12px;">
            Pharmacist Chat Support
          </button>
        </div>
      </div>
    </div>
  </div>
  `;
}
