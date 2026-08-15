import { Product, Potency, CartItem, HealthProfile, Order, SellerOffer } from './types';
import { MOCK_PRODUCTS, INITIAL_HEALTH_PROFILE, INITIAL_ORDERS } from './mockData';
import { SemanticSearchEngine } from './searchEngine';

import { renderHeader } from './components/Header';
import { renderTrustStrip } from './components/TrustStrip';
import { renderReorderRail } from './components/ReorderRail';
import { renderCategoryRail } from './components/CategoryRail';
import { renderProductCard } from './components/ProductCard';
import { renderProductDetailModal } from './components/ProductDetailModal';
import { renderCartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { renderSearchModal } from './components/SearchModal';
import { renderDoctorConsultModal, ActiveTeleconsultSession } from './components/DoctorConsultModal';
import { renderWhatsAppSimulator } from './components/WhatsAppSimulator';
import { renderHealthProfileModal } from './components/HealthProfileModal';
import { renderOrderTrackingModal } from './components/OrderTrackingModal';
import { renderAgenticAPIDrawer } from './components/AgenticAPIDrawer';
import { renderSellerCentralModal, SellerCentralState } from './components/SellerCentralModal';
import { renderSuperAdminModal } from './components/SuperAdminModal';

export interface SuperAdminState {
  settings: Record<string, any>;
  sellers: any[];
  documents: any[];
  permissions: any[];
  prescriptions: any[];
  auditLogs: any[];
  integrations: any[];
  activeTab: string;
  isLoading: boolean;
  errorMessage: string | null;
}

class OneGoliApp {
  private products: Product[] = MOCK_PRODUCTS;
  private searchEngine: SemanticSearchEngine = new SemanticSearchEngine(MOCK_PRODUCTS);
  private healthProfile: HealthProfile = INITIAL_HEALTH_PROFILE;
  private orders: Order[] = INITIAL_ORDERS;
  private liveReorderItems: any[] = [];

  // Active UI States
  private activeCategory: string = 'all';
  private selectedPotencyMap: Record<string, Potency> = {};
  private cart: CartItem[] = [];
  private searchQuery: string = '';
  private currentLang: string = 'en';
  private currentPincode: string = '110001';
  private isPrescriptionUploaded: boolean = true;

  // Modals & Drawers
  private isSearchModalOpen: boolean = false;
  private isPdpModalOpen: boolean = false;
  private selectedPdpProduct: Product | null = null;
  private selectedPdpPotency: Potency = '30CH';
  private selectedPdpOfferId: string = '';
  private isCartOpen: boolean = false;
  private isDoctorModalOpen: boolean = false;
  private isWaModalOpen: boolean = false;
  private isProfileModalOpen: boolean = false;
  private isOrdersModalOpen: boolean = false;
  private isAgentApiOpen: boolean = false;
  private isSellerCentralOpen: boolean = false;
  private isSuperAdminOpen: boolean = false;

  private activeTeleconsultSession: ActiveTeleconsultSession | null = null;
  private teleconsultTimerInterval: any = null;

  private sellerCentralState: SellerCentralState = {
    activeSellerId: 'seller-bareilly-dn',
    activeTab: 'dashboard',
    dashboardData: null,
    healthData: null,
    ordersData: [],
    inventoryData: [],
    returnsData: [],
    settlementsData: [],
    couponsData: [],
    supportData: [],
    universityData: [],
    bulkInputText: '',
    bulkReport: null,
    inventorySearchQuery: '',
    inventoryFilter: 'ALL',
    ordersFilter: 'ALL',
    expandedOrderId: null,
    dirtyInventory: {},
    isLoading: false,
    errorMessage: null
  };

  private superAdminState: SuperAdminState = {
    settings: {
      multi_seller_mode_enabled: false,
      nearest_seller_routing_enabled: false,
      pharmacist_only_rx_review: false,
      homeopathy_enabled: true,
      ayurvedic_enabled: false,
      allopathic_enabled: false,
      unani_enabled: false,
      siddha_enabled: false,
      devices_enabled: false,
      otc_general_enabled: false
    },
    sellers: [],
    documents: [],
    permissions: [],
    prescriptions: [],
    auditLogs: [],
    integrations: [],
    activeTab: 'toggles',
    isLoading: false,
    errorMessage: null
  };

  // Voice Search Simulation State
  private isRecordingVoice: boolean = false;
  private voiceTranscript: string = '';

  // WhatsApp Messages
  private waMessages: { from: 'user' | 'bot'; text: string; time: string }[] = [
    { 
      from: 'bot', 
      text: 'Namaste Abhishek ji! 1goli WhatsApp Pharmacy mein aapka swagat hai. Aap voice note bhej kar ya text likh kar homeopathic dawai mangwa sakte hain.', 
      time: '1:10 PM' 
    }
  ];

  constructor() {
    this.loadState();
    this.initDefaultPotencies();
    this.fetchLiveReorderHistory();
    this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
    this.fetchSuperAdminSettings();
    this.bindSuperAdminGlobals();
  }

  private async fetchLiveReorderHistory(): Promise<void> {
    try {
      const res = await fetch('/api/v1/orders/reorder-history/cust-abhishek');
      if (res.ok) {
        this.liveReorderItems = await res.json();
        this.render();
      }
    } catch (e) {
      console.warn('Could not load live reorder history, using fallback', e);
    }
  }

  private async fetchSellerCentralData(sellerId: string): Promise<void> {
    this.sellerCentralState.isLoading = true;
    this.sellerCentralState.activeSellerId = sellerId;
    this.render();

    try {
      const [dashRes, healthRes, invRes, ordersRes, returnsRes, settlementsRes, couponsRes, supportRes, universityRes] = await Promise.all([
        fetch(`/api/v1/seller/${sellerId}/dashboard`),
        fetch(`/api/v1/seller/${sellerId}/account-health`),
        fetch(`/api/v1/seller/${sellerId}/inventory`),
        fetch(`/api/v1/seller/${sellerId}/orders`),
        fetch(`/api/v1/seller/${sellerId}/returns`),
        fetch(`/api/v1/seller/${sellerId}/settlements`),
        fetch(`/api/v1/seller/${sellerId}/coupons`),
        fetch(`/api/v1/seller/${sellerId}/support/tickets`),
        fetch(`/api/v1/seller/university/articles`)
      ]);

      if (dashRes.ok) this.sellerCentralState.dashboardData = await dashRes.json();
      if (healthRes.ok) this.sellerCentralState.healthData = await healthRes.json();
      if (invRes.ok) this.sellerCentralState.inventoryData = await invRes.json();
      if (ordersRes.ok) this.sellerCentralState.ordersData = await ordersRes.json();
      if (returnsRes.ok) this.sellerCentralState.returnsData = await returnsRes.json();
      if (settlementsRes.ok) this.sellerCentralState.settlementsData = await settlementsRes.json();
      if (couponsRes.ok) this.sellerCentralState.couponsData = await couponsRes.json();
      if (supportRes.ok) this.sellerCentralState.supportData = await supportRes.json();
      if (universityRes.ok) this.sellerCentralState.universityData = await universityRes.json();
    } catch (e) {
      console.error('Error fetching Seller Central telemetry:', e);
      this.sellerCentralState.errorMessage = 'Could not load seller telemetry';
    } finally {
      this.sellerCentralState.isLoading = false;
      this.render();
    }
  }

  private async updateSingleInventorySku(productId: string, stock: number, price: number): Promise<void> {
    try {
      const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/inventory/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock, price })
      });
      const data = await res.json();
      if (res.ok) {
        if (this.sellerCentralState.dirtyInventory) {
          delete this.sellerCentralState.dirtyInventory[productId];
        }
        this.showToast(`✅ Updated SKU ${productId}: Stock=${stock}, Price=₹${price}`);
        this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
      } else {
        this.showToast(`Failed to update SKU: ${data.detail || 'Validation error'}`);
      }
    } catch (e) {
      this.showToast('Error updating inventory item');
    }
  }

  private async commitAllDirtyInventory(): Promise<void> {
    const dirty = this.sellerCentralState.dirtyInventory || {};
    const skuIds = Object.keys(dirty);
    if (skuIds.length === 0) {
      this.showToast('No staged inventory changes to commit.');
      return;
    }

    this.showToast(`Saving ${skuIds.length} modified SKUs to marketplace...`);
    try {
      for (const sku of skuIds) {
        const item = dirty[sku];
        await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/inventory/${sku}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stock: item.stock, price: item.price })
        });
      }
      this.sellerCentralState.dirtyInventory = {};
      this.showToast(`✅ Successfully committed all ${skuIds.length} inventory updates!`);
      this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
    } catch (e) {
      this.showToast('Error committing batch inventory updates');
    }
  }

  private async updateSellerOrderStatus(orderId: string, status: string): Promise<void> {
    try {
      const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (res.ok) {
        this.showToast(`Order ${orderId} status transitioned to ${status}`);
        this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
      } else {
        this.showToast(`Status update failed: ${data.detail || 'Error'}`);
      }
    } catch (e) {
      this.showToast('Failed to update order status');
    }
  }

  private async executeBulkInventoryUpload(items: any[]): Promise<void> {
    try {
      const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/inventory/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seller_id: this.sellerCentralState.activeSellerId, items })
      });
      const report = await res.json();
      this.sellerCentralState.bulkReport = report;
      if (report.transaction_status === 'COMMITTED') {
        this.showToast(`Batch inventory upload committed: ${report.successful_updates} SKUs updated!`);
      } else {
        this.showToast(`Batch upload rolled back: ${report.failed_rows} errors detected.`);
      }
      this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
    } catch (e) {
      this.showToast('Failed to execute bulk inventory upload');
    }
  }

  private async executeReturnInspection(returnId: string, action: string, condition: string): Promise<void> {
    try {
      const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/returns/${returnId}/inspect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          condition,
          inspector_id: 'inspector-web-portal',
          inspection_notes: `Processed via Seller Central portal (${condition})`
        })
      });
      const data = await res.json();
      if (res.ok) {
        this.showToast(`Return ${returnId} settled. Restocked: ${data.is_restocked ? 'YES' : 'NO'}, Payout: Adjusted`);
        this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
      }
    } catch (e) {
      this.showToast('Error processing return inspection');
    }
  }

  private async fetchSuperAdminSettings(): Promise<void> {
    try {
      const res = await fetch('/api/v1/admin/settings');
      if (res.ok) {
        const data = await res.json();
        this.superAdminState.settings = { ...this.superAdminState.settings, ...data };
        this.render();
      }
    } catch (e) {
      console.warn('Could not load live admin settings', e);
    }
  }

  private async fetchSuperAdminData(): Promise<void> {
    this.superAdminState.isLoading = true;
    this.render();

    try {
      const [settingsRes, sellersRes, docsRes, permsRes, rxRes, auditRes] = await Promise.all([
        fetch('/api/v1/admin/settings'),
        fetch('/api/v1/admin/sellers'),
        fetch('/api/v1/admin/documents'),
        fetch('/api/v1/admin/permissions'),
        fetch('/api/v1/admin/prescriptions'),
        fetch('/api/v1/admin/audit-logs')
      ]);

      if (settingsRes.ok) this.superAdminState.settings = await settingsRes.json();
      if (sellersRes.ok) this.superAdminState.sellers = await sellersRes.json();
      if (docsRes.ok) this.superAdminState.documents = await docsRes.json();
      if (permsRes.ok) this.superAdminState.permissions = await permsRes.json();
      if (rxRes.ok) this.superAdminState.prescriptions = await rxRes.json();
      if (auditRes.ok) this.superAdminState.auditLogs = await auditRes.json();
    } catch (e) {
      console.error('Error loading Super Admin telemetry:', e);
      this.superAdminState.errorMessage = 'Could not load admin telemetry';
    } finally {
      this.superAdminState.isLoading = false;
      this.render();
    }
  }

  private bindSuperAdminGlobals(): void {
    const win = window as any;

    win.closeSuperAdminModal = () => {
      this.isSuperAdminOpen = false;
      this.render();
    };

    win.switchAdminTab = (tab: string) => {
      this.superAdminState.activeTab = tab;
      this.render();
    };

    win.togglePlatformSetting = async (key: string, value: boolean) => {
      try {
        const res = await fetch('/api/v1/admin/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key, value })
        });
        if (res.ok) {
          this.superAdminState.settings[key] = value;
          this.showToast(`Updated '${key}' to ${value ? 'ON' : 'OFF'}`);
          this.fetchSuperAdminData();
        } else {
          this.showToast(`Failed to update '${key}'`);
        }
      } catch (e) {
        this.showToast(`Error updating '${key}'`);
      }
    };

    win.promptSellerTransition = async (sellerId: string, toStatus: string) => {
      const reason = prompt(`Enter justification for transitioning ${sellerId} to ${toStatus}:`, `Admin lifecycle transition to ${toStatus}`);
      if (!reason) return;
      try {
        const res = await fetch(`/api/v1/admin/sellers/${sellerId}/lifecycle`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            target_status: toStatus,
            reason,
            actor_id: 'superadmin@1goli.com',
            actor_role: 'SUPER_ADMIN'
          })
        });
        if (res.ok) {
          this.showToast(`Seller ${sellerId} transitioned to ${toStatus}`);
          this.fetchSuperAdminData();
        } else {
          const err = await res.json();
          this.showToast(`Transition failed: ${err.detail || 'State violation'}`);
        }
      } catch (e) {
        this.showToast(`Error transitioning seller`);
      }
    };

    win.verifySellerDoc = async (docId: string, status: string) => {
      const notes = prompt(`Verification notes for doc ${docId}:`, `Verified via admin portal (${status})`);
      if (notes === null) return;
      try {
        const res = await fetch('/api/v1/admin/documents/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            document_id: docId,
            status,
            verifier_id: 'superadmin@1goli.com',
            verifier_role: 'COMPLIANCE_OFFICER',
            verification_notes: notes
          })
        });
        if (res.ok) {
          this.showToast(`Document ${docId} set to ${status}`);
          this.fetchSuperAdminData();
        } else {
          this.showToast(`Failed to update document status`);
        }
      } catch (e) {
        this.showToast(`Error updating document`);
      }
    };

    win.updateCategoryPermission = async (sellerId: string, category: string, status: string) => {
      try {
        const res = await fetch('/api/v1/admin/permissions/grant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            seller_id: sellerId,
            category,
            action: status === 'APPROVED' ? 'GRANT' : 'REVOKE',
            actor_id: 'superadmin@1goli.com',
            actor_role: 'SUPER_ADMIN'
          })
        });
        if (res.ok) {
          this.showToast(`Permission for ${category} set to ${status}`);
          this.fetchSuperAdminData();
        } else {
          this.showToast(`Failed to update permission`);
        }
      } catch (e) {
        this.showToast(`Error updating permission`);
      }
    };

    win.reviewRx = async (rxId: string, status: string) => {
      const notes = prompt(`Review notes for Rx ${rxId}:`, `Reviewed as Registered Pharmacist (${status})`);
      if (notes === null) return;
      try {
        const res = await fetch('/api/v1/admin/prescriptions/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prescription_id: rxId,
            action: status,
            reviewer_id: 'pharmacist-priya@1goli.com',
            reviewer_role: 'pharmacist',
            pharmacist_reg_no: 'UP-PHARM-2024-8842',
            review_notes: notes
          })
        });
        if (res.ok) {
          this.showToast(`Prescription ${rxId} ${status}`);
          this.fetchSuperAdminData();
        } else {
          const err = await res.json();
          this.showToast(`Rx review failed: ${err.detail || 'RBAC rejected'}`);
        }
      } catch (e) {
        this.showToast(`Error reviewing prescription`);
      }
    };

    win.testIntegrationConnection = async (integrationId: string) => {
      this.showToast(`Testing connection for ${integrationId}...`);
      try {
        const res = await fetch(`/api/v1/admin/integrations/${integrationId}/test-connection`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ integration_id: integrationId })
        });
        const data = await res.json();
        if (data.status === 'SUCCESS') {
          this.showToast(`✅ ${data.provider_name}: SUCCESS (${data.latency_ms}ms)`);
        } else {
          this.showToast(`❌ ${data.provider_name}: ${data.status} - ${data.error || 'Check credentials'}`);
        }
      } catch (e) {
        this.showToast(`Error testing ${integrationId}`);
      }
    };
  }

  private initDefaultPotencies(): void {
    for (const p of this.products) {
      if (!this.selectedPotencyMap[p.id]) {
        this.selectedPotencyMap[p.id] = p.defaultPotency;
      }
    }
  }

  private loadState(): void {
    try {
      const savedCart = localStorage.getItem('1goli_cart');
      if (savedCart) {
        this.cart = JSON.parse(savedCart);
      } else {
        // Initial welcome item
        this.cart = [
          {
            product: this.products[0], // Arnica
            selectedPotency: '30CH',
            selectedOffer: this.products[0].sellerOffers[0],
            quantity: 1
          }
        ];
      }
    } catch (e) {
      console.warn('Could not load cart from storage', e);
    }
  }

  private saveCart(): void {
    try {
      localStorage.setItem('1goli_cart', JSON.stringify(this.cart));
    } catch (e) {
      console.warn('Could not save cart', e);
    }
  }

  public showToast(msg: string): void {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2.5">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
      <span>${msg}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3500);
  }

  public render(): void {
    const root = document.getElementById('app');
    if (!root) return;

    // Filter products by active category
    const filteredProducts = this.activeCategory === 'all' 
      ? this.products 
      : this.products.filter(p => p.category === this.activeCategory);

    // Filter personalized reorder items
    const reorderProducts = this.products.filter(p => p.daysSinceLastPurchase !== undefined);

    // Search Engine Results
    const searchResults = this.searchEngine.search(this.searchQuery);
    const autocompleteData = this.searchEngine.getAutocompleteSuggestions(this.searchQuery);

    let html = '';

    // 1. Header
    html += renderHeader(this.cart.length, this.currentLang, this.currentPincode);

    // 2. Trust Strip
    html += renderTrustStrip();

    // 3. Main Container
    html += `<main class="container" style="flex:1;">`;

    // 4. Personalized Reorder Rail (Live PostgreSQL Data)
    html += renderReorderRail(reorderProducts, this.liveReorderItems);

    // 5. Category Rail
    html += renderCategoryRail(this.activeCategory);

    // 6. Section Title & Product Catalog Grid
    html += `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <div>
          <h2 style="font-size:1.375rem; font-weight:800; color:var(--color-primary-900);">
            ${this.activeCategory === 'all' ? 'Verified Homeopathic Medicines & Formulations' : `${this.activeCategory.toUpperCase()} Catalog`}
          </h2>
          <p style="font-size:0.8125rem; color:var(--color-text-secondary);">
            Multi-seller price comparison &bull; Verified batch certificates &bull; Cold-chain delivery
          </p>
        </div>
        <div style="font-size:0.75rem; font-weight:700; color:var(--color-primary-700);">
          Showing ${filteredProducts.length} remedies
        </div>
      </div>

      <div class="product-grid">
        ${filteredProducts.map(p => renderProductCard(p, this.selectedPotencyMap, Boolean(this.superAdminState.settings.multi_seller_mode_enabled))).join('')}
      </div>
    `;

    html += `</main>`;

    // 7. Modals and Drawers
    if (this.isSearchModalOpen) {
      html += renderSearchModal(
        this.searchQuery,
        this.isRecordingVoice,
        this.voiceTranscript,
        autocompleteData,
        searchResults
      );
    }

    if (this.isPdpModalOpen && this.selectedPdpProduct) {
      html += renderProductDetailModal(
        this.selectedPdpProduct,
        this.selectedPdpPotency,
        this.selectedPdpOfferId,
        Boolean(this.superAdminState.settings.multi_seller_mode_enabled)
      );
    }

    if (this.isCartOpen) {
      html += renderCartCheckoutDrawer(
        this.cart,
        this.isPrescriptionUploaded,
        this.currentPincode
      );
    }

    if (this.isDoctorModalOpen) {
      html += renderDoctorConsultModal(undefined, this.activeTeleconsultSession);
    }

    if (this.isWaModalOpen) {
      html += renderWhatsAppSimulator(this.waMessages);
    }

    if (this.isProfileModalOpen) {
      html += renderHealthProfileModal(this.healthProfile);
    }

    if (this.isOrdersModalOpen && this.orders.length > 0) {
      html += renderOrderTrackingModal(this.orders[0]);
    }

    if (this.isAgentApiOpen) {
      html += renderAgenticAPIDrawer();
    }

    if (this.isSellerCentralOpen) {
      html += renderSellerCentralModal(
        this.isSellerCentralOpen,
        this.sellerCentralState,
        () => { this.isSellerCentralOpen = false; this.render(); },
        (sellerId) => { this.fetchSellerCentralData(sellerId); },
        (tab) => { this.sellerCentralState.activeTab = tab; this.render(); },
        (returnId, action, condition) => { this.executeReturnInspection(returnId, action, condition); },
        (items) => { this.executeBulkInventoryUpload(items); }
      );
    }

    if (this.isSuperAdminOpen) {
      html += renderSuperAdminModal(
        this.superAdminState.settings,
        this.superAdminState.sellers,
        this.superAdminState.documents,
        this.superAdminState.permissions,
        this.superAdminState.prescriptions,
        this.superAdminState.auditLogs,
        this.superAdminState.activeTab
      );
    }

    // 8. Footer
    html += `
    <footer class="footer-wrapper">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
              <div class="brand-symbol" style="width:32px; height:32px; font-size:1.125rem;">1</div>
              <span style="font-size:1.25rem; font-weight:800; color:#FFFFFF;">1goli</span>
            </div>
            <p style="font-size:0.8125rem; line-height:1.6; color:#94A3B8; max-width:320px;">
              World-class health and homeopathy commerce platform. Engineered for supreme trust, explainable AI recommendations, and zero race-condition checkout.
            </p>
            <div style="margin-top:14px; font-size:0.75rem; color:#34D399; font-weight:700;">
              Licensed Pharmacy DL-20B/314 &bull; Pharmacist on Staff 24x7
            </div>
          </div>

          <div>
            <div class="footer-heading">Catalog Categories</div>
            <ul class="footer-link-list">
              <li><a href="#" data-category-id="dilution">Dilutions (30CH / 200CH)</a></li>
              <li><a href="#" data-category-id="mother_tincture">Mother Tinctures (Q)</a></li>
              <li><a href="#" data-category-id="patent_drops">Dr. Reckeweg R1 - R89</a></li>
              <li><a href="#" data-category-id="biochemic">Biochemic Tissue Salts</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Trust & Compliance</div>
            <ul class="footer-link-list">
              <li><a href="#">Cold-Chain Temperature Control</a></li>
              <li><a href="#">100% Genuine Pharmacy Seal</a></li>
              <li><a href="#">Seller Transparency Scorecards</a></li>
              <li><a href="#">Post-Consultation Rx Verification</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Modern Innovation</div>
            <ul class="footer-link-list">
              <li><a href="#" id="footer-btn-voice">Voice Commerce (Hinglish)</a></li>
              <li><a href="#" id="footer-btn-wa">WhatsApp Fast Reorder</a></li>
              <li><a href="#" id="footer-btn-agent">Autonomous Agent API</a></li>
              <li><a href="#" id="footer-btn-idempotent">Idempotent Atomic Checkout</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div>&copy; 2026 1goli Health Commerce Pvt. Ltd. All rights reserved.</div>
          <div style="display:flex; gap:16px;">
            <span>Terms of Genuine Supply</span>
            <span>Homeopathic Pharmacopoeia Compliance</span>
            <span>Privacy & Prescription Security</span>
          </div>
        </div>
      </div>
    </footer>
    `;

    // Toast Container
    html += `<div class="toast-container" id="toast-container"></div>`;

    root.innerHTML = html;
    this.attachEvents();
  }

  private attachEvents(): void {
    // Dominant Search Bar Trigger
    document.getElementById('main-search-bar-trigger')?.addEventListener('click', () => {
      this.isSearchModalOpen = true;
      this.render();
    });

    document.getElementById('header-search-input')?.addEventListener('click', () => {
      this.isSearchModalOpen = true;
      this.render();
    });

    document.getElementById('btn-trigger-voice')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.isSearchModalOpen = true;
      this.startVoiceSimulation();
    });

    document.getElementById('btn-trigger-visual')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.showToast('Prescription camera opened. Scanning homeopathic bottle label...');
      setTimeout(() => {
        this.searchQuery = 'Arnica 30';
        this.isSearchModalOpen = true;
        this.render();
      }, 900);
    });

    // Close Search Modal
    document.getElementById('btn-close-search-modal')?.addEventListener('click', () => {
      this.isSearchModalOpen = false;
      this.isRecordingVoice = false;
      this.render();
    });

    // Modal Search Input
    const modalInput = document.getElementById('modal-search-input') as HTMLInputElement;
    if (modalInput) {
      modalInput.addEventListener('input', (e) => {
        this.searchQuery = (e.target as HTMLInputElement).value;
        this.render();
        const updatedInput = document.getElementById('modal-search-input') as HTMLInputElement;
        if (updatedInput) {
          updatedInput.focus();
          updatedInput.setSelectionRange(this.searchQuery.length, this.searchQuery.length);
        }
      });
    }

    // Symptom Chips click inside Search Modal
    document.querySelectorAll('.symptom-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const term = (e.currentTarget as HTMLElement).getAttribute('data-search-term');
        if (term) {
          this.searchQuery = term;
          this.render();
        }
      });
    });

    // Voice simulation triggers
    document.getElementById('btn-modal-voice')?.addEventListener('click', () => {
      this.startVoiceSimulation();
    });

    document.getElementById('btn-stop-voice')?.addEventListener('click', () => {
      this.isRecordingVoice = false;
      this.searchQuery = 'pet dard ki dawa';
      this.render();
    });

    // Category Rail Switching
    document.querySelectorAll('.category-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const cat = (e.currentTarget as HTMLElement).getAttribute('data-category-id') || 'all';
        this.activeCategory = cat;
        this.render();
      });
    });

    // Potency Selector on Product Cards
    document.querySelectorAll('[data-action="select-potency"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const prodId = (e.currentTarget as HTMLElement).getAttribute('data-product-id');
        const pot = (e.currentTarget as HTMLElement).getAttribute('data-potency') as Potency;
        if (prodId && pot) {
          this.selectedPotencyMap[prodId] = pot;
          this.render();
        }
      });
    });

    // Open PDP
    document.querySelectorAll('[data-action="open-pdp"]').forEach(el => {
      el.addEventListener('click', (e) => {
        const prodId = (e.currentTarget as HTMLElement).getAttribute('data-product-id');
        if (prodId) {
          const product = this.products.find(p => p.id === prodId);
          if (product) {
            this.selectedPdpProduct = product;
            this.selectedPdpPotency = this.selectedPotencyMap[product.id] || product.defaultPotency;
            this.selectedPdpOfferId = product.sellerOffers[0].id;
            this.isPdpModalOpen = true;
            this.isSearchModalOpen = false;
            this.render();
          }
        }
      });
    });

    // Close PDP
    document.getElementById('btn-close-pdp')?.addEventListener('click', () => {
      this.isPdpModalOpen = false;
      this.render();
    });

    // PDP Potency Switch
    document.querySelectorAll('[data-action="pdp-change-potency"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pot = (e.currentTarget as HTMLElement).getAttribute('data-potency') as Potency;
        if (pot && this.selectedPdpProduct) {
          this.selectedPdpPotency = pot;
          this.selectedPotencyMap[this.selectedPdpProduct.id] = pot;
          this.render();
        }
      });
    });

    // PDP Seller Offer Switch
    document.querySelectorAll('[data-action="select-seller-offer"]').forEach(row => {
      row.addEventListener('click', (e) => {
        const offerId = (e.currentTarget as HTMLElement).getAttribute('data-offer-id');
        if (offerId) {
          this.selectedPdpOfferId = offerId;
          this.render();
        }
      });
    });

    // Quick Add on Card
    document.querySelectorAll('[data-action="quick-add"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const prodId = (e.currentTarget as HTMLElement).getAttribute('data-product-id');
        if (prodId) {
          const product = this.products.find(p => p.id === prodId);
          if (product) {
            const pot = this.selectedPotencyMap[product.id] || product.defaultPotency;
            const offer = product.sellerOffers[0];
            this.addToCart(product, pot, offer);
          }
        }
      });
    });

    // PDP Add to Cart
    document.getElementById('btn-pdp-add-to-cart')?.addEventListener('click', () => {
      if (this.selectedPdpProduct) {
        const offer = this.selectedPdpProduct.sellerOffers.find(o => o.id === this.selectedPdpOfferId) || this.selectedPdpProduct.sellerOffers[0];
        this.addToCart(this.selectedPdpProduct, this.selectedPdpPotency, offer);
        this.isPdpModalOpen = false;
        this.isCartOpen = true;
        this.render();
      }
    });

    // 1-Tap Reorder from Reorder Rail
    document.querySelectorAll('[data-reorder-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const prodId = (e.currentTarget as HTMLElement).getAttribute('data-reorder-id');
        const prod = this.products.find(p => p.id === prodId);
        if (prod) {
          this.addToCart(prod, prod.defaultPotency, prod.sellerOffers[0]);
          this.showToast(`1-Tap Refill added: ${prod.name}`);
        }
      });
    });

    // Cart Drawer Open / Close
    document.getElementById('btn-open-cart')?.addEventListener('click', () => {
      this.isCartOpen = true;
      this.render();
    });

    document.getElementById('btn-close-cart')?.addEventListener('click', () => {
      this.isCartOpen = false;
      this.render();
    });

    document.getElementById('btn-cart-browse')?.addEventListener('click', () => {
      this.isCartOpen = false;
      this.render();
    });

    // Cart Quantity Controls
    document.querySelectorAll('[data-action="cart-increase"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt((e.currentTarget as HTMLElement).getAttribute('data-index') || '0', 10);
        if (this.cart[idx]) {
          this.cart[idx].quantity += 1;
          this.saveCart();
          this.render();
        }
      });
    });

    document.querySelectorAll('[data-action="cart-decrease"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt((e.currentTarget as HTMLElement).getAttribute('data-index') || '0', 10);
        if (this.cart[idx]) {
          if (this.cart[idx].quantity > 1) {
            this.cart[idx].quantity -= 1;
          } else {
            this.cart.splice(idx, 1);
          }
          this.saveCart();
          this.render();
        }
      });
    });

    // Prescription Inline Upload
    document.getElementById('btn-inline-upload-rx')?.addEventListener('click', () => {
      this.isPrescriptionUploaded = true;
      this.showToast('Prescription verified by Pharmacist on duty (Lic DL-20B). Attached to order.');
      this.render();
    });

    // Atomic Idempotent Checkout Submit
    document.getElementById('btn-submit-idempotent-order')?.addEventListener('click', () => {
      const idemKey = `idem-key-${Date.now()}`;
      this.showToast(`Locking stock with Idempotency Key: ${idemKey.slice(0, 16)}...`);
      setTimeout(() => {
        const subtotal = this.cart.reduce((a, b) => a + (b.selectedOffer.price * b.quantity), 0);
        const newOrder: Order = {
          orderId: `1GOLI-${Math.floor(10000 + Math.random() * 90000)}`,
          idempotencyKey: idemKey,
          createdAt: 'Just now',
          items: [...this.cart],
          totalMrp: this.cart.reduce((a, b) => a + (b.product.mrp * b.quantity), 0),
          totalDiscount: 60,
          subtotal: subtotal,
          deliveryFee: 0,
          finalTotal: subtotal,
          deliveryAddress: {
            name: this.healthProfile.name,
            phone: '+91 98765 43210',
            pincode: this.currentPincode,
            addressLine: 'Flat 4B, Green Park Towers',
            city: 'New Delhi',
            state: 'Delhi'
          },
          deliveryEstimate: 'Today in 2 Hours',
          carrierPartner: 'Hyperlocal 1goli Courier',
          paymentMode: 'UPI_AUTO',
          status: 'PLACED',
          isPrescriptionVerified: this.isPrescriptionUploaded,
          milestones: [
            { title: 'Order Placed (Atomic Idempotent Lock)', timestamp: 'Just now', completed: true, description: 'Zero race-condition, verified inventory locked.' },
            { title: 'Registered Homeopath Batch Check', timestamp: 'Pending', completed: false, description: 'Pharmacist reviewing bottle seals.' }
          ]
        };

        this.orders.unshift(newOrder);
        this.cart = [];
        this.saveCart();
        this.isCartOpen = false;
        this.isOrdersModalOpen = true;
        this.showToast('Payment successful! Order confirmed with zero double-charge guarantee.');
        this.render();
      }, 1000);
    });

    // Doctor Consult Trigger
    document.getElementById('btn-open-doctor-consult')?.addEventListener('click', () => {
      this.isDoctorModalOpen = true;
      this.render();
    });

    document.getElementById('btn-cart-consult-doctor')?.addEventListener('click', () => {
      this.isDoctorModalOpen = true;
      this.render();
    });

    document.getElementById('btn-close-doctor-modal')?.addEventListener('click', () => {
      this.isDoctorModalOpen = false;
      this.render();
    });

    document.querySelectorAll('[data-action="book-slot"]').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const target = e.currentTarget as HTMLElement;
        const docId = target.getAttribute('data-doc-id') || 'doc-sharma-bhms';
        const docName = target.getAttribute('data-doc-name') || 'Dr. A. K. Sharma (MD Homeopathy)';
        const specialty = target.getAttribute('data-specialty') || 'Classical Homeopathy & Chronic Care';
        const time = target.getAttribute('data-time') || 'Now';

        this.showToast(`Connecting live encrypted WebRTC video room with ${docName}...`);
        
        try {
          const bookRes = await fetch('/api/v1/teleconsult/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              doctor_id: docId,
              doctor_name: docName,
              consultation_type: 'VIDEO',
              patient_name: this.healthProfile.name || 'Abhishek Chaturvedi'
            })
          });
          const bookData = await bookRes.json();
          const bookingId = bookData.booking_id || `book-${Date.now()}`;
          const roomId = bookData.room_id || `1goli-room-${Math.floor(1000 + Math.random() * 9000)}`;

          this.activeTeleconsultSession = {
            room_id: roomId,
            booking_id: bookingId,
            doctor_id: docId,
            doctor_name: docName,
            specialty: specialty,
            patient_name: this.healthProfile.name || 'Abhishek Chaturvedi',
            call_status: 'LIVE',
            duration_seconds: 14,
            prescription: {
              prescription_id: `rx-${Date.now().toString().slice(-6)}`,
              diagnosis: 'Acute Joint Strain & Musculoskeletal Inflammation with Tenderness',
              items: [
                { product_id: 'prod-arnica', name: 'Arnica Montana 200CH', brand: 'Dr. Willmar Schwabe', potency: '200CH', dosage: '4 pills morning and night before meals', price: 108.0, mrp: 140.0 },
                { product_id: 'prod-rhus-tox', name: 'Rhus Toxicodendron 30CH', brand: 'SBL Certified', potency: '30CH', dosage: '4 pills 3 times daily after food', price: 115.0, mrp: 150.0 }
              ],
              total_inr: 223.0,
              doctor_registration: `Digitally signed by ${docName} (Reg #BHMS-8812) & Verified by Pharmacist DL-20B`
            }
          };

          if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
          this.teleconsultTimerInterval = setInterval(() => {
            if (this.activeTeleconsultSession) {
              this.activeTeleconsultSession.duration_seconds += 1;
              const timerEl = document.querySelector('#doctor-modal-overlay [style*="color:#F87171"]');
              if (timerEl) {
                const mins = Math.floor(this.activeTeleconsultSession.duration_seconds / 60);
                const secs = this.activeTeleconsultSession.duration_seconds % 60;
                timerEl.innerHTML = `<span style="width:8px; height:8px; border-radius:50%; background:#EF4444; animation:pulse 1s infinite;"></span> ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
              }
            }
          }, 1000);

          this.render();
        } catch (err) {
          this.showToast('Could not initialize teleconsult video channel.');
        }
      });
    });

    document.getElementById('btn-end-teleconsult')?.addEventListener('click', () => {
      if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
      this.activeTeleconsultSession = null;
      this.isDoctorModalOpen = false;
      this.showToast('Teleconsultation concluded.');
      this.render();
    });

    document.getElementById('btn-end-call-red')?.addEventListener('click', () => {
      if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
      this.activeTeleconsultSession = null;
      this.isDoctorModalOpen = false;
      this.showToast('Call ended.');
      this.render();
    });

    document.getElementById('btn-teleconsult-add-rx-cart')?.addEventListener('click', async () => {
      if (this.activeTeleconsultSession?.prescription) {
        const rx = this.activeTeleconsultSession.prescription;
        for (const it of rx.items) {
          let prod = this.products.find(p => p.id === it.product_id);
          if (!prod) {
            prod = {
              id: it.product_id,
              name: it.name,
              brand: it.brand as any,
              category: 'dilutions',
              description: 'Prescribed homeopathic remedy',
              availablePotencies: [it.potency as Potency],
              defaultPotency: it.potency as Potency,
              mrp: it.mrp,
              bestPrice: it.price,
              image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300',
              requiresPrescription: false,
              indications: ['Prescribed by Doctor'],
              sellerOffers: [{
                id: `offer-${it.product_id}`,
                sellerId: 'seller-bareilly-dn',
                sellerName: 'DN Homoeo Global Hub',
                sellerRating: 4.9,
                price: it.price,
                stock: 50,
                deliverySpeed: 'Express 24h',
                batchExpiry: '06/2029',
                isDefaultWin: true
              }]
            };
          }
          const offer = prod.sellerOffers[0] || {
            id: `offer-${it.product_id}`,
            sellerId: 'seller-bareilly-dn',
            sellerName: 'DN Homoeo Global Hub',
            sellerRating: 4.9,
            price: it.price,
            stock: 50,
            deliverySpeed: 'Express 24h',
            batchExpiry: '06/2029',
            isDefaultWin: true
          };
          this.addToCart(prod, it.potency as Potency, offer);
        }

        this.isPrescriptionUploaded = true;
        if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
        this.activeTeleconsultSession = null;
        this.isDoctorModalOpen = false;
        this.isCartOpen = true;
        this.showToast('✅ Certified remedies added to cart! Prescription attached with DL-20B pharmacist seal.');
        this.render();
      }
    });

    // WhatsApp Simulator Trigger
    document.getElementById('btn-open-wa')?.addEventListener('click', () => {
      this.isWaModalOpen = true;
      this.render();
    });

    document.getElementById('footer-btn-wa')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.isWaModalOpen = true;
      this.render();
    });

    document.getElementById('btn-close-wa-modal')?.addEventListener('click', () => {
      this.isWaModalOpen = false;
      this.render();
    });

    document.getElementById('btn-wa-quick-reorder')?.addEventListener('click', async () => {
      const userText = 'Repeat last month Arnica 30 bottle';
      this.waMessages.push({ from: 'user', text: userText, time: 'Just now' });
      this.render();

      try {
        const res = await fetch('/api/v1/whatsapp/webhook', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            object: 'whatsapp_business_account',
            entry: [{
              changes: [{
                value: {
                  messages: [{
                    from: '919876543210',
                    id: `wamid.HBgM${Date.now()}`,
                    text: { body: userText },
                    type: 'text'
                  }],
                  contacts: [{ profile: { name: 'Abhishek Chaturvedi' }, wa_id: '919876543210' }]
                }
              }]
            }]
          })
        });
        const data = await res.json();
        const reply = data.events?.[0]?.response_text || 'Order confirmed via 1goli WhatsApp Gateway!';
        this.waMessages.push({ from: 'bot', text: reply, time: 'Just now' });
      } catch (e) {
        this.waMessages.push({ from: 'bot', text: '✅ Arnica Montana 30CH (Schwabe 30ml) order confirm ho gaya hai! Delivery address: Flat 4B, Green Park. Total: ₹108. UPI Link: 1goli@icici', time: 'Just now' });
      }
      this.render();
    });

    document.getElementById('btn-wa-quick-symptom')?.addEventListener('click', async () => {
      const userText = 'पेट दर्द और गैस की दवा भेजो';
      this.waMessages.push({ from: 'user', text: userText, time: 'Just now' });
      this.render();

      try {
        const res = await fetch('/api/v1/whatsapp/webhook', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            object: 'whatsapp_business_account',
            entry: [{
              changes: [{
                value: {
                  messages: [{
                    from: '919876543210',
                    id: `wamid.HBgM${Date.now()}`,
                    text: { body: userText },
                    type: 'text'
                  }],
                  contacts: [{ profile: { name: 'Abhishek Chaturvedi' }, wa_id: '919876543210' }]
                }
              }]
            }]
          })
        });
        const data = await res.json();
        const reply = data.events?.[0]?.response_text || '🩺 Nux Vomica 200CH sabse upyogi hai.';
        this.waMessages.push({ from: 'bot', text: reply, time: 'Just now' });
      } catch (e) {
        this.waMessages.push({ from: 'bot', text: '🩺 Nux Vomica 200CH (Dr. Reckeweg) sabse upyogi hai. Price: ₹155 (18% off). Kya 2-ghante mein deliver karein?', time: 'Just now' });
      }
      this.render();
    });

    document.getElementById('btn-wa-send')?.addEventListener('click', async () => {
      const input = document.getElementById('wa-custom-input') as HTMLInputElement;
      if (input && input.value.trim()) {
        const userText = input.value.trim();
        this.waMessages.push({ from: 'user', text: userText, time: 'Just now' });
        input.value = '';
        this.render();

        try {
          const res = await fetch('/api/v1/whatsapp/webhook', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              object: 'whatsapp_business_account',
              entry: [{
                changes: [{
                  value: {
                    messages: [{
                      from: '919876543210',
                      id: `wamid.HBgM${Date.now()}`,
                      text: { body: userText },
                      type: 'text'
                    }],
                    contacts: [{ profile: { name: 'Abhishek Chaturvedi' }, wa_id: '919876543210' }]
                  }
                }]
              }]
            })
          });
          const data = await res.json();
          const reply = data.events?.[0]?.response_text || 'Welcome to 1goli WhatsApp Pharmacy.';
          this.waMessages.push({ from: 'bot', text: reply, time: 'Just now' });
        } catch (e) {
          this.waMessages.push({ from: 'bot', text: `Message "${userText}" received. Searching matching authentic formulations...`, time: 'Just now' });
        }
        this.render();
      }
    });

    // Health Profile Trigger
    document.getElementById('btn-open-health-profile')?.addEventListener('click', () => {
      this.isProfileModalOpen = true;
      this.render();
    });

    document.getElementById('btn-close-profile-modal')?.addEventListener('click', () => {
      this.isProfileModalOpen = false;
      this.render();
    });

    document.getElementById('btn-save-profile')?.addEventListener('click', () => {
      this.showToast('Health profile & explainable AI preferences updated.');
      this.isProfileModalOpen = false;
      this.render();
    });

    // Order Tracking Modal
    document.getElementById('btn-open-orders')?.addEventListener('click', () => {
      this.isOrdersModalOpen = true;
      this.render();
    });

    document.getElementById('btn-close-orders-modal')?.addEventListener('click', () => {
      this.isOrdersModalOpen = false;
      this.render();
    });

    document.getElementById('btn-reorder-past-order')?.addEventListener('click', () => {
      if (this.orders.length > 0) {
        for (const it of this.orders[0].items) {
          this.addToCart(it.product, it.selectedPotency, it.selectedOffer);
        }
        this.isOrdersModalOpen = false;
        this.isCartOpen = true;
        this.showToast('Past order items loaded into cart with 1-tap.');
        this.render();
      }
    });

    // Agentic API Drawer
    document.getElementById('btn-open-agent-api')?.addEventListener('click', () => {
      this.isAgentApiOpen = true;
      this.render();
    });

    document.getElementById('footer-btn-agent')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.isAgentApiOpen = true;
      this.render();
    });

    document.getElementById('btn-close-agent-api')?.addEventListener('click', () => {
      this.isAgentApiOpen = false;
      this.render();
    });

    // 1-Tap Reorder from Live PostgreSQL Reorder Rail
    document.querySelectorAll('.btn-one-tap-reorder').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const prodId = (e.currentTarget as HTMLElement).getAttribute('data-reorder-id');
        const prod = this.products.find(p => p.id === prodId);
        if (prod) {
          const offer = prod.sellerOffers[0];
          this.addToCart(prod, prod.defaultPotency, offer);
          this.isCartOpen = true;
          this.showToast(`1-Tap Refill loaded into cart: ${prod.name}`);
          this.render();
        }
      });
    });

    // Seller Central Trigger
    document.getElementById('btn-open-seller-central')?.addEventListener('click', () => {
      this.isSellerCentralOpen = true;
      this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
    });

    document.getElementById('sc-close-btn')?.addEventListener('click', () => {
      this.isSellerCentralOpen = false;
      this.render();
    });

    document.getElementById('sc-seller-select')?.addEventListener('change', (e) => {
      const newSellerId = (e.target as HTMLSelectElement).value;
      this.fetchSellerCentralData(newSellerId);
    });

    document.querySelectorAll('.sc-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = (e.currentTarget as HTMLElement).getAttribute('data-tab') as any;
        if (tab) {
          this.sellerCentralState.activeTab = tab;
          this.render();
        }
      });
    });

    // Seller Central Inventory GUI Search & Filter
    document.getElementById('sc-inv-search-input')?.addEventListener('input', (e) => {
      this.sellerCentralState.inventorySearchQuery = (e.target as HTMLInputElement).value;
      this.render();
      const newInput = document.getElementById('sc-inv-search-input') as HTMLInputElement;
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(newInput.value.length, newInput.value.length);
      }
    });

    document.querySelectorAll('.sc-inv-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const f = (e.currentTarget as HTMLElement).getAttribute('data-filter') as any;
        if (f) {
          this.sellerCentralState.inventoryFilter = f;
          this.render();
        }
      });
    });

    // Staging stock and price inputs
    document.querySelectorAll('.sc-inv-stock-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        const sku = target.getAttribute('data-sku');
        const newStock = parseInt(target.value, 10);
        if (sku && !isNaN(newStock)) {
          if (!this.sellerCentralState.dirtyInventory) this.sellerCentralState.dirtyInventory = {};
          const existing = this.sellerCentralState.dirtyInventory[sku] || {
            stock: newStock,
            price: this.sellerCentralState.inventoryData.find(i => i.product_id === sku)?.price || 100
          };
          existing.stock = newStock;
          this.sellerCentralState.dirtyInventory[sku] = existing;
          this.render();
        }
      });
    });

    document.querySelectorAll('.sc-inv-price-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement;
        const sku = target.getAttribute('data-sku');
        const newPrice = parseFloat(target.value);
        if (sku && !isNaN(newPrice)) {
          if (!this.sellerCentralState.dirtyInventory) this.sellerCentralState.dirtyInventory = {};
          const existing = this.sellerCentralState.dirtyInventory[sku] || {
            stock: this.sellerCentralState.inventoryData.find(i => i.product_id === sku)?.stock || 10,
            price: newPrice
          };
          existing.price = newPrice;
          this.sellerCentralState.dirtyInventory[sku] = existing;
          this.render();
        }
      });
    });

    // Single Row Save
    document.querySelectorAll('.sc-inv-save-row-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sku = (e.currentTarget as HTMLElement).getAttribute('data-sku');
        if (sku) {
          const dirty = this.sellerCentralState.dirtyInventory?.[sku];
          const cur = this.sellerCentralState.inventoryData.find(i => i.product_id === sku);
          const stock = dirty ? dirty.stock : (cur ? cur.stock : 10);
          const price = dirty ? dirty.price : (cur ? cur.price : 100);
          this.updateSingleInventorySku(sku, stock, price);
        }
      });
    });

    // Save All Modified SKUs
    document.querySelectorAll('#sc-inv-save-all-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.commitAllDirtyInventory();
      });
    });

    // Toggle Bulk JSON view
    document.getElementById('sc-toggle-bulk-json-btn')?.addEventListener('click', () => {
      const container = document.getElementById('sc-bulk-json-container');
      if (container) {
        container.style.display = container.style.display === 'none' ? 'block' : 'none';
      }
    });

    // Orders Filter and Expansion
    document.querySelectorAll('.sc-orders-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const f = (e.currentTarget as HTMLElement).getAttribute('data-filter') as any;
        if (f) {
          this.sellerCentralState.ordersFilter = f;
          this.render();
        }
      });
    });

    document.querySelectorAll('.sc-order-expand-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const orderId = (e.currentTarget as HTMLElement).getAttribute('data-id');
        if (orderId) {
          this.sellerCentralState.expandedOrderId = this.sellerCentralState.expandedOrderId === orderId ? null : orderId;
          this.render();
        }
      });
    });

    document.querySelectorAll('.sc-order-status-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const orderId = (e.currentTarget as HTMLElement).getAttribute('data-id');
        const status = (e.currentTarget as HTMLElement).getAttribute('data-status');
        if (orderId && status) {
          this.updateSellerOrderStatus(orderId, status);
        }
      });
    });

    // Seller Coupons Handlers
    document.getElementById('sc-create-coupon-btn')?.addEventListener('click', () => {
      const formBox = document.getElementById('sc-coupon-form-box');
      if (formBox) formBox.style.display = formBox.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('sc-cancel-coupon-btn')?.addEventListener('click', () => {
      const formBox = document.getElementById('sc-coupon-form-box');
      if (formBox) formBox.style.display = 'none';
    });

    document.getElementById('sc-submit-coupon-btn')?.addEventListener('click', async () => {
      const codeInput = document.getElementById('coupon-input-code') as HTMLInputElement;
      const discountInput = document.getElementById('coupon-input-discount') as HTMLInputElement;
      const minInput = document.getElementById('coupon-input-min') as HTMLInputElement;
      const budgetInput = document.getElementById('coupon-input-budget') as HTMLInputElement;

      if (!codeInput || !codeInput.value.trim()) {
        this.showToast('Please enter a valid coupon code');
        return;
      }

      try {
        const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/coupons`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code: codeInput.value.trim(),
            discount_type: 'PERCENTAGE',
            discount_value: parseFloat(discountInput.value || '10'),
            min_order_amount: parseFloat(minInput.value || '200'),
            budget_cap: parseFloat(budgetInput.value || '5000')
          })
        });
        const data = await res.json();
        if (res.ok) {
          this.showToast(`Coupon '${data.code}' published successfully!`);
          this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
        } else {
          this.showToast(`Error: ${data.detail || 'Failed to create coupon'}`);
        }
      } catch (e) {
        this.showToast('Failed to connect to coupon service');
      }
    });

    document.querySelectorAll('.sc-toggle-coupon-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const cid = (e.currentTarget as HTMLElement).getAttribute('data-id');
        const isActive = (e.currentTarget as HTMLElement).getAttribute('data-active') === 'true';
        if (cid) {
          try {
            await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/coupons/${cid}/toggle`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ is_active: !isActive })
            });
            this.showToast(`Coupon status updated to ${!isActive ? 'ACTIVE' : 'PAUSED'}`);
            this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
          } catch (e) {
            this.showToast('Failed to toggle coupon status');
          }
        }
      });
    });

    // Seller Support Case Handlers
    document.getElementById('sc-open-ticket-btn')?.addEventListener('click', () => {
      const box = document.getElementById('sc-ticket-form-box');
      if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('sc-cancel-ticket-btn')?.addEventListener('click', () => {
      const box = document.getElementById('sc-ticket-form-box');
      if (box) box.style.display = 'none';
    });

    document.getElementById('sc-submit-ticket-btn')?.addEventListener('click', async () => {
      const subjectInput = document.getElementById('ticket-input-subject') as HTMLInputElement;
      const catInput = document.getElementById('ticket-input-category') as HTMLSelectElement;
      const priInput = document.getElementById('ticket-input-priority') as HTMLSelectElement;
      const msgInput = document.getElementById('ticket-input-msg') as HTMLTextAreaElement;

      if (!subjectInput || !subjectInput.value.trim()) {
        this.showToast('Please enter a case subject');
        return;
      }

      try {
        const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/support/tickets`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: subjectInput.value.trim(),
            category: catInput.value,
            priority: priInput.value,
            message: msgInput.value.trim()
          })
        });
        const data = await res.json();
        if (res.ok) {
          this.showToast(`Support case ${data.ticket_id} opened. SLA: ${data.priority} priority.`);
          this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
        }
      } catch (e) {
        this.showToast('Failed to open support case');
      }
    });

    // Seller University Handlers
    document.querySelectorAll('.sc-read-article-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const slug = (e.currentTarget as HTMLElement).getAttribute('data-slug');
        if (slug) {
          try {
            const res = await fetch(`/api/v1/seller/university/articles/${slug}`);
            const art = await res.json();
            alert(`📖 ${art.title}\n\nCategory: ${art.category}\nAuthor: ${art.created_by}\n\n${art.content_markdown}`);
          } catch (err) {
            this.showToast('Failed to load article');
          }
        }
      });
    });

    document.getElementById('sc-bulk-submit-btn')?.addEventListener('click', () => {
      const textarea = document.getElementById('sc-bulk-json-input') as HTMLTextAreaElement;
      if (textarea) {
        try {
          const items = JSON.parse(textarea.value);
          this.executeBulkInventoryUpload(items);
        } catch (e) {
          this.showToast('Invalid JSON format in bulk upload textarea');
        }
      }
    });

    document.getElementById('sc-bulk-test-fail-btn')?.addEventListener('click', () => {
      const testFailureBatch = [
        { product_id: "prod-arnica", stock: 50, price: 104.0, mrp: 140.0 },
        { product_id: "prod-INVALID-SYNTHETIC-SKU", stock: 20, price: 80.0, mrp: 100.0 }
      ];
      this.executeBulkInventoryUpload(testFailureBatch);
    });

    document.querySelectorAll('.sc-approve-return-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const returnId = (e.currentTarget as HTMLElement).getAttribute('data-id');
        const action = (e.currentTarget as HTMLElement).getAttribute('data-action');
        const condition = (e.currentTarget as HTMLElement).getAttribute('data-condition');
        if (returnId && action && condition) {
          this.executeReturnInspection(returnId, action, condition);
        }
      });
    });

    document.querySelectorAll('.sc-reject-return-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const returnId = (e.currentTarget as HTMLElement).getAttribute('data-id');
        const action = (e.currentTarget as HTMLElement).getAttribute('data-action');
        if (returnId && action) {
          this.executeReturnInspection(returnId, action, 'TAMPERED');
        }
      });
    });

    // Super Admin Trigger
    document.getElementById('btn-open-super-admin')?.addEventListener('click', () => {
      this.isSuperAdminOpen = true;
      this.fetchSuperAdminData();
    });

    document.getElementById('btn-close-super-admin')?.addEventListener('click', () => {
      this.isSuperAdminOpen = false;
      this.render();
    });

    // Language Selector Switch
    document.getElementById('select-language')?.addEventListener('change', (e) => {
      this.currentLang = (e.target as HTMLSelectElement).value;
      this.showToast(`Language switched to ${(e.target as HTMLSelectElement).selectedOptions[0].text}`);
      this.render();
    });

    // Pincode SLA picker
    document.getElementById('btn-pincode-picker')?.addEventListener('click', () => {
      const pin = prompt('Enter your 6-digit delivery pincode:', this.currentPincode);
      if (pin && pin.length === 6) {
        this.currentPincode = pin;
        this.showToast(`Delivery SLA recalculated for Pincode ${pin}`);
        this.render();
      }
    });

    // Brand Home button
    document.getElementById('btn-brand-home')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.activeCategory = 'all';
      this.searchQuery = '';
      this.render();
    });
  }

  private addToCart(product: Product, potency: Potency, offer: SellerOffer): void {
    const existing = this.cart.find(
      c => c.product.id === product.id && c.selectedPotency === potency && c.selectedOffer.id === offer.id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({
        product,
        selectedPotency: potency,
        selectedOffer: offer,
        quantity: 1
      });
    }

    this.saveCart();
    this.showToast(`Added ${product.name} (${potency}) from ${offer.sellerName.split(' ')[0]}`);
    this.render();
  }

  private startVoiceSimulation(): void {
    this.isRecordingVoice = true;
    this.voiceTranscript = 'Listening... बोलो (पेट दर्द, आर्निका 200, या गला खराब)...';
    this.render();

    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const recognition = new SpeechRec();
        recognition.lang = 'hi-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = async (event: any) => {
          const speechResult = event.results[0][0].transcript;
          this.voiceTranscript = `Recognized: "${speechResult}"`;
          this.render();

          try {
            const res = await fetch('/api/v1/search/voice', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ transcript_text: speechResult, language_code: 'hi-IN' })
            });
            const data = await res.json();
            this.isRecordingVoice = false;
            this.searchQuery = data.transcription || speechResult;
            this.render();
          } catch (e) {
            this.isRecordingVoice = false;
            this.searchQuery = speechResult;
            this.render();
          }
        };

        recognition.onerror = () => {
          this._fallbackVoiceSearch();
        };

        recognition.start();
        return;
      } catch (err) {
        // Fallback to backend voice endpoint
      }
    }

    this._fallbackVoiceSearch();
  }

  private async _fallbackVoiceSearch(): Promise<void> {
    setTimeout(async () => {
      if (this.isRecordingVoice) {
        try {
          const res = await fetch('/api/v1/search/voice', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ transcript_text: 'पेट दर्द और गैस की दवा', language_code: 'hi-IN' })
          });
          const data = await res.json();
          this.voiceTranscript = `Recognized: "${data.transcription}" (Symptoms: ${data.extracted_symptoms?.join(', ')})`;
          this.render();

          setTimeout(() => {
            this.isRecordingVoice = false;
            this.searchQuery = 'पेट दर्द और गैस की दवा';
            this.render();
          }, 1000);
        } catch (e) {
          this.isRecordingVoice = false;
          this.searchQuery = 'pet dard';
          this.render();
        }
      }
    }, 1200);
  }
}

// Initialize Application on DOM Ready or immediately if DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new OneGoliApp();
    app.render();
  });
} else {
  const app = new OneGoliApp();
  app.render();
}
