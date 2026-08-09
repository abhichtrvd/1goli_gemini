export function renderAgenticAPIDrawer(): string {
  return `
  <div class="drawer-overlay active" id="agent-api-drawer-overlay">
    <div class="drawer-container" style="max-width:580px;">
      <div class="drawer-header">
        <div class="drawer-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
            <rect x="4" y="4" width="16" height="16" rx="2"/>
            <rect x="9" y="9" width="6" height="6"/>
            <line x1="9" y1="1" x2="9" y2="4"/>
            <line x1="15" y1="1" x2="15" y2="4"/>
            <line x1="9" y1="20" x2="9" y2="23"/>
            <line x1="15" y1="20" x2="15" y2="23"/>
            <line x1="20" y1="9" x2="23" y2="9"/>
            <line x1="20" y1="14" x2="23" y2="14"/>
            <line x1="1" y1="9" x2="4" y2="9"/>
            <line x1="1" y1="14" x2="4" y2="14"/>
          </svg>
          1goli Agentic Commerce REST API
        </div>
        <button class="btn-modal-close" id="btn-close-agent-api" style="position:static;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="drawer-body" style="background-color:#0B1E1A; color:#A7F3D0; font-family:var(--font-family-mono); font-size:0.75rem; padding:16px;">
        <div style="color:#34D399; font-weight:700; margin-bottom:8px;">
          # Ready for Autonomous AI Shopping Agents & LLM Function Calling
        </div>

        <div style="margin-bottom:14px;">
          <span style="background-color:#065F46; color:#FFFFFF; padding:2px 6px; border-radius:4px; font-weight:700;">POST</span>
          <span style="color:#FFFFFF; margin-left:6px;">/api/v1/agent/search</span>
          <pre style="background:#071613; padding:8px; border-radius:4px; margin-top:4px; color:#E2E8F0; overflow-x:auto;">
{
  "query": "pet dard ki dawa arnica 30",
  "pincode": "110001",
  "max_sla_hours": 4
}
          </pre>
        </div>

        <div style="margin-bottom:14px;">
          <span style="background-color:#065F46; color:#FFFFFF; padding:2px 6px; border-radius:4px; font-weight:700;">POST</span>
          <span style="color:#FFFFFF; margin-left:6px;">/api/v1/agent/cart/idempotent-checkout</span>
          <pre style="background:#071613; padding:8px; border-radius:4px; margin-top:4px; color:#E2E8F0; overflow-x:auto;">
{
  "idempotency_key": "agent-idem-98421",
  "items": [
    { "product_id": "prod-arnica", "potency": "30CH", "qty": 1 }
  ],
  "payment_mode": "UPI_AUTO"
}
          </pre>
        </div>

        <div style="margin-top:16px; border-top:1px solid #164E63; padding-top:12px; color:#6EE7B7;">
          &#10003; OpenAPI v3.1 Spec generated at: <code>/api/v1/openapi.json</code><br/>
          &#10003; Tool call schema conforms to Gemini & Anthropic function calling.
        </div>
      </div>
    </div>
  </div>
  `;
}
