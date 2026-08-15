/**
 * 1goli Super Admin Control Center Component
 * Unified Platform Governance Dashboard:
 * 1. Master Platform Toggles (Multi-Seller Mode, Nearest-Seller Routing, Category Toggles, Pharmacist Rx Review)
 * 2. Seller Lifecycle State Machine Manager (Active, Hidden, Suspended, Archived, Deleted)
 * 3. Onboarding & Document Verification Queue (GST, PAN, Drug Licenses)
 * 4. Per-Seller Category Permissions (Schedule H Allopathic License Gating)
 * 5. Prescription Verification & Fulfillment Gate (Pharmacist RBAC)
 * 6. Platform Immutable Audit Log
 */

export function renderSuperAdminModal(
  settings: Record<string, any>,
  sellers: any[],
  documents: any[],
  permissions: any[],
  prescriptions: any[],
  auditLogs: any[],
  activeTab: string = "toggles"
): string {
  return `
    <div class="modal-backdrop active" id="super-admin-modal-backdrop" onclick="if(event.target===this) window.closeSuperAdminModal()">
      <div class="super-admin-modal-container glassmorphism-card" onclick="event.stopPropagation()">
        
        <!-- Modal Header -->
        <div class="super-admin-header">
          <div class="super-admin-title-wrap">
            <div class="admin-badge-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div>
              <h2 class="super-admin-title">1goli Super Admin Control Center</h2>
              <p class="super-admin-subtitle">Global Platform Configuration &bull; Multi-Seller Governance &bull; Regulatory Compliance</p>
            </div>
          </div>
          <button class="modal-close-btn" onclick="window.closeSuperAdminModal()" aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <!-- Navigation Tabs -->
        <div class="admin-nav-tabs">
          <button class="admin-tab-btn ${activeTab === 'toggles' ? 'active' : ''}" onclick="window.switchAdminTab('toggles')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            Master Toggles
          </button>
          <button class="admin-tab-btn ${activeTab === 'sellers' ? 'active' : ''}" onclick="window.switchAdminTab('sellers')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Seller Lifecycle (${sellers.length})
          </button>
          <button class="admin-tab-btn ${activeTab === 'documents' ? 'active' : ''}" onclick="window.switchAdminTab('documents')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Document Verification (${documents.length})
          </button>
          <button class="admin-tab-btn ${activeTab === 'permissions' ? 'active' : ''}" onclick="window.switchAdminTab('permissions')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Category Gating
          </button>
          <button class="admin-tab-btn ${activeTab === 'prescriptions' ? 'active' : ''}" onclick="window.switchAdminTab('prescriptions')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            Prescriptions (${prescriptions.length})
          </button>
          <button class="admin-tab-btn ${activeTab === 'import' ? 'active' : ''}" onclick="window.switchAdminTab('import')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Catalog Import (CSV/Excel)
          </button>
          <button class="admin-tab-btn ${activeTab === 'images' ? 'active' : ''}" onclick="window.switchAdminTab('images')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            Licensed Image Queue
          </button>
          <button class="admin-tab-btn ${activeTab === 'integrations' ? 'active' : ''}" onclick="window.switchAdminTab('integrations')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z"/><path d="M21 12h-3"/></svg>
            Integrations (API Keys)
          </button>
          <button class="admin-tab-btn ${activeTab === 'audit' ? 'active' : ''}" onclick="window.switchAdminTab('audit')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            Audit Log (${auditLogs.length})
          </button>
        </div>

        <!-- Tab Content Body -->
        <div class="admin-tab-content-body">
          ${renderTabContent(activeTab, settings, sellers, documents, permissions, prescriptions, auditLogs)}
        </div>

      </div>
    </div>
  `;
}

function renderTabContent(
  tab: string,
  settings: Record<string, any>,
  sellers: any[],
  documents: any[],
  permissions: any[],
  prescriptions: any[],
  auditLogs: any[]
): string {
  switch (tab) {
    case "toggles":
      return `
        <div class="admin-section-header">
          <h3>Platform Master Switches (Defaults to OFF / Restricted)</h3>
          <p class="admin-section-desc">Every toggle modification is recorded in the platform's immutable compliance audit log.</p>
        </div>

        <div class="admin-toggles-grid">
          <!-- B1: Multi-Seller Mode -->
          <div class="admin-toggle-card ${settings.multi_seller_mode_enabled ? 'toggle-on' : 'toggle-off'}">
            <div class="toggle-card-info">
              <div class="toggle-badge ${settings.multi_seller_mode_enabled ? 'badge-on' : 'badge-off'}">
                ${settings.multi_seller_mode_enabled ? 'MULTI-SELLER ACTIVE' : 'SINGLE-SELLER ONLY'}
              </div>
              <h4 class="toggle-card-title">Multi-Seller Mode (Master Toggle)</h4>
              <p class="toggle-card-desc">OFF: Customers see only platform direct inventory (Apex Depot). ON: Multi-seller price ladders and scorecards become visible.</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${settings.multi_seller_mode_enabled ? 'checked' : ''} onchange="window.togglePlatformSetting('multi_seller_mode_enabled', this.checked)">
              <span class="slider round"></span>
            </label>
          </div>

          <!-- B4: Nearest-Seller Fulfillment -->
          <div class="admin-toggle-card ${settings.nearest_seller_routing_enabled ? 'toggle-on' : 'toggle-off'}">
            <div class="toggle-card-info">
              <div class="toggle-badge ${settings.nearest_seller_routing_enabled ? 'badge-on' : 'badge-off'}">
                ${settings.nearest_seller_routing_enabled ? 'AUTO-ROUTING ON' : 'MANUAL / SINGLE'}
              </div>
              <h4 class="toggle-card-title">Nearest-Seller Auto-Fulfillment</h4>
              <p class="toggle-card-desc">When ON: Auto-routes orders to the nearest verified seller with confirmed stock. Never routes without confirmed stock.</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${settings.nearest_seller_routing_enabled ? 'checked' : ''} onchange="window.togglePlatformSetting('nearest_seller_routing_enabled', this.checked)">
              <span class="slider round"></span>
            </label>
          </div>

          <!-- B7: Pharmacist-Only Rx Review -->
          <div class="admin-toggle-card ${settings.pharmacist_only_rx_review ? 'toggle-on' : 'toggle-off'}">
            <div class="toggle-card-info">
              <div class="toggle-badge ${settings.pharmacist_only_rx_review ? 'badge-on' : 'badge-off'}">
                ${settings.pharmacist_only_rx_review ? 'PHARMACIST ONLY' : 'GENERAL ADMIN PERMITTED'}
              </div>
              <h4 class="toggle-card-title">Pharmacist-Only Prescription Review (RBAC)</h4>
              <p class="toggle-card-desc">When ON: Only registered users with role 'pharmacist' can approve Schedule H/H1 restricted prescriptions.</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${settings.pharmacist_only_rx_review ? 'checked' : ''} onchange="window.togglePlatformSetting('pharmacist_only_rx_review', this.checked)">
              <span class="slider round"></span>
            </label>
          </div>
        </div>

        <div class="admin-section-header" style="margin-top: 24px;">
          <h3>Medicine System Platform Category Toggles (B5)</h3>
          <p class="admin-section-desc">Controls what the platform actively lists. Disabled categories are completely hidden from customer search, PDPs, and category rails.</p>
        </div>

        <div class="admin-categories-toggles-grid">
          ${renderCategoryToggle('homeopathy_enabled', 'Homeopathic Medicine', settings.homeopathy_enabled, 'Default Platform Core (Dilutions, Mother Tinctures, Biochemics)')}
          ${renderCategoryToggle('ayurvedic_enabled', 'Ayurvedic Medicine', settings.ayurvedic_enabled, 'Classical Asavas, Arishtas, Bhasmas, Rasayanas')}
          ${renderCategoryToggle('allopathic_enabled', 'Allopathic (Schedule H/H1)', settings.allopathic_enabled, 'Requires verified retail drug license & pharmacist gating')}
          ${renderCategoryToggle('unani_enabled', 'Unani Medicine', settings.unani_enabled, 'Kushta, Majun, Sharbat classical formulations')}
          ${renderCategoryToggle('siddha_enabled', 'Siddha Medicine', settings.siddha_enabled, 'Parpam, Chendooram classical preparations')}
          ${renderCategoryToggle('devices_enabled', 'Medical Devices & Diagnostics', settings.devices_enabled, 'Vaporizers, BP Monitors, Blood Glucose meters')}
          ${renderCategoryToggle('otc_general_enabled', 'General Health & Wellness OTC', settings.otc_general_enabled, 'Personal care, organic herbal juices, immunity boosters')}
        </div>
      `;

    case "sellers":
      return `
        <div class="admin-section-header">
          <h3>Seller Lifecycle State Machine (B2)</h3>
          <p class="admin-section-desc">Strict state machine: Active &harr; Hidden, Active/Hidden &rarr; Suspended, Suspended &rarr; Active, Archived &rarr; Deleted (Soft delete for audit compliance).</p>
        </div>

        <div class="admin-table-container">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Seller ID & Name</th>
                <th>Location</th>
                <th>Lifecycle Status</th>
                <th>Onboarding</th>
                <th>SLA & Authenticity</th>
                <th>Lifecycle Actions</th>
              </tr>
            </thead>
            <tbody>
              ${sellers.map(s => `
                <tr>
                  <td>
                    <strong>${s.seller_name}</strong>
                    <div class="table-subtext">${s.seller_id} &bull; ${s.license_no}</div>
                  </td>
                  <td>${s.city}, ${s.state} (${s.pincode})</td>
                  <td>
                    <span class="status-pill status-${s.status.toLowerCase()}">${s.status}</span>
                    ${s.suspended_reason ? `<div class="table-warning-note">${s.suspended_reason}</div>` : ''}
                  </td>
                  <td>
                    <span class="status-pill status-${s.onboarding_status.toLowerCase()}">${s.onboarding_status}</span>
                  </td>
                  <td>
                    <div>Authenticity: <strong>${s.authenticity_score}%</strong></div>
                    <div>On-Time SLA: <strong>${s.on_time_delivery_sla}%</strong></div>
                  </td>
                  <td>
                    <div class="action-buttons-group">
                      ${s.status === 'ACTIVE' ? `
                        <button class="admin-btn btn-sm btn-warn" onclick="window.promptSellerTransition('${s.seller_id}', 'HIDDEN')">Hide</button>
                        <button class="admin-btn btn-sm btn-danger" onclick="window.promptSellerTransition('${s.seller_id}', 'SUSPENDED')">Suspend</button>
                        <button class="admin-btn btn-sm btn-secondary" onclick="window.promptSellerTransition('${s.seller_id}', 'ARCHIVED')">Archive</button>
                      ` : ''}
                      ${s.status === 'HIDDEN' ? `
                        <button class="admin-btn btn-sm btn-success" onclick="window.promptSellerTransition('${s.seller_id}', 'ACTIVE')">Activate</button>
                        <button class="admin-btn btn-sm btn-danger" onclick="window.promptSellerTransition('${s.seller_id}', 'SUSPENDED')">Suspend</button>
                        <button class="admin-btn btn-sm btn-secondary" onclick="window.promptSellerTransition('${s.seller_id}', 'ARCHIVED')">Archive</button>
                      ` : ''}
                      ${s.status === 'SUSPENDED' ? `
                        <button class="admin-btn btn-sm btn-success" onclick="window.promptSellerTransition('${s.seller_id}', 'ACTIVE')">Reinstate</button>
                        <button class="admin-btn btn-sm btn-secondary" onclick="window.promptSellerTransition('${s.seller_id}', 'ARCHIVED')">Archive</button>
                      ` : ''}
                      ${s.status === 'ARCHIVED' ? `
                        <button class="admin-btn btn-sm btn-success" onclick="window.promptSellerTransition('${s.seller_id}', 'ACTIVE')">Reactivate</button>
                        <button class="admin-btn btn-sm btn-danger" onclick="window.promptSellerTransition('${s.seller_id}', 'DELETED')">Delete</button>
                      ` : ''}
                      ${s.status === 'DELETED' ? `
                        <span class="status-pill status-deleted">FROZEN (AUDIT RETAINED)</span>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

    case "documents":
      return `
        <div class="admin-section-header">
          <h3>Seller Onboarding Document Verification Queue (B3)</h3>
          <p class="admin-section-desc">Sellers cannot list products or reach Active status until all required documents (GST, PAN, Drug Licenses) are verified.</p>
        </div>

        <div class="admin-table-container">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Document Type</th>
                <th>Seller ID</th>
                <th>Doc Number</th>
                <th>Submitted Date</th>
                <th>Status</th>
                <th>Verification Actions</th>
              </tr>
            </thead>
            <tbody>
              ${documents.map(d => `
                <tr>
                  <td>
                    <strong>${d.doc_type.replace(/_/g, ' ')}</strong>
                    <div class="table-subtext"><a href="${d.doc_url}" target="_blank" class="doc-link">View File &nearr;</a></div>
                  </td>
                  <td>${d.seller_id}</td>
                  <td><code>${d.doc_number}</code></td>
                  <td>${d.submitted_at.slice(0, 10)}</td>
                  <td>
                    <span class="status-pill status-${d.verification_status.toLowerCase()}">${d.verification_status}</span>
                  </td>
                  <td>
                    <div class="action-buttons-group">
                      <button class="admin-btn btn-sm btn-success" onclick="window.verifySellerDoc('${d.id}', 'VERIFIED')">Approve</button>
                      <button class="admin-btn btn-sm btn-warn" onclick="window.verifySellerDoc('${d.id}', 'CHANGES_REQUESTED')">Request Changes</button>
                      <button class="admin-btn btn-sm btn-danger" onclick="window.verifySellerDoc('${d.id}', 'REJECTED')">Reject</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

    case "permissions":
      return `
        <div class="admin-section-header">
          <h3>Per-Seller Medicine Category Permissions (B6)</h3>
          <p class="admin-section-desc">Independent of platform toggles. Allopathic (Schedule H/H1) permissions strictly require verified retail/wholesale drug licenses.</p>
        </div>

        <div class="admin-table-container">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Seller ID</th>
                <th>Medicine Category</th>
                <th>Drug License Required?</th>
                <th>Permission Status</th>
                <th>Granted By</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${permissions.map(p => `
                <tr>
                  <td><strong>${p.seller_id}</strong></td>
                  <td><span class="category-tag">${p.category.toUpperCase()}</span></td>
                  <td>${p.requires_drug_license_verification ? '<span class="status-pill status-danger">YES (SCHEDULE H)</span>' : '<span class="status-pill status-neutral">NO</span>'}</td>
                  <td><span class="status-pill status-${p.status.toLowerCase()}">${p.status}</span></td>
                  <td>${p.granted_by || 'System'}</td>
                  <td>
                    <div class="action-buttons-group">
                      <button class="admin-btn btn-sm btn-success" onclick="window.updateCategoryPermission('${p.seller_id}', '${p.category}', 'APPROVED')">Approve</button>
                      <button class="admin-btn btn-sm btn-danger" onclick="window.updateCategoryPermission('${p.seller_id}', '${p.category}', 'REVOKED')">Revoke</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

    case "prescriptions":
      return `
        <div class="admin-section-header">
          <h3>Prescription-Gated Fulfillment Queue (B7)</h3>
          <p class="admin-section-desc">Schedule H and restricted products cannot dispatch until approved by a qualified reviewer (governed by RBAC).</p>
        </div>

        <div class="admin-table-container">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Rx ID</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Review Actions</th>
              </tr>
            </thead>
            <tbody>
              ${prescriptions.length === 0 ? `
                <tr><td colspan="6" style="text-align:center; padding: 24px; color: var(--color-slate-muted);">No pending prescriptions in queue.</td></tr>
              ` : prescriptions.map(r => `
                <tr>
                  <td><code>${r.id}</code></td>
                  <td><strong>${r.order_id}</strong></td>
                  <td>${r.customer_id}</td>
                  <td>${r.uploaded_at.slice(0, 10)}</td>
                  <td><span class="status-pill status-${r.review_status.toLowerCase()}">${r.review_status}</span></td>
                  <td>
                    <div class="action-buttons-group">
                      <button class="admin-btn btn-sm btn-success" onclick="window.reviewRx('${r.id}', 'APPROVED')">Approve as Pharmacist</button>
                      <button class="admin-btn btn-sm btn-danger" onclick="window.reviewRx('${r.id}', 'REJECTED')">Reject</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

    case "audit":
      return `
        <div class="admin-section-header">
          <h3>Platform Immutable Audit Ledger (B8)</h3>
          <p class="admin-section-desc">Every toggle change, seller transition, document verification, and prescription approval is permanently recorded.</p>
        </div>

        <div class="admin-table-container">
          <table class="admin-data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Actor & Role</th>
                <th>Action Type</th>
                <th>Target Entity</th>
                <th>Old &rarr; New Value</th>
                <th>Reason / Justification</th>
              </tr>
            </thead>
            <tbody>
              ${auditLogs.map(l => `
                <tr>
                  <td>${l.timestamp.replace('T', ' ').slice(0, 19)}</td>
                  <td>
                    <strong>${l.actor_id}</strong>
                    <div class="table-subtext">${l.actor_role}</div>
                  </td>
                  <td><span class="status-pill status-neutral">${l.action_type}</span></td>
                  <td><code>${l.entity_id}</code></td>
                  <td>${l.old_value || 'null'} &rarr; <strong>${l.new_value}</strong></td>
                  <td>${l.reason || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

    case "import":
      return `
        <div class="admin-section-header">
          <h3>Master Catalog Ingestion (Fast CSV / Excel Import)</h3>
          <p class="admin-section-desc">Bulk import products with dynamic column mapping, live dry-run validation, and two-stage duplicate detection (Exact SKU update &ge; 85% fuzzy match duplicate gating).</p>
        </div>

        <div style="background-color: var(--color-bg-subtle); border: 2px dashed var(--color-primary-300); border-radius: var(--radius-md); padding: 30px; text-align: center; margin-bottom: 20px;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2" style="margin-bottom: 10px;">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <h4 style="font-size: 1rem; color: var(--color-primary-900); margin-bottom: 6px;">Drag & Drop Master Catalog File (CSV / XLSX / XLS)</h4>
          <p style="font-size: 0.8125rem; color: var(--color-text-secondary); margin-bottom: 16px;">
            Auto-detects columns: SKU, Product Name, Brand, Category, Potency, MRP, Selling Price, Indications.
          </p>
          <input type="file" id="catalog-file-input" accept=".csv, .xlsx, .xls" style="display:none;" />
          <button class="btn-search-submit" onclick="document.getElementById('catalog-file-input').click()" style="padding: 9px 22px; font-size: 0.8125rem;">
            Choose Local File
          </button>
        </div>

        <div class="admin-data-card" style="margin-bottom: 20px;">
          <h4 style="font-size: 0.875rem; font-weight: 700; color: var(--color-primary-900); margin-bottom: 12px;">Two-Stage Duplicate Prevention Strategy</h4>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font-size: 0.75rem;">
            <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: var(--radius-sm); padding: 12px;">
              <strong style="color: #166534; display: block; margin-bottom: 4px;">1. Exact Match Updates</strong>
              Matches on SKU / Barcode / MPN. Automatically updates pricing, MRP, and descriptions without duplicating SKU IDs.
            </div>
            <div style="background: #fefce8; border: 1px solid #fef08a; border-radius: var(--radius-sm); padding: 12px;">
              <strong style="color: #854d0e; display: block; margin-bottom: 4px;">2. Fuzzy Match Duplicates (&ge;85%)</strong>
              Flags identical remedies with altered spelling/case for admin review to prevent duplicate drug clutter.
            </div>
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-sm); padding: 12px;">
              <strong style="color: #1e40af; display: block; margin-bottom: 4px;">3. Clean New Records</strong>
              Creates verified new formulations with vector embeddings automatically generated for instant semantic search.
            </div>
          </div>
        </div>
      `;

    case "images":
      return `
        <div class="admin-section-header">
          <h3>Licensed Product Image Queue & Sourcing Hub</h3>
          <p class="admin-section-desc">Searches authorized brand asset repositories (Dr. Reckeweg, Schwabe India, SBL). Enforces AI quality gates, strict watermark preservation, and branded typography fallbacks.</p>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <div style="display: flex; gap: 8px;">
            <button class="btn-search-submit" style="padding: 7px 16px; font-size: 0.75rem;">All Pending Review (4)</button>
            <button class="admin-tab-btn" style="padding: 7px 16px; font-size: 0.75rem;">Dr. Reckeweg Depot</button>
            <button class="admin-tab-btn" style="padding: 7px 16px; font-size: 0.75rem;">Schwabe India Depot</button>
          </div>
          <button class="btn-search-submit" style="background: #16a34a; padding: 7px 16px; font-size: 0.75rem;">
            &#10003; Bulk Approve All High-Confidence (&ge;95%)
          </button>
        </div>

        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
          <!-- Candidate 1 -->
          <div class="admin-data-card" style="display: flex; gap: 14px; align-items: flex-start;">
            <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300" style="width: 100px; height: 100px; object-fit: contain; border-radius: var(--radius-sm); background: #f8fafc; border: 1px solid var(--color-border-light);" />
            <div style="flex: 1;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                  <h5 style="font-size: 0.8125rem; font-weight: 700; color: var(--color-primary-900); margin: 0 0 2px;">Nux Vomica Dilution 200CH</h5>
                  <div style="font-size: 0.6875rem; color: var(--color-text-muted);">Source: Dr. Reckeweg Official Brand Depot (Bensheim / Noida)</div>
                </div>
                <span class="status-pill status-active" style="font-size: 0.6875rem;">AI Quality: 96%</span>
              </div>
              <div style="font-size: 0.6875rem; color: var(--color-text-secondary); margin: 6px 0;">
                Resolution: 800&times;800 &bull; Clean Background: Yes &bull; Watermark Altered: No
              </div>
              <div style="display: flex; gap: 8px; margin-top: 8px;">
                <button class="btn-search-submit" style="padding: 4px 12px; font-size: 0.6875rem; background: #16a34a;">Approve Image</button>
                <button class="modal-close-btn" style="position:static; padding: 4px 10px; font-size: 0.6875rem; border: 1px solid var(--color-border-medium);">Reject</button>
              </div>
            </div>
          </div>

          <!-- Candidate 2 -->
          <div class="admin-data-card" style="display: flex; gap: 14px; align-items: flex-start;">
            <img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300" style="width: 100px; height: 100px; object-fit: contain; border-radius: var(--radius-sm); background: #f8fafc; border: 1px solid var(--color-border-light);" />
            <div style="flex: 1;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                  <h5 style="font-size: 0.8125rem; font-weight: 700; color: var(--color-primary-900); margin: 0 0 2px;">Dr. Reckeweg R1 Drops</h5>
                  <div style="font-size: 0.6875rem; color: var(--color-text-muted);">Source: Dr. Reckeweg Official Brand Depot (Bensheim / Noida)</div>
                </div>
                <span class="status-pill status-active" style="font-size: 0.6875rem;">AI Quality: 98%</span>
              </div>
              <div style="font-size: 0.6875rem; color: var(--color-text-secondary); margin: 6px 0;">
                Resolution: 1000&times;1000 &bull; Clean Background: Yes &bull; Watermark Altered: No
              </div>
              <div style="display: flex; gap: 8px; margin-top: 8px;">
                <button class="btn-search-submit" style="padding: 4px 12px; font-size: 0.6875rem; background: #16a34a;">Approve Image</button>
                <button class="modal-close-btn" style="position:static; padding: 4px 10px; font-size: 0.6875rem; border: 1px solid var(--color-border-medium);">Reject</button>
              </div>
            </div>
          </div>
        </div>
      `;

    case "integrations":
      return `
        <div class="admin-section-header">
          <h3>Admin-Configurable Third-Party Integration Layer</h3>
          <p class="admin-section-desc">Manage API credentials, provider swaps, sandbox/live modes, and run safe read-only test connection handshakes. All credentials encrypted at rest with AES-256.</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 16px; margin-top: 14px;">
          
          <!-- Card 1: Payment Gateway -->
          <div class="admin-data-card" style="padding: 16px; border: 1px solid var(--color-border-medium); border-radius: var(--radius-md); background: white;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <span class="status-pill status-active" style="font-size: 0.6875rem; margin-bottom: 4px; display: inline-block;">PAYMENT GATEWAY</span>
                <h4 style="font-size: 0.9375rem; font-weight: 700; color: var(--color-primary-900); margin: 0;">Razorpay India</h4>
              </div>
              <span class="status-pill" style="background: #e0f2fe; color: #0369a1; font-weight: 700; font-size: 0.6875rem;">SANDBOX MODE</span>
            </div>
            <div style="font-size: 0.75rem; color: var(--color-text-secondary); margin-bottom: 12px;">
              Key ID: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">rzp_test_••••••••58ff</code><br/>
              Webhook: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">whsec_••••••••2026</code>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <button class="btn-search-submit" style="padding: 6px 14px; font-size: 0.75rem; background: var(--color-primary-700);" onclick="window.testIntegrationConnection('payment_gateway')">
                Test Connection
              </button>
              <button class="modal-close-btn" style="position:static; padding: 6px 12px; font-size: 0.75rem; border: 1px solid var(--color-border-medium);">
                Configure
              </button>
            </div>
          </div>

          <!-- Card 2: 3PL Logistics -->
          <div class="admin-data-card" style="padding: 16px; border: 1px solid var(--color-border-medium); border-radius: var(--radius-md); background: white;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <span class="status-pill status-active" style="font-size: 0.6875rem; margin-bottom: 4px; display: inline-block;">LOGISTICS & 3PL</span>
                <h4 style="font-size: 0.9375rem; font-weight: 700; color: var(--color-primary-900); margin: 0;">Shiprocket APIv2</h4>
              </div>
              <span class="status-pill" style="background: #e0f2fe; color: #0369a1; font-weight: 700; font-size: 0.6875rem;">SANDBOX MODE</span>
            </div>
            <div style="font-size: 0.75rem; color: var(--color-text-secondary); margin-bottom: 12px;">
              Hub: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">Bareilly Central (243001)</code><br/>
              Token: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">sr_test_••••••••2026</code>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <button class="btn-search-submit" style="padding: 6px 14px; font-size: 0.75rem; background: var(--color-primary-700);" onclick="window.testIntegrationConnection('logistics_3pl')">
                Test Connection
              </button>
              <button class="modal-close-btn" style="position:static; padding: 6px 12px; font-size: 0.75rem; border: 1px solid var(--color-border-medium);">
                Configure
              </button>
            </div>
          </div>

          <!-- Card 3: AI Engine -->
          <div class="admin-data-card" style="padding: 16px; border: 1px solid var(--color-border-medium); border-radius: var(--radius-md); background: white;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <span class="status-pill status-active" style="font-size: 0.6875rem; margin-bottom: 4px; display: inline-block;">AI & EMBEDDINGS</span>
                <h4 style="font-size: 0.9375rem; font-weight: 700; color: var(--color-primary-900); margin: 0;">Google Gemini 1.5</h4>
              </div>
              <span class="status-pill status-active" style="font-size: 0.6875rem;">ACTIVE</span>
            </div>
            <div style="font-size: 0.75rem; color: var(--color-text-secondary); margin-bottom: 12px;">
              Model: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">gemini-1.5-pro</code><br/>
              API Key: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">AIzaSy••••••••gine</code>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <button class="btn-search-submit" style="padding: 6px 14px; font-size: 0.75rem; background: var(--color-primary-700);" onclick="window.testIntegrationConnection('ai_brain')">
                Test Connection
              </button>
              <button class="modal-close-btn" style="position:static; padding: 6px 12px; font-size: 0.75rem; border: 1px solid var(--color-border-medium);">
                Configure
              </button>
            </div>
          </div>

          <!-- Card 4: Doctor Video -->
          <div class="admin-data-card" style="padding: 16px; border: 1px solid var(--color-border-medium); border-radius: var(--radius-md); background: white;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div>
                <span class="status-pill status-active" style="font-size: 0.6875rem; margin-bottom: 4px; display: inline-block;">DOCTOR VIDEO</span>
                <h4 style="font-size: 0.9375rem; font-weight: 700; color: var(--color-primary-900); margin: 0;">LiveKit WebRTC</h4>
              </div>
              <span class="status-pill status-active" style="font-size: 0.6875rem;">ONLINE</span>
            </div>
            <div style="font-size: 0.75rem; color: var(--color-text-secondary); margin-bottom: 12px;">
              Endpoint: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">wss://video.1goli.com</code><br/>
              API Key: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">livekit_••••••••ideo</code>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
              <button class="btn-search-submit" style="padding: 6px 14px; font-size: 0.75rem; background: var(--color-primary-700);" onclick="window.testIntegrationConnection('doctor_video')">
                Test Connection
              </button>
              <button class="modal-close-btn" style="position:static; padding: 6px 12px; font-size: 0.75rem; border: 1px solid var(--color-border-medium);">
                Configure
              </button>
            </div>
          </div>

        </div>
      `;

    default:
      return ``;
  }
}

function renderCategoryToggle(key: string, label: string, isChecked: boolean, desc: string): string {
  return `
    <div class="admin-toggle-card ${isChecked ? 'toggle-on' : 'toggle-off'}">
      <div class="toggle-card-info">
        <div class="toggle-badge ${isChecked ? 'badge-on' : 'badge-off'}">
          ${isChecked ? 'ENABLED' : 'DISABLED'}
        </div>
        <h4 class="toggle-card-title">${label}</h4>
        <p class="toggle-card-desc">${desc}</p>
      </div>
      <label class="switch">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="window.togglePlatformSetting('${key}', this.checked)">
        <span class="slider round"></span>
      </label>
    </div>
  `;
}
