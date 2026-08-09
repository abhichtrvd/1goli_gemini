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
            Prescription Queue (${prescriptions.length})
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
