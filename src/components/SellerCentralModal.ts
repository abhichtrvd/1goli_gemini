/**
 * 1goli Ecommerce — Amazon Seller Central Portal Modal
 * Provides comprehensive self-serve management views:
 * 1. Executive Analytics Dashboard & Sales Trends
 * 2. Account Health & Performance Scorecard
 * 3. Dedicated Incoming Orders Queue with Expandable Item Breakdown & AWB Tracking
 * 4. Master Catalog Inventory GUI Table with Editable Inputs & Save Actions
 * 5. Returns & Reverse Logistics Queue with Restocking & Payout Clawback
 * 6. Disbursements & Settlement Statements with Clawback Ledger
 * 7. Promotional Coupon Manager
 * 8. Seller Support & Escalations Helpdesk
 * 9. Seller University & Compliance Hub
 */

export interface SellerCentralState {
  activeSellerId: string;
  activeTab: 'dashboard' | 'health' | 'orders' | 'inventory' | 'returns' | 'settlements' | 'coupons' | 'support' | 'university' | 'bulk';
  dashboardData: any | null;
  healthData: any | null;
  ordersData: any[];
  inventoryData: any[];
  returnsData: any[];
  settlementsData: any[];
  couponsData?: any[];
  supportData?: any[];
  universityData?: any[];
  bulkInputText: string;
  bulkReport: any | null;
  inventorySearchQuery?: string;
  inventoryFilter?: 'ALL' | 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
  ordersFilter?: 'ALL' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';
  expandedOrderId?: string | null;
  dirtyInventory?: Record<string, { stock: number; price: number }>;
  isLoading: boolean;
  errorMessage: string | null;
}

export function renderSellerCentralModal(
  isOpen: boolean,
  state: SellerCentralState,
  onClose: () => void,
  onSelectSeller: (sellerId: string) => void,
  onSelectTab: (tab: any) => void,
  onInspectReturn: (returnId: string, action: string, condition: string) => void,
  onSubmitBulk: (items: any[]) => void
): string {
  if (!isOpen) return '';

  const { 
    activeSellerId, 
    activeTab, 
    dashboardData, 
    healthData, 
    ordersData = [], 
    inventoryData = [], 
    returnsData = [], 
    settlementsData = [], 
    couponsData = [], 
    supportData = [], 
    universityData = [], 
    bulkReport, 
    isLoading,
    inventorySearchQuery = '',
    inventoryFilter = 'ALL',
    ordersFilter = 'ALL',
    expandedOrderId = null,
    dirtyInventory = {}
  } = state;

  return `
    <div class="modal-backdrop" id="seller-central-backdrop">
      <div class="modal-container" style="background: #FFFFFF; width: 100%; max-width: 1200px; max-height: 92vh; border-radius: 16px; box-shadow: 0 25px 60px rgba(0,0,0,0.35); display: flex; flex-direction: column; overflow: hidden; border: 1px solid #CBD5E1; animation: modalSlideUp 0.25s ease-out; z-index: 100000;">
        
        <!-- Header Strip -->
        <div style="background: #0C2D27; padding: 16px 24px; color: #FFFFFF; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1A6B54;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="background: #1A6B54; width: 42px; height: 42px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 4px 10px rgba(0,0,0,0.2);">📦</div>
            <div>
              <div style="font-size: 18px; font-weight: 800; letter-spacing: -0.02em; display: flex; align-items: center; gap: 10px;">
                1goli Seller Central 
                <span style="background: rgba(255,255,255,0.15); font-size: 11px; padding: 2px 8px; border-radius: 20px; font-weight: 600;">Amazon-Grade Merchant Portal</span>
              </div>
              <div style="font-size: 12px; color: #A2C4BA; margin-top: 2px;">Self-Serve Inventory GUI, Incoming Orders, Account Health & Settlement Ledger</div>
            </div>
          </div>

          <!-- Active Seller Selector -->
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="display: flex; flex-direction: column; align-items: flex-end;">
              <span style="font-size: 10px; color: #A2C4BA; text-transform: uppercase; font-weight: 700; letter-spacing: 0.05em;">Active Merchant Hub</span>
              <select id="sc-seller-select" style="background: #16463C; color: #FFFFFF; border: 1px solid #2C7A65; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; outline: none;">
                <option value="seller-bareilly-dn" ${activeSellerId === 'seller-bareilly-dn' ? 'selected' : ''}>DN Homoeo Global Hub (Bareilly - UP)</option>
                <option value="seller-apex" ${activeSellerId === 'seller-apex' ? 'selected' : ''}>Apex Homoeo Central (Platform Depot)</option>
                <option value="seller-shanti-express" ${activeSellerId === 'seller-shanti-express' ? 'selected' : ''}>Shanti Medicos Express (Delhi)</option>
                <option value="seller-reckeweg-direct" ${activeSellerId === 'seller-reckeweg-direct' ? 'selected' : ''}>Dr. Reckeweg Official Brand Depot</option>
                <option value="seller-sbl-depot" ${activeSellerId === 'seller-sbl-depot' ? 'selected' : ''}>SBL Certified Distribution Hub</option>
              </select>
            </div>
            <button id="sc-close-btn" class="modal-close-btn" aria-label="Close">✕</button>
          </div>
        </div>

        <!-- Navigation Tabs Bar -->
        <div style="background: #F8FAFC; padding: 0 20px; border-bottom: 1px solid #E2E8F0; display: flex; gap: 4px; overflow-x: auto;">
          <button class="sc-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}" data-tab="dashboard" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'dashboard' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'dashboard' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'dashboard' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'dashboard' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'dashboard' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            📊 Dashboard
          </button>
          <button class="sc-tab-btn ${activeTab === 'orders' ? 'active' : ''}" data-tab="orders" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'orders' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'orders' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'orders' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'orders' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'orders' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            📦 Received Orders
            <span style="background:#2563EB; color:#FFF; font-size:10px; padding:1px 6px; border-radius:10px; font-weight:800;">${ordersData.length}</span>
          </button>
          <button class="sc-tab-btn ${activeTab === 'inventory' ? 'active' : ''}" data-tab="inventory" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'inventory' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'inventory' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'inventory' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'inventory' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'inventory' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            📑 Inventory (GUI)
            <span style="background:#0F8A5F; color:#FFF; font-size:10px; padding:1px 6px; border-radius:10px; font-weight:800;">${inventoryData.length}</span>
          </button>
          <button class="sc-tab-btn ${activeTab === 'health' ? 'active' : ''}" data-tab="health" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'health' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'health' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'health' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'health' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'health' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            🛡️ Account Health
            ${healthData && healthData.needs_admin_review ? '<span style="background:#DC2626; color:#FFF; font-size:9px; padding:1px 4px; border-radius:10px;">REVIEW</span>' : ''}
          </button>
          <button class="sc-tab-btn ${activeTab === 'returns' ? 'active' : ''}" data-tab="returns" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'returns' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'returns' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'returns' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'returns' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'returns' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            🔄 Returns
            <span style="background:#E2E8F0; color:#475569; font-size:10px; padding:1px 6px; border-radius:10px; font-weight:700;">${returnsData.length}</span>
          </button>
          <button class="sc-tab-btn ${activeTab === 'settlements' ? 'active' : ''}" data-tab="settlements" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'settlements' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'settlements' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'settlements' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'settlements' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'settlements' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            💰 Disbursements & Ledger
          </button>
          <button class="sc-tab-btn ${activeTab === 'coupons' ? 'active' : ''}" data-tab="coupons" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'coupons' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'coupons' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'coupons' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'coupons' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'coupons' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            🏷️ Coupons
          </button>
          <button class="sc-tab-btn ${activeTab === 'support' ? 'active' : ''}" data-tab="support" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'support' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'support' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'support' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'support' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'support' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            🎫 Support Desk
          </button>
          <button class="sc-tab-btn ${activeTab === 'university' ? 'active' : ''}" data-tab="university" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === 'university' ? '#FFFFFF' : 'transparent'}; color: ${activeTab === 'university' ? '#0C2D27' : '#64748B'}; border-top: ${activeTab === 'university' ? '3px solid #1A6B54' : '3px solid transparent'}; border-left: 1px solid ${activeTab === 'university' ? '#E2E8F0' : 'transparent'}; border-right: 1px solid ${activeTab === 'university' ? '#E2E8F0' : 'transparent'}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            🎓 University
          </button>
        </div>

        <!-- Tab Body Content -->
        <div style="padding: 24px; overflow-y: auto; flex: 1; background: #FAFBFB;">
          ${isLoading ? `
            <div style="text-align: center; padding: 60px 0; color: #5A756D;">
              <div style="font-size: 32px; animation: spin 1s linear infinite; display: inline-block;">⏳</div>
              <div style="margin-top: 14px; font-weight: 600; font-size: 15px;">Loading Seller Central telemetry...</div>
            </div>
          ` : ''}

          ${!isLoading && activeTab === 'dashboard' ? renderDashboardTab(dashboardData) : ''}
          ${!isLoading && activeTab === 'orders' ? renderOrdersTab(ordersData, ordersFilter, expandedOrderId) : ''}
          ${!isLoading && activeTab === 'inventory' ? renderInventoryTab(inventoryData, dirtyInventory, inventorySearchQuery, inventoryFilter, bulkReport) : ''}
          ${!isLoading && activeTab === 'health' ? renderHealthTab(healthData) : ''}
          ${!isLoading && activeTab === 'returns' ? renderReturnsTab(returnsData) : ''}
          ${!isLoading && activeTab === 'settlements' ? renderSettlementsTab(settlementsData) : ''}
          ${!isLoading && activeTab === 'coupons' ? renderCouponsTab(couponsData, activeSellerId) : ''}
          ${!isLoading && activeTab === 'support' ? renderSupportTab(supportData, activeSellerId) : ''}
          ${!isLoading && activeTab === 'university' ? renderUniversityTab(universityData) : ''}
          ${!isLoading && activeTab === 'bulk' ? renderInventoryTab(inventoryData, dirtyInventory, inventorySearchQuery, inventoryFilter, bulkReport) : ''}
        </div>

      </div>
    </div>
  `;
}

function renderDashboardTab(d: any): string {
  if (!d) return `<div style="text-align:center; padding:40px; color:#5A756D;">No telemetry available for this seller.</div>`;

  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Metric Highlights Cards (5 KPIs including Buy Box Win Rate) -->
      <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px;">
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #1A6B54;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Gross Revenue (30D)</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">₹${(d.gross_revenue || 0).toLocaleString('en-IN')}</div>
          <div style="font-size: 11px; color: #0F8A5F; font-weight: 600; margin-top: 4px;">↑ +14.2% velocity</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #2563EB;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Total Orders</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.total_orders || 0}</div>
          <div style="font-size: 11px; color: #64748B; font-weight: 500; margin-top: 4px;">Units Sold: ${d.units_sold || 0}</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #D97706;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Pending Dispatch</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.pending_dispatch || 0} orders</div>
          <div style="font-size: 11px; color: #D97706; font-weight: 600; margin-top: 4px;">⚡ Cold-chain priority</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #059669;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Active Listings</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.active_listings || 0} SKUs</div>
          <div style="font-size: 11px; color: #64748B; font-weight: 500; margin-top: 4px;">Out of Stock: ${d.out_of_stock_listings || 0}</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #7C3AED;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Buy Box Win Rate</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.buy_box_win_rate || 0}%</div>
          <div style="font-size: 11px; color: #7C3AED; font-weight: 600; margin-top: 4px;">👑 ${d.buy_box_won_skus || 0}/${d.buy_box_total_skus || d.active_listings || 0} Featured Offers</div>
        </div>
      </div>

      <!-- Sales Velocity Trend & Top SKUs Grid -->
      <div style="display: grid; grid-template-columns: 3fr 2fr; gap: 20px;">
        
        <!-- Daily Trend Bar Representation -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
          <div style="font-size: 15px; font-weight: 700; color: #0C2D27; margin-bottom: 16px;">Daily Sales Velocity (Last 7 Days)</div>
          <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 160px; padding: 0 10px; border-bottom: 1px solid #E2E8E5;">
            ${(d.sales_trend_daily || []).map((t: any) => `
              <div style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 12%;">
                <div style="font-size: 10px; color: #0C2D27; font-weight: 700;">₹${t.sales_inr}</div>
                <div style="background: #1A6B54; width: 100%; height: ${Math.max(20, Math.min(120, (t.sales_inr / 5000) * 100))}px; border-radius: 4px 4px 0 0;"></div>
                <div style="font-size: 10px; color: #64748B; font-weight: 600;">${t.day}</div>
              </div>
            `).join('')}
          </div>
          <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 12px; color: #64748B;">
            <span>Avg Order Value: <strong>₹${d.average_order_value || 0}</strong></span>
            <span>Total Impressions: <strong>${(d.traffic_views_total || 0).toLocaleString()}</strong></span>
          </div>
        </div>

        <!-- Top Velocity SKUs -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
          <div style="font-size: 15px; font-weight: 700; color: #0C2D27; margin-bottom: 14px;">Top Selling SKUs</div>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${(d.top_selling_skus || []).map((s: any) => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: #F8FAFC; border-radius: 6px; font-size: 12px;">
                <div>
                  <div style="font-weight: 700; color: #0C2D27;">${s.product_name}</div>
                  <div style="color: #64748B; font-size: 11px;">Remaining Stock: ${s.stock_remaining} units | Price: ₹${s.price}</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-weight: 800; color: #1A6B54;">₹${s.revenue_generated}</div>
                  <div style="font-size: 10px; color: #64748B;">${s.units_sold_30d} sold</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>

    </div>
  `;
}

/**
 * Real-Time Interactive Inventory GUI Table (Bug 2 Fix)
 */
function renderInventoryTab(
  inventory: any[] = [],
  dirtyMap: Record<string, any> = {},
  searchQuery: string = '',
  filter: string = 'ALL',
  report: any = null
): string {
  const q = searchQuery.toLowerCase().trim();
  const filtered = inventory.filter(item => {
    const matchesSearch = !q || 
      (item.product_name && item.product_name.toLowerCase().includes(q)) || 
      (item.product_id && item.product_id.toLowerCase().includes(q)) ||
      (item.brand && item.brand.toLowerCase().includes(q));

    if (!matchesSearch) return false;

    if (filter === 'IN_STOCK') return item.stock > 0;
    if (filter === 'LOW_STOCK') return item.stock > 0 && item.stock <= 15;
    if (filter === 'OUT_OF_STOCK') return item.stock === 0;
    return true;
  });

  const dirtyCount = Object.keys(dirtyMap).length;
  const inStockCount = inventory.filter(i => i.stock > 0).length;
  const outOfStockCount = inventory.filter(i => i.stock === 0).length;
  const buyBoxWonCount = inventory.filter(i => i.is_buy_box_winner).length;

  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Top Action Bar & Summary Strip -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;">
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #1A6B54;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">Total Listed SKUs</div>
          <div style="font-size:20px; font-weight:800; color:#0C2D27; margin-top:4px;">${inventory.length}</div>
        </div>
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #0F8A5F;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">In Stock & Active</div>
          <div style="font-size:20px; font-weight:800; color:#0F8A5F; margin-top:4px;">${inStockCount}</div>
        </div>
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #DC2626;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">Out of Stock</div>
          <div style="font-size:20px; font-weight:800; color:#DC2626; margin-top:4px;">${outOfStockCount}</div>
        </div>
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #D97706;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">Buy Box Winners</div>
          <div style="font-size:20px; font-weight:800; color:#D97706; margin-top:4px;">👑 ${buyBoxWonCount}</div>
        </div>
      </div>

      <!-- Unsaved Changes Banner -->
      ${dirtyCount > 0 ? `
        <div style="background: #FEF3C7; border: 1px solid #F59E0B; border-radius: 10px; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; animation: pulse 2s infinite;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 18px;">⚠️</span>
            <div>
              <span style="font-weight: 800; color: #92400E; font-size: 13px;">You have ${dirtyCount} unsaved inventory modification${dirtyCount > 1 ? 's' : ''}!</span>
              <span style="color: #B45309; font-size: 12px; margin-left: 8px;">Changes are staged locally. Click 'Save All Changes' to commit atomically to the live marketplace.</span>
            </div>
          </div>
          <button id="sc-inv-save-all-btn" style="background: #D97706; color: #FFFFFF; border: none; padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 800; cursor: pointer; box-shadow: 0 2px 6px rgba(217,119,6,0.4);">
            💾 Save All ${dirtyCount} Modified SKUs
          </button>
        </div>
      ` : ''}

      <!-- Search, Filters and Toolbar -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 12px; flex: 1; min-width: 280px;">
          <div style="position: relative; width: 100%; max-width: 380px;">
            <input type="text" id="sc-inv-search-input" placeholder="Search by remedy name, brand or SKU..." value="${searchQuery}" style="width: 100%; padding: 8px 12px 8px 34px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 13px; outline: none;" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="2" style="position: absolute; left: 10px; top: 10px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <div style="display: flex; gap: 6px;">
            <button class="sc-inv-filter-btn ${filter === 'ALL' ? 'active' : ''}" data-filter="ALL" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'ALL' ? '#1A6B54' : '#E2E8F0'}; background: ${filter === 'ALL' ? '#1A6B54' : '#F8FAFC'}; color: ${filter === 'ALL' ? '#FFF' : '#64748B'}; cursor: pointer;">All (${inventory.length})</button>
            <button class="sc-inv-filter-btn ${filter === 'IN_STOCK' ? 'active' : ''}" data-filter="IN_STOCK" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'IN_STOCK' ? '#0F8A5F' : '#E2E8F0'}; background: ${filter === 'IN_STOCK' ? '#0F8A5F' : '#F8FAFC'}; color: ${filter === 'IN_STOCK' ? '#FFF' : '#64748B'}; cursor: pointer;">In Stock (${inStockCount})</button>
            <button class="sc-inv-filter-btn ${filter === 'LOW_STOCK' ? 'active' : ''}" data-filter="LOW_STOCK" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'LOW_STOCK' ? '#D97706' : '#E2E8F0'}; background: ${filter === 'LOW_STOCK' ? '#D97706' : '#F8FAFC'}; color: ${filter === 'LOW_STOCK' ? '#FFF' : '#64748B'}; cursor: pointer;">Low Stock</button>
            <button class="sc-inv-filter-btn ${filter === 'OUT_OF_STOCK' ? 'active' : ''}" data-filter="OUT_OF_STOCK" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'OUT_OF_STOCK' ? '#DC2626' : '#E2E8F0'}; background: ${filter === 'OUT_OF_STOCK' ? '#DC2626' : '#F8FAFC'}; color: ${filter === 'OUT_OF_STOCK' ? '#FFF' : '#64748B'}; cursor: pointer;">Out of Stock (${outOfStockCount})</button>
          </div>
        </div>

        <div style="display: flex; gap: 10px;">
          <button id="sc-toggle-bulk-json-btn" style="background: #F1F5F9; color: #334155; border: 1px solid #CBD5E1; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px;">
            📄 Batch JSON Import
          </button>
          <button id="sc-inv-save-all-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px;">
            💾 Save All Changes
          </button>
        </div>
      </div>

      <!-- Real Inventory Data Table -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
          <thead style="background: #F8FAFC; border-bottom: 1px solid #E2E8E5; color: #64748B; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em;">
            <tr>
              <th style="padding: 14px 16px;">Product / Remedy</th>
              <th style="padding: 14px 16px;">SKU Identifier</th>
              <th style="padding: 14px 16px;">Available Stock</th>
              <th style="padding: 14px 16px;">Offer Price (₹)</th>
              <th style="padding: 14px 16px;">MRP (₹)</th>
              <th style="padding: 14px 16px;">Buy Box</th>
              <th style="padding: 14px 16px;">Status</th>
              <th style="padding: 14px 16px; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="8" style="text-align: center; padding: 50px 20px; color: #64748B;">
                  <div style="font-size: 24px; margin-bottom: 8px;">🔍</div>
                  <div style="font-weight: 700; font-size: 14px;">No inventory items found matching "${searchQuery}"</div>
                  <div style="font-size: 12px; margin-top: 4px;">Try clearing filters or search term.</div>
                </td>
              </tr>
            ` : filtered.map(item => {
              const dirtyItem = dirtyMap[item.product_id];
              const isDirty = Boolean(dirtyItem);
              const currentStock = isDirty ? dirtyItem.stock : item.stock;
              const currentPrice = isDirty ? dirtyItem.price : item.price;

              return `
                <tr style="border-bottom: 1px solid #F1F5F9; background: ${isDirty ? '#FFFBEB' : '#FFFFFF'}; transition: background 0.15s ease;">
                  <td style="padding: 14px 16px;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                      <img src="${item.image}" alt="${item.product_name}" style="width: 40px; height: 40px; object-fit: contain; border-radius: 6px; border: 1px solid #E2E8F0; background: #FAFBFB; flex-shrink: 0;" />
                      <div>
                        <div style="font-weight: 800; color: #0C2D27; line-height: 1.3;">${item.product_name}</div>
                        <div style="font-size: 11px; color: #64748B; margin-top: 2px;">${item.brand} &bull; <span style="color:#1A6B54; font-weight:600;">${item.category}</span></div>
                      </div>
                    </div>
                  </td>
                  <td style="padding: 14px 16px;">
                    <span style="font-family: monospace; font-size: 11px; background: #F1F5F9; padding: 3px 6px; border-radius: 4px; color: #334155; font-weight: 600;">${item.product_id}</span>
                    <div style="font-size: 10px; color: #94A3B8; margin-top: 2px;">Exp: ${item.batch_expiry}</div>
                  </td>
                  <td style="padding: 14px 16px;">
                    <div style="display: flex; align-items: center; gap: 6px;">
                      <input 
                        type="number" 
                        min="0" 
                        class="sc-inv-stock-input" 
                        data-sku="${item.product_id}" 
                        value="${currentStock}" 
                        style="width: 75px; padding: 6px 8px; border: 1px solid ${isDirty ? '#F59E0B' : '#CBD5E1'}; border-radius: 6px; font-weight: 700; font-size: 13px; color: #0C2D27; background: #FFFFFF;" 
                      />
                      <span style="font-size: 11px; color: #64748B;">units</span>
                    </div>
                  </td>
                  <td style="padding: 14px 16px;">
                    <div style="display: flex; align-items: center; gap: 4px;">
                      <span style="font-weight: 700; color: #64748B;">₹</span>
                      <input 
                        type="number" 
                        min="1" 
                        step="0.5" 
                        class="sc-inv-price-input" 
                        data-sku="${item.product_id}" 
                        value="${currentPrice}" 
                        style="width: 85px; padding: 6px 8px; border: 1px solid ${isDirty ? '#F59E0B' : '#CBD5E1'}; border-radius: 6px; font-weight: 800; font-size: 13px; color: #0C2D27; background: #FFFFFF;" 
                      />
                    </div>
                  </td>
                  <td style="padding: 14px 16px;">
                    <div style="font-weight: 600; color: #64748B;">₹${item.mrp}</div>
                    <div style="font-size: 10px; color: #0F8A5F; font-weight: 700;">${item.discount_percent}% OFF</div>
                  </td>
                  <td style="padding: 14px 16px;">
                    ${item.is_buy_box_winner ? `
                      <span style="background: #FEF3C7; color: #92400E; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 12px; display: inline-flex; align-items: center; gap: 4px; border: 1px solid #FCD34D;">
                        👑 Buy Box Winner
                      </span>
                    ` : `
                      <span style="background: #F1F5F9; color: #64748B; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 12px;">
                        🥈 Competing
                      </span>
                    `}
                  </td>
                  <td style="padding: 14px 16px;">
                    <span style="background: ${item.stock > 0 ? '#DCFCE7' : '#FEE2E2'}; color: ${item.stock > 0 ? '#166534' : '#991B1B'}; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 4px;">
                      ${item.stock > 0 ? 'ACTIVE' : 'OUT OF STOCK'}
                    </span>
                  </td>
                  <td style="padding: 14px 16px; text-align: right;">
                    <button 
                      class="sc-inv-save-row-btn" 
                      data-sku="${item.product_id}" 
                      style="background: ${isDirty ? '#D97706' : '#1A6B54'}; color: #FFFFFF; border: none; padding: 6px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.15s ease;"
                    >
                      ${isDirty ? 'Save Staged *' : 'Save'}
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <!-- Advanced Batch JSON Modal/Section -->
      <div id="sc-bulk-json-container" style="display: none; background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 12px; padding: 20px;">
        <div style="font-size: 15px; font-weight: 700; color: #0C2D27;">Transactional Master-Catalog Inventory Upload (Raw JSON)</div>
        <div style="font-size: 12px; color: #64748B; margin-top: 4px;">
          Advanced bulk interface for ERP integrations. Commits atomically across all rows.
        </div>

        <div style="margin-top: 14px;">
          <textarea id="sc-bulk-json-input" style="width: 100%; height: 120px; font-family: monospace; font-size: 12px; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; box-sizing: border-box; background: #F8FAFC;">[
  { "product_id": "prod-arnica", "stock": 50, "price": 104.0, "mrp": 140.0, "batch_expiry": "06/2029" },
  { "product_id": "prod-nux-vomica", "stock": 35, "price": 148.0, "mrp": 190.0, "batch_expiry": "11/2028" },
  { "product_id": "prod-berberis-aquifolium", "stock": 40, "price": 182.0, "mrp": 230.0, "batch_expiry": "08/2029" }
]</textarea>
        </div>

        <div style="display: flex; gap: 12px; margin-top: 12px;">
          <button id="sc-bulk-submit-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 8px 16px; font-size: 12px; font-weight: 700; border-radius: 6px; cursor: pointer;">
            ⚡ Execute Atomic Batch Upload
          </button>
          <button id="sc-bulk-test-fail-btn" style="background: #FFF; color: #DC2626; border: 1px solid #DC2626; padding: 8px 14px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer;">
            Test Rollback Protection
          </button>
        </div>
      </div>

    </div>
  `;
}

/**
 * Dedicated Received Orders Tab (Bug 4 Fix)
 */
function renderOrdersTab(
  orders: any[] = [],
  filter: string = 'ALL',
  expandedOrderId: string | null = null
): string {
  const filtered = orders.filter(o => {
    if (filter === 'ALL') return true;
    return (o.status || '').toUpperCase() === filter.toUpperCase();
  });

  const confirmedCount = orders.filter(o => o.status === 'CONFIRMED').length;
  const processingCount = orders.filter(o => o.status === 'PROCESSING').length;
  const shippedCount = orders.filter(o => o.status === 'SHIPPED').length;
  const deliveredCount = orders.filter(o => o.status === 'DELIVERED').length;

  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Top Action Bar & Summary Strip -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;">
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #2563EB;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">Total Orders</div>
          <div style="font-size:20px; font-weight:800; color:#0C2D27; margin-top:4px;">${orders.length}</div>
        </div>
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #D97706;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">To Pack / Processing</div>
          <div style="font-size:20px; font-weight:800; color:#D97706; margin-top:4px;">${confirmedCount + processingCount}</div>
        </div>
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #10B981;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">Shipped & In Transit</div>
          <div style="font-size:20px; font-weight:800; color:#10B981; margin-top:4px;">${shippedCount}</div>
        </div>
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:10px; padding:14px; border-left:4px solid #059669;">
          <div style="font-size:11px; color:#64748B; font-weight:700; text-transform:uppercase;">Delivered</div>
          <div style="font-size:20px; font-weight:800; color:#059669; margin-top:4px;">${deliveredCount}</div>
        </div>
      </div>

      <!-- Filter Chips -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; gap: 8px;">
          <button class="sc-orders-filter-btn ${filter === 'ALL' ? 'active' : ''}" data-filter="ALL" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'ALL' ? '#2563EB' : '#E2E8F0'}; background: ${filter === 'ALL' ? '#2563EB' : '#F8FAFC'}; color: ${filter === 'ALL' ? '#FFF' : '#64748B'}; cursor: pointer;">All Orders (${orders.length})</button>
          <button class="sc-orders-filter-btn ${filter === 'CONFIRMED' ? 'active' : ''}" data-filter="CONFIRMED" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'CONFIRMED' ? '#D97706' : '#E2E8F0'}; background: ${filter === 'CONFIRMED' ? '#D97706' : '#F8FAFC'}; color: ${filter === 'CONFIRMED' ? '#FFF' : '#64748B'}; cursor: pointer;">Confirmed (${confirmedCount})</button>
          <button class="sc-orders-filter-btn ${filter === 'PROCESSING' ? 'active' : ''}" data-filter="PROCESSING" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'PROCESSING' ? '#7C3AED' : '#E2E8F0'}; background: ${filter === 'PROCESSING' ? '#7C3AED' : '#F8FAFC'}; color: ${filter === 'PROCESSING' ? '#FFF' : '#64748B'}; cursor: pointer;">Processing (${processingCount})</button>
          <button class="sc-orders-filter-btn ${filter === 'SHIPPED' ? 'active' : ''}" data-filter="SHIPPED" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'SHIPPED' ? '#10B981' : '#E2E8F0'}; background: ${filter === 'SHIPPED' ? '#10B981' : '#F8FAFC'}; color: ${filter === 'SHIPPED' ? '#FFF' : '#64748B'}; cursor: pointer;">Shipped (${shippedCount})</button>
          <button class="sc-orders-filter-btn ${filter === 'DELIVERED' ? 'active' : ''}" data-filter="DELIVERED" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === 'DELIVERED' ? '#059669' : '#E2E8F0'}; background: ${filter === 'DELIVERED' ? '#059669' : '#F8FAFC'}; color: ${filter === 'DELIVERED' ? '#FFF' : '#64748B'}; cursor: pointer;">Delivered (${deliveredCount})</button>
        </div>
        <div style="font-size: 12px; color: #64748B;">Showing <strong>${filtered.length}</strong> orders</div>
      </div>

      <!-- Orders List / Table -->
      <div style="display: flex; flex-direction: column; gap: 14px;">
        ${filtered.length === 0 ? `
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; text-align: center; padding: 60px 20px; color: #64748B;">
            <div style="font-size: 28px; margin-bottom: 8px;">📦</div>
            <div style="font-weight: 800; font-size: 15px; color: #0C2D27;">No orders found in category "${filter}"</div>
            <div style="font-size: 12px; margin-top: 4px;">New incoming orders placed by customers will appear here automatically.</div>
          </div>
        ` : filtered.map(order => {
          const isExpanded = expandedOrderId === order.order_id;
          const statusBg = order.status === 'DELIVERED' ? '#DCFCE7' : (order.status === 'SHIPPED' ? '#E0F2FE' : (order.status === 'PROCESSING' ? '#FEF3C7' : '#EFF6FF'));
          const statusColor = order.status === 'DELIVERED' ? '#166534' : (order.status === 'SHIPPED' ? '#0369A1' : (order.status === 'PROCESSING' ? '#92400E' : '#1D4ED8'));

          return `
            <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.04);">
              
              <!-- Order Header Row -->
              <div style="padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; background: #FFFFFF; border-bottom: ${isExpanded ? '1px solid #E2E8F0' : 'none'};">
                <div style="display: flex; align-items: center; gap: 16px;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-family: monospace; font-weight: 800; font-size: 14px; color: #0C2D27;">${order.order_id}</span>
                      <span style="background: ${statusBg}; color: ${statusColor}; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 12px;">${order.status}</span>
                      <span style="background: #F1F5F9; color: #0F8A5F; font-size: 11px; font-weight: 700; padding: 2px 6px; border-radius: 4px;">${order.payment_status || 'PAID'} (${order.payment_mode})</span>
                    </div>
                    <div style="font-size: 12px; color: #64748B; margin-top: 4px;">
                      Customer: <strong>${order.customer_name}</strong> &bull; Ordered: ${order.created_at} &bull; Pincode: <strong>${order.delivery_pincode}</strong>
                    </div>
                  </div>
                </div>

                <div style="display: flex; align-items: center; gap: 20px;">
                  <div style="text-align: right;">
                    <div style="font-size: 16px; font-weight: 800; color: #0C2D27;">₹${order.total_amount}</div>
                    <div style="font-size: 11px; color: #64748B;">${order.total_units || (order.items ? order.items.length : 1)} unit(s)</div>
                  </div>
                  <button class="sc-order-expand-btn" data-id="${order.order_id}" style="background: #F8FAFC; border: 1px solid #CBD5E1; color: #0C2D27; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px;">
                    ${isExpanded ? 'Hide Details ▲' : 'View Full Order ▼'}
                  </button>
                </div>
              </div>

              <!-- Expanded Order Breakdown -->
              ${isExpanded ? `
                <div style="padding: 20px; background: #F8FAFC; border-top: 1px solid #E2E8F0;">
                  
                  <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 20px;">
                    
                    <!-- Line Items Table -->
                    <div>
                      <div style="font-size: 13px; font-weight: 700; color: #0C2D27; margin-bottom: 8px;">Order Items Breakdown:</div>
                      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
                          <thead style="background: #F1F5F9; color: #64748B; text-transform: uppercase; font-size: 10px;">
                            <tr>
                              <th style="padding: 8px 12px; text-align: left;">Product</th>
                              <th style="padding: 8px 12px; text-align: center;">Potency</th>
                              <th style="padding: 8px 12px; text-align: center;">Qty</th>
                              <th style="padding: 8px 12px; text-align: right;">Unit Price</th>
                              <th style="padding: 8px 12px; text-align: right;">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${(order.items || []).map((it: any) => `
                              <tr style="border-bottom: 1px solid #F1F5F9;">
                                <td style="padding: 10px 12px; font-weight: 700; color: #0C2D27;">
                                  ${it.name || it.product_id}
                                  <div style="font-size: 10px; color: #64748B; font-weight: 500;">Brand: ${it.brand || 'Dr. Willmar Schwabe'}</div>
                                </td>
                                <td style="padding: 10px 12px; text-align: center; font-weight: 600; color: #1A6B54;">${it.potency || '30CH'}</td>
                                <td style="padding: 10px 12px; text-align: center; font-weight: 700;">${it.qty || 1}</td>
                                <td style="padding: 10px 12px; text-align: right; color: #64748B;">₹${it.price}</td>
                                <td style="padding: 10px 12px; text-align: right; font-weight: 800; color: #0C2D27;">₹${((it.price || 0) * (it.qty || 1)).toFixed(2)}</td>
                              </tr>
                            `).join('')}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <!-- Shipping & Prescription Info -->
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px;">
                        <div style="font-size: 11px; font-weight: 700; color: #64748B; text-transform: uppercase;">Shipping Destination</div>
                        <div style="font-size: 12px; font-weight: 600; color: #0C2D27; margin-top: 4px; line-height: 1.4;">
                          ${order.delivery_address}
                        </div>
                        <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Phone: ${order.customer_phone}</div>
                      </div>

                      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px;">
                        <div style="font-size: 11px; font-weight: 700; color: #64748B; text-transform: uppercase;">Logistics & Tracking</div>
                        <div style="font-size: 12px; color: #0C2D27; margin-top: 4px;">
                          AWB: <strong style="color: #2563EB;">${order.awb_tracking}</strong>
                        </div>
                        <div style="font-size: 11px; color: #64748B; margin-top: 2px;">Carrier: ${order.carrier}</div>
                        <div style="font-size: 11px; color: #0F8A5F; font-weight: 700; margin-top: 4px;">
                          ${order.prescription_status === 'VERIFIED_BY_PHARMACIST' ? '✅ Rx Verified by Staff Pharmacist (DL-20B)' : 'ℹ️ OTC Standard Clearance'}
                        </div>
                      </div>

                      <!-- Action Buttons -->
                      <div style="display: flex; gap: 8px;">
                        ${order.status !== 'SHIPPED' && order.status !== 'DELIVERED' ? `
                          <button class="sc-order-status-btn" data-id="${order.order_id}" data-status="SHIPPED" style="flex: 1; background: #1A6B54; color: #FFFFFF; border: none; padding: 8px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
                            🚚 Mark as Shipped
                          </button>
                        ` : ''}
                        ${order.status === 'SHIPPED' ? `
                          <button class="sc-order-status-btn" data-id="${order.order_id}" data-status="DELIVERED" style="flex: 1; background: #059669; color: #FFFFFF; border: none; padding: 8px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
                            ✓ Confirm Delivery
                          </button>
                        ` : ''}
                      </div>
                    </div>

                  </div>

                </div>
              ` : ''}

            </div>
          `;
        }).join('')}
      </div>

    </div>
  `;
}

function renderHealthTab(h: any): string {
  if (!h) return `<div style="text-align:center; padding:40px; color:#5A756D;">No health metrics recorded.</div>`;

  const statusBg = h.health_status === 'HEALTHY' ? '#DCFCE7' : (h.health_status === 'AT_RISK' ? '#FEF3C7' : '#FEE2E2');
  const statusColor = h.health_status === 'HEALTHY' ? '#166534' : (h.health_status === 'AT_RISK' ? '#92400E' : '#991B1B');

  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Composite Score Banner -->
      <div style="background: ${statusBg}; border: 1px solid ${statusColor}; border-radius: 12px; padding: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 12px; color: ${statusColor}; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Seller Account Standing</div>
          <div style="font-size: 22px; font-weight: 800; color: ${statusColor}; margin-top: 4px; display: flex; align-items: center; gap: 10px;">
            Status: ${h.health_status}
            <span style="font-size: 14px; background: #FFFFFF; padding: 3px 10px; border-radius: 20px; border: 1px solid ${statusColor};">Composite Rating: ${h.composite_score}/100</span>
          </div>
          <div style="font-size: 12px; color: ${statusColor}; margin-top: 6px;">${h.policy_action_summary}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 11px; color: ${statusColor}; font-weight: 600;">Threshold Policy Mode</div>
          <div style="font-size: 12px; font-weight: 700; color: ${statusColor}; margin-top: 2px;">Admin Review Flag (Manual Discretion)</div>
        </div>
      </div>

      <!-- Performance Metric Breakdown -->
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
        
        <!-- ODR -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Order Defect Rate (ODR)</span>
            <span style="background: ${h.odr_status === 'GOOD' ? '#DCFCE7' : '#FEE2E2'}; color: ${h.odr_status === 'GOOD' ? '#166534' : '#991B1B'}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.odr_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.order_defect_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Target: &lt; ${h.odr_target_max}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Includes damaged packages, customer authenticity disputes, and negative feedback.</div>
        </div>

        <!-- Late Shipment -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Late Shipment Rate (LSR)</span>
            <span style="background: ${h.lsr_status === 'GOOD' ? '#DCFCE7' : '#FEE2E2'}; color: ${h.lsr_status === 'GOOD' ? '#166534' : '#991B1B'}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.lsr_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.late_shipment_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Target: &lt; ${h.lsr_target_max}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Orders dispatched after committed carrier pickup cutoff.</div>
        </div>

        <!-- Cancellation Rate -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Pre-Fulfillment Cancellation Rate</span>
            <span style="background: ${h.cr_status === 'GOOD' ? '#DCFCE7' : '#FEE2E2'}; color: ${h.cr_status === 'GOOD' ? '#166534' : '#991B1B'}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.cr_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.cancellation_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Target: &lt; ${h.cr_target_max}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Seller-initiated order cancellations due to inventory mismatch.</div>
        </div>

        <!-- Rx Compliance -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Prescription Compliance Rate</span>
            <span style="background: ${h.rx_status === 'GOOD' ? '#DCFCE7' : '#FEE2E2'}; color: ${h.rx_status === 'GOOD' ? '#166534' : '#991B1B'}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.rx_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.rx_compliance_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Strict Target: ${h.rx_target_min}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Adherence to pharmacist review requirements on Schedule H/prescriptions.</div>
        </div>

      </div>

    </div>
  `;
}

function renderReturnsTab(returns: any[]): string {
  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
        <div style="font-size: 15px; font-weight: 700; color: #0C2D27;">Reverse Logistics & Inspection Queue</div>
        <div style="font-size: 12px; color: #64748B; margin-top: 4px;">
          Returns workflow guarantees automated atomic inventory restocking for sealed goods, while reversing the merchant's payout ledger entry if already settled.
        </div>

        <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 12px;">
          ${returns.length === 0 ? `
            <div style="text-align: center; padding: 30px; color: #64748B; font-size: 13px;">Zero pending returns for this seller.</div>
          ` : returns.map(r => `
            <div style="border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px; background: #FFFFFF; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <span style="font-weight: 700; font-size: 14px; color: #0C2D27;">Return #${r.return_id}</span>
                  <span style="background: ${r.status === 'APPROVED_REFUNDED' ? '#DCFCE7' : '#FEF3C7'}; color: ${r.status === 'APPROVED_REFUNDED' ? '#166534' : '#92400E'}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${r.status}</span>
                  <span style="font-size: 11px; color: #64748B;">Order: ${r.order_id}</span>
                </div>
                <div style="font-size: 13px; font-weight: 600; color: #1A6B54; margin-top: 4px;">${r.product_name} (Qty: ${r.quantity} | Refund Value: ₹${r.refund_amount})</div>
                <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Reason: <strong>${r.return_reason}</strong> | Restocked: ${r.is_restocked ? '✅ Yes' : '❌ No'}</div>
              </div>

              ${r.status === 'REQUESTED' ? `
                <div style="display: flex; gap: 8px;">
                  <button class="sc-approve-return-btn" data-id="${r.return_id}" data-action="APPROVE_AND_REFUND" data-condition="RESTOCKABLE_SEALED" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 8px 14px; font-size: 12px; font-weight: 700; border-radius: 6px; cursor: pointer;">
                    ✓ Approve & Restock (Sealed)
                  </button>
                  <button class="sc-approve-return-btn" data-id="${r.return_id}" data-action="APPROVE_AND_REFUND" data-condition="DAMAGED_DISCARD" style="background: #D97706; color: #FFFFFF; border: none; padding: 8px 12px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer;">
                    Approve (Damaged / No Restock)
                  </button>
                  <button class="sc-reject-return-btn" data-id="${r.return_id}" data-action="REJECT_RETURN" style="background: #FFF; color: #DC2626; border: 1px solid #DC2626; padding: 8px 12px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer;">
                    ✕ Reject
                  </button>
                </div>
              ` : `
                <div style="text-align: right; font-size: 11px; color: #0F8A5F; font-weight: 600;">
                  Inspection Settled (${r.inspection_condition || 'COMPLETED'})
                </div>
              `}
            </div>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}

function renderSettlementsTab(settlements: any[]): string {
  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
        <div style="font-size: 15px; font-weight: 700; color: #0C2D27;">Scheduled Disbursements & Central Settlement Ledger</div>
        <div style="font-size: 12px; color: #64748B; margin-top: 4px;">
          Weekly automated settlement statements detailing gross order volume, 1goli 8% platform fee, 18% GST deductions, and refund clawback reversals.
        </div>

        <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 14px;">
          ${settlements.map(s => `
            <div style="border: 1px solid #CBD5E1; border-radius: 10px; padding: 18px; background: #F8FAFC;">
              <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8E5; padding-bottom: 12px;">
                <div>
                  <span style="font-weight: 800; font-size: 15px; color: #0C2D27;">Cycle ${s.cycle_code}</span>
                  <span style="font-size: 12px; color: #64748B; margin-left: 8px;">(${s.period_start} – ${s.period_end})</span>
                </div>
                <div>
                  <span style="background: #DCFCE7; color: #166534; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px;">STATUS: ${s.payout_status}</span>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 14px;">
                <div>
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Gross GMV</div>
                  <div style="font-size: 16px; font-weight: 700; color: #0C2D27; margin-top: 2px;">₹${(s.gross_gmv || 0).toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Platform Fee (8% + GST)</div>
                  <div style="font-size: 16px; font-weight: 700; color: #991B1B; margin-top: 2px;">-₹${((s.commission_fee || 0) + (s.gst_on_commission || 0)).toFixed(2)}</div>
                </div>
                <div>
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Refund Clawbacks</div>
                  <div style="font-size: 16px; font-weight: 700; color: #991B1B; margin-top: 2px;">-₹${(s.total_clawbacks || 0).toFixed(2)}</div>
                </div>
                <div>
                  <div style="font-size: 11px; color: #166534; font-weight: 700;">Net Bank Disbursement</div>
                  <div style="font-size: 18px; font-weight: 800; color: #166534; margin-top: 2px;">₹${(s.net_disbursement || 0).toLocaleString('en-IN')}</div>
                </div>
              </div>

              ${s.utr_reference ? `
                <div style="margin-top: 12px; font-size: 11px; color: #64748B; background: #FFFFFF; padding: 8px 12px; border-radius: 6px; border: 1px solid #E2E8E5; display: flex; justify-content: space-between;">
                  <span>NEFT / RTGS Reference: <strong>${s.utr_reference}</strong></span>
                  <span>Settled: <strong>${s.settled_at}</strong></span>
                </div>
              ` : ''}

              <!-- Adjustments Table if clawbacks exist -->
              ${s.adjustments && s.adjustments.length > 0 ? `
                <div style="margin-top: 12px; font-size: 11px;">
                  <div style="font-weight: 700; color: #991B1B; margin-bottom: 4px;">Cycle Adjustments & Return Deductions:</div>
                  ${s.adjustments.map((a: any) => `
                    <div style="display: flex; justify-content: space-between; color: #64748B; padding: 2px 0;">
                      <span>• ${a.reason}</span>
                      <strong style="color: #991B1B;">₹${a.amount}</strong>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

            </div>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}

function renderCouponsTab(coupons: any[] = [], sellerId: string): string {
  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Top Action Bar -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 16px; font-weight: 800; color: #0C2D27;">Promotional Coupons & Campaigns</div>
          <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Fund self-serve discounts to boost Buy Box conversions within platform safety guardrails (Max 25% OFF, Max ₹50,000 Budget).</div>
        </div>
        <button id="sc-create-coupon-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px;">
          ➕ Create New Coupon
        </button>
      </div>

      <!-- Coupon Creation Form (Collapsible / Modal) -->
      <div id="sc-coupon-form-box" style="display: none; background: #F0FDF4; border: 1px solid #86EFAC; border-radius: 12px; padding: 20px;">
        <div style="font-weight: 800; font-size: 14px; color: #166534; margin-bottom: 12px;">Create Promotional Coupon Campaign</div>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;">
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #166534;">Coupon Code</label>
            <input type="text" id="coupon-input-code" placeholder="e.g. SBL20" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; font-weight: 700; text-transform: uppercase; margin-top: 4px;" />
          </div>
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #166534;">Discount % (Max 25%)</label>
            <input type="number" id="coupon-input-discount" value="15" min="1" max="25" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;" />
          </div>
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #166534;">Min Order Amount (₹)</label>
            <input type="number" id="coupon-input-min" value="250" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;" />
          </div>
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #166534;">Budget Cap (Max ₹50,000)</label>
            <input type="number" id="coupon-input-budget" value="10000" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;" />
          </div>
        </div>
        <div style="margin-top: 14px; display: flex; justify-content: flex-end; gap: 10px;">
          <button id="sc-cancel-coupon-btn" style="background: transparent; border: 1px solid #CBD5E1; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer;">Cancel</button>
          <button id="sc-submit-coupon-btn" style="background: #166534; color: #FFFFFF; border: none; padding: 8px 18px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">Publish Campaign</button>
        </div>
      </div>

      <!-- Coupons Table -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; overflow: hidden;">
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
          <thead style="background: #F8FAFC; border-bottom: 1px solid #E2E8E5; color: #64748B; font-size: 11px; text-transform: uppercase;">
            <tr>
              <th style="padding: 12px 16px;">Coupon Code</th>
              <th style="padding: 12px 16px;">Discount</th>
              <th style="padding: 12px 16px;">Min Order</th>
              <th style="padding: 12px 16px;">Budget Cap</th>
              <th style="padding: 12px 16px;">Total Utilized</th>
              <th style="padding: 12px 16px;">Status</th>
              <th style="padding: 12px 16px; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${coupons && coupons.length > 0 ? coupons.map(c => `
              <tr style="border-bottom: 1px solid #F1F5F9;">
                <td style="padding: 12px 16px; font-weight: 800; color: #0C2D27;">
                  <span style="background: #F1F5F9; padding: 4px 8px; border-radius: 4px; border: 1px dashed #94A3B8;">${c.code}</span>
                </td>
                <td style="padding: 12px 16px; font-weight: 700; color: #166534;">
                  ${c.discount_type === 'PERCENTAGE' ? `${c.discount_value}% OFF` : `₹${c.discount_value}`}
                </td>
                <td style="padding: 12px 16px; color: #64748B;">₹${c.min_order_amount}</td>
                <td style="padding: 12px 16px; font-weight: 600; color: #0C2D27;">₹${(c.budget_cap || 0).toLocaleString('en-IN')}</td>
                <td style="padding: 12px 16px; color: #64748B;">₹${(c.total_utilized || 0).toFixed(2)} (${(((c.total_utilized || 0) / (c.budget_cap || 1)) * 100).toFixed(1)}%)</td>
                <td style="padding: 12px 16px;">
                  <span style="background: ${c.is_active ? '#DCFCE7' : '#F1F5F9'}; color: ${c.is_active ? '#166534' : '#64748B'}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px;">
                    ${c.is_active ? 'ACTIVE' : 'PAUSED'}
                  </span>
                </td>
                <td style="padding: 12px 16px; text-align: right;">
                  <button class="sc-toggle-coupon-btn" data-id="${c.id}" data-active="${c.is_active}" style="background: ${c.is_active ? '#FEE2E2' : '#E0F2FE'}; color: ${c.is_active ? '#991B1B' : '#0369A1'}; border: none; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    ${c.is_active ? 'Pause' : 'Activate'}
                  </button>
                </td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="7" style="text-align: center; padding: 40px; color: #94A3B8;">No coupon campaigns created yet. Click "Create New Coupon" to provision your first promotion.</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>

    </div>
  `;
}

function renderSupportTab(tickets: any[] = [], sellerId: string): string {
  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Top Action Bar -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 16px; font-weight: 800; color: #0C2D27;">Seller Support & Escalations Helpdesk</div>
          <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Direct ticketing desk with 1goli Partner Operations with guaranteed SLA resolution timers (4h Urgent, 24h Standard).</div>
        </div>
        <button id="sc-open-ticket-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px;">
          ➕ Open Support Case
        </button>
      </div>

      <!-- Ticket Creation Form (Collapsible) -->
      <div id="sc-ticket-form-box" style="display: none; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 12px; padding: 20px;">
        <div style="font-weight: 800; font-size: 14px; color: #0F172A; margin-bottom: 12px;">Create New Support Ticket</div>
        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px;">
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569;">Case Subject</label>
            <input type="text" id="ticket-input-subject" placeholder="e.g. Missing UTR for Settlement Cycle 2026-08A" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;" />
          </div>
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569;">Category</label>
            <select id="ticket-input-category" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;">
              <option value="PAYMENTS">Payments & Settlements</option>
              <option value="LOGISTICS">Logistics & 3PL Courier</option>
              <option value="BUY_BOX">Buy Box & Catalog Matching</option>
              <option value="ACCOUNT_HEALTH">Account Health & Appeals</option>
              <option value="INVENTORY">Inventory & Batch FEFO</option>
            </select>
          </div>
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #475569;">Priority</label>
            <select id="ticket-input-priority" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;">
              <option value="MEDIUM">Medium (24h SLA)</option>
              <option value="HIGH">High (12h SLA)</option>
              <option value="URGENT">Urgent (4h SLA)</option>
              <option value="LOW">Low (48h SLA)</option>
            </select>
          </div>
        </div>
        <div style="margin-top: 12px;">
          <label style="font-size: 11px; font-weight: 700; color: #475569;">Detailed Description / Evidence</label>
          <textarea id="ticket-input-msg" rows="3" placeholder="Provide complete context, order numbers, or courier airway bill numbers..." style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;"></textarea>
        </div>
        <div style="margin-top: 14px; display: flex; justify-content: flex-end; gap: 10px;">
          <button id="sc-cancel-ticket-btn" style="background: transparent; border: 1px solid #CBD5E1; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer;">Cancel</button>
          <button id="sc-submit-ticket-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 8px 18px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">Submit Case</button>
        </div>
      </div>

      <!-- Tickets Table -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; overflow: hidden;">
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
          <thead style="background: #F8FAFC; border-bottom: 1px solid #E2E8E5; color: #64748B; font-size: 11px; text-transform: uppercase;">
            <tr>
              <th style="padding: 12px 16px;">Case ID</th>
              <th style="padding: 12px 16px;">Subject</th>
              <th style="padding: 12px 16px;">Category</th>
              <th style="padding: 12px 16px;">Priority</th>
              <th style="padding: 12px 16px;">SLA Countdown</th>
              <th style="padding: 12px 16px;">Status</th>
              <th style="padding: 12px 16px; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${tickets && tickets.length > 0 ? tickets.map(t => `
              <tr style="border-bottom: 1px solid #F1F5F9;">
                <td style="padding: 12px 16px; font-family: monospace; font-weight: 700; color: #0C2D27;">${t.ticket_id}</td>
                <td style="padding: 12px 16px; font-weight: 600; color: #0F172A;">${t.subject}</td>
                <td style="padding: 12px 16px; color: #64748B;"><span style="background:#F1F5F9; padding:2px 6px; border-radius:4px; font-size:11px;">${t.category}</span></td>
                <td style="padding: 12px 16px;">
                  <span style="font-weight: 700; font-size: 11px; color: ${t.priority === 'URGENT' ? '#DC2626' : (t.priority === 'HIGH' ? '#D97706' : '#2563EB')};">
                    ${t.priority}
                  </span>
                </td>
                <td style="padding: 12px 16px;">
                  <span style="font-weight: 700; font-size: 12px; color: ${t.is_breached ? '#DC2626' : (t.status === 'RESOLVED' ? '#166534' : '#2563EB')};">
                    ⏱️ ${t.sla_timer_str || '24h SLA'}
                  </span>
                </td>
                <td style="padding: 12px 16px;">
                  <span style="background: ${t.status === 'RESOLVED' ? '#DCFCE7' : (t.status === 'IN_PROGRESS' ? '#FEF3C7' : '#EFF6FF')}; color: ${t.status === 'RESOLVED' ? '#166534' : (t.status === 'IN_PROGRESS' ? '#92400E' : '#1E40AF')}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px;">
                    ${t.status}
                  </span>
                </td>
                <td style="padding: 12px 16px; text-align: right;">
                  <button class="sc-view-ticket-btn" data-id="${t.ticket_id}" style="background: #F1F5F9; border: 1px solid #CBD5E1; color: #334155; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    View Thread (${t.messages ? t.messages.length : 1})
                  </button>
                </td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="7" style="text-align: center; padding: 40px; color: #94A3B8;">No support tickets opened. Need assistance? Click "Open Support Case".</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>

    </div>
  `;
}

function renderUniversityTab(articles: any[] = []): string {
  return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- University Header Strip -->
      <div style="background: linear-gradient(135deg, #0C2D27 0%, #164E41 100%); border-radius: 12px; padding: 24px; color: #FFFFFF;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <div style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em;">🎓 1goli Seller University & Compliance Hub</div>
            <div style="font-size: 13px; color: #A7F3D0; margin-top: 4px; max-width: 650px;">
              Master pharmacist licensing, batch FEFO rules, Schedule H dispensation protocols, and Buy Box optimization with verified policies.
            </div>
          </div>
          <button id="sc-admin-add-article-btn" style="background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); color: #FFFFFF; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
            ⚙️ Manage Articles (Admin CMS)
          </button>
        </div>
      </div>

      <!-- Article Grid -->
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
        ${articles && articles.length > 0 ? articles.map(a => `
          <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <span style="background: #E6F4EA; color: #137333; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 20px; text-transform: uppercase;">
                  ${a.category}
                </span>
                <span style="font-size: 11px; color: #94A3B8;">Updated ${new Date(a.updated_at).toLocaleDateString()}</span>
              </div>
              <div style="font-size: 15px; font-weight: 800; color: #0C2D27; margin-bottom: 6px;">${a.title}</div>
              <div style="font-size: 12px; color: #64748B; line-height: 1.5;">${a.summary}</div>
            </div>
            <div style="margin-top: 16px; border-top: 1px solid #F1F5F9; padding-top: 12px; display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11px; color: #64748B;">Author: <strong>${a.created_by}</strong></span>
              <button class="sc-read-article-btn" data-slug="${a.slug}" style="background: #F1F5F9; color: #1A6B54; border: 1px solid #D5DDD8; padding: 6px 12px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">
                Read Full Guide →
              </button>
            </div>
          </div>
        `).join('') : `
          <div style="grid-column: span 2; text-align: center; padding: 40px; color: #94A3B8;">Loading Seller University guides...</div>
        `}
      </div>

    </div>
  `;
}
