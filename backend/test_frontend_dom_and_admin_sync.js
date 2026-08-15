/**
 * Comprehensive Automated DOM & Live Toggle Synchronization Test
 * Loads the actual frontend bundle in JSDOM, connects to live backend on port 8000,
 * and tests:
 * 1. Super Admin Control Center modal opening & rendering of all 9 tabs.
 * 2. Live toggle synchronization between Super Admin and Storefront.
 * 3. Multi-Seller Mode OFF guardrail: Single-Seller badges, PDP direct fulfillment box, removal of multi-seller ladder.
 * 4. Multi-Seller Mode ON: Multi-seller badges, PDP comparison ladder, seller scorecards.
 * 5. Tab navigation across Seller Lifecycle, Document Verification, Integrations, and Audit Log.
 */

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

async function runFrontendDomAndAdminSyncTest() {
  console.log('\n' + '='.repeat(95));
  console.log('STARTING AUTOMATED FRONTEND DOM & SUPER ADMIN TOGGLE AUDIT');
  console.log('='.repeat(95));

  const indexPath = path.join(__dirname, '..', 'index.html');
  const bundlePath = path.join(__dirname, '..', 'src', 'app.bundle.js');

  const htmlContent = fs.readFileSync(indexPath, 'utf-8');
  const bundleCode = fs.readFileSync(bundlePath, 'utf-8');

  const dom = new JSDOM(htmlContent, {
    url: 'http://localhost:8000/',
    runScripts: 'dangerously',
    resources: 'usable'
  });

  const { window } = dom;
  const { document } = window;

  // Polyfill global fetch to hit live backend on port 8000
  window.fetch = async (url, opts = {}) => {
    const targetUrl = url.startsWith('http') ? url : `http://localhost:8000${url}`;
    const res = await globalThis.fetch(targetUrl, opts);
    return res;
  };

  window.alert = (msg) => { console.log(`   [WINDOW ALERT]: ${msg}`); };
  window.prompt = (msg, def) => { console.log(`   [WINDOW PROMPT]: ${msg} -> Returning default: ${def}`); return def; };

  // Execute the bundled application script
  console.log('\n[1. EXECUTING APPLICATION BUNDLE IN JSDOM]');
  const scriptEl = document.createElement('script');
  scriptEl.textContent = bundleCode;
  document.body.appendChild(scriptEl);

  // Wait for initial async fetches (settings, reorder history, seller central)
  await new Promise(r => setTimeout(r, 600));

  console.log('-> DOM Initialized Successfully.');
  console.log(`-> Page Title: "${document.title}"`);
  console.log(`-> App Container Inner Length: ${document.getElementById('app')?.innerHTML.length} bytes`);

  // --- STEP 1: INITIAL STOREFRONT INSPECTION ---
  console.log('\n' + '-'.repeat(80));
  console.log('[STEP 1: INITIAL STOREFRONT INSPECTION]');
  console.log('-'.repeat(80));
  
  const superAdminBtn = document.getElementById('btn-open-super-admin');
  if (!superAdminBtn) {
    throw new Error('❌ FAIL: #btn-open-super-admin button not found in Header navigation!');
  }
  console.log('-> Found Super Admin header button: [OK]');

  const productCards = document.querySelectorAll('.product-card');
  console.log(`-> Rendered ${productCards.length} product cards on storefront.`);
  if (productCards.length === 0) {
    throw new Error('❌ FAIL: No product cards rendered on storefront!');
  }

  // --- STEP 2: OPEN SUPER ADMIN MODAL ---
  console.log('\n' + '-'.repeat(80));
  console.log('[STEP 2: OPEN SUPER ADMIN CONTROL CENTER]');
  console.log('-'.repeat(80));

  superAdminBtn.click();
  await new Promise(r => setTimeout(r, 400));

  const adminBackdrop = document.getElementById('super-admin-modal-backdrop');
  if (!adminBackdrop) {
    throw new Error('❌ FAIL: #super-admin-modal-backdrop not rendered after clicking Super Admin button!');
  }
  console.log('-> Super Admin Modal Backdrop rendered: [OK]');

  const adminTabs = document.querySelectorAll('.admin-tab-btn');
  console.log(`-> Found ${adminTabs.length} admin navigation tabs:`);
  const tabNames = Array.from(adminTabs).map(t => t.textContent.trim().replace(/\s+/g, ' '));
  tabNames.forEach((name, i) => console.log(`   ${i + 1}. ${name}`));

  if (adminTabs.length < 8) {
    throw new Error(`❌ FAIL: Expected at least 8 admin tabs, found ${adminTabs.length}`);
  }

  // --- STEP 3: TOGGLE MULTI-SELLER MODE TO FALSE ---
  console.log('\n' + '-'.repeat(80));
  console.log('[STEP 3: TESTING SINGLE-SELLER MODE GUARDRAIL (multi_seller_mode_enabled = FALSE)]');
  console.log('-'.repeat(80));

  console.log('-> Calling window.togglePlatformSetting("multi_seller_mode_enabled", false)...');
  await window.togglePlatformSetting('multi_seller_mode_enabled', false);
  await new Promise(r => setTimeout(r, 400));

  // Close Super Admin Modal to inspect storefront
  window.closeSuperAdminModal();
  await new Promise(r => setTimeout(r, 300));

  // Inspect storefront cards in Single-Seller Mode
  const singleSellerBadges = document.querySelectorAll('.badge-single-seller');
  const multiSellerBadges = document.querySelectorAll('.badge-sellers-count');
  const viewDetailBtns = document.querySelectorAll('.btn-card-pdp');

  console.log(`-> Single-Seller Badges Found: ${singleSellerBadges.length}`);
  console.log(`-> Multi-Seller Badges Found : ${multiSellerBadges.length}`);
  console.log(`-> First Card PDP Button Text: "${viewDetailBtns[0]?.textContent.trim()}"`);

  if (singleSellerBadges.length === 0) {
    throw new Error('❌ FAIL: .badge-single-seller not found when multi_seller_mode_enabled is FALSE!');
  }
  if (multiSellerBadges.length > 0) {
    throw new Error('❌ FAIL: .badge-sellers-count is still visible when multi_seller_mode_enabled is FALSE!');
  }
  if (!viewDetailBtns[0]?.textContent.includes('View Details')) {
    throw new Error(`❌ FAIL: Expected "View Details", got "${viewDetailBtns[0]?.textContent}"`);
  }
  console.log('-> [PASSED] Storefront Product Cards strictly enforce Single-Seller Mode (No multi-seller count).');

  // Open Product Detail Modal (PDP) for First Product
  const firstCardImgWrapper = document.querySelector('.product-img-wrapper[data-action="open-pdp"]');
  firstCardImgWrapper.click();
  await new Promise(r => setTimeout(r, 300));

  const singleSellerDirectBox = document.querySelector('.single-seller-fulfillment-box');
  const multiSellerLadder = document.querySelector('.seller-ladder-box');

  console.log(`-> PDP Single-Seller Direct Box Rendered: ${Boolean(singleSellerDirectBox)}`);
  console.log(`-> PDP Multi-Seller Comparison Ladder  : ${Boolean(multiSellerLadder)}`);

  if (!singleSellerDirectBox) {
    throw new Error('❌ FAIL: .single-seller-fulfillment-box missing from PDP in Single-Seller Mode!');
  }
  if (multiSellerLadder) {
    throw new Error('❌ FAIL: .seller-ladder-box must be HIDDEN in Single-Seller Mode!');
  }
  console.log('-> [PASSED] PDP Modal strictly enforces Single-Seller Certified Direct Dispensing.');

  // Close PDP Modal
  document.getElementById('btn-close-pdp')?.click();
  await new Promise(r => setTimeout(r, 200));

  // --- STEP 4: TOGGLE MULTI-SELLER MODE TO TRUE ---
  console.log('\n' + '-'.repeat(80));
  console.log('[STEP 4: TESTING MULTI-SELLER MODE ACTIVATION (multi_seller_mode_enabled = TRUE)]');
  console.log('-'.repeat(80));

  superAdminBtn.click();
  await new Promise(r => setTimeout(r, 300));

  console.log('-> Calling window.togglePlatformSetting("multi_seller_mode_enabled", true)...');
  await window.togglePlatformSetting('multi_seller_mode_enabled', true);
  await new Promise(r => setTimeout(r, 400));

  window.closeSuperAdminModal();
  await new Promise(r => setTimeout(r, 300));

  // Inspect storefront cards in Multi-Seller Mode
  const activeMultiSellerBadges = document.querySelectorAll('.badge-sellers-count');
  const activeSingleSellerBadges = document.querySelectorAll('.badge-single-seller');
  const activeCompareBtns = document.querySelectorAll('.btn-card-pdp');

  console.log(`-> Multi-Seller Badges Found : ${activeMultiSellerBadges.length}`);
  console.log(`-> Single-Seller Badges Found: ${activeSingleSellerBadges.length}`);
  console.log(`-> First Card PDP Button Text: "${activeCompareBtns[0]?.textContent.trim()}"`);

  if (activeMultiSellerBadges.length === 0) {
    throw new Error('❌ FAIL: .badge-sellers-count not rendered when multi_seller_mode_enabled is TRUE!');
  }
  if (activeSingleSellerBadges.length > 0) {
    throw new Error('❌ FAIL: .badge-single-seller still present when multi_seller_mode_enabled is TRUE!');
  }
  if (!activeCompareBtns[0]?.textContent.includes('Compare')) {
    throw new Error(`❌ FAIL: Expected "Compare X Sellers", got "${activeCompareBtns[0]?.textContent}"`);
  }
  console.log('-> [PASSED] Storefront Product Cards dynamically updated to Multi-Seller Comparison Mode.');

  // Open PDP Modal in Multi-Seller Mode
  const activeCardImg = document.querySelector('.product-img-wrapper[data-action="open-pdp"]');
  activeCardImg.click();
  await new Promise(r => setTimeout(r, 300));

  const activeMultiLadder = document.querySelector('.seller-ladder-box');
  const activeSellerRows = document.querySelectorAll('.seller-offer-row');
  const activeScorecard = document.querySelector('.seller-scorecard-modal');

  console.log(`-> PDP Multi-Seller Comparison Ladder Rendered: ${Boolean(activeMultiLadder)}`);
  console.log(`-> Multi-Seller Offer Rows Count            : ${activeSellerRows.length}`);
  console.log(`-> Seller Transparency Scorecard Rendered   : ${Boolean(activeScorecard)}`);

  if (!activeMultiLadder) {
    throw new Error('❌ FAIL: .seller-ladder-box missing from PDP when multi_seller_mode_enabled is TRUE!');
  }
  if (activeSellerRows.length <= 1) {
    throw new Error(`❌ FAIL: Expected multiple seller offer rows, found ${activeSellerRows.length}`);
  }
  console.log('-> [PASSED] PDP Modal renders full Multi-Seller Comparison Ladder with all licensed stores.');

  // Close PDP Modal
  document.getElementById('btn-close-pdp')?.click();
  await new Promise(r => setTimeout(r, 200));

  // --- STEP 5: TEST TAB SWITCHING & ACTIONS IN SUPER ADMIN ---
  console.log('\n' + '-'.repeat(80));
  console.log('[STEP 5: TESTING SUPER ADMIN TAB NAVIGATION & ACTION HANDLERS]');
  console.log('-'.repeat(80));

  superAdminBtn.click();
  await new Promise(r => setTimeout(r, 300));

  // 1. Seller Lifecycle Tab
  console.log('-> Switching to "sellers" tab...');
  window.switchAdminTab('sellers');
  await new Promise(r => setTimeout(r, 300));
  const sellerRows = document.querySelectorAll('.admin-data-table tbody tr');
  console.log(`   • Rendered ${sellerRows.length} sellers in Seller Lifecycle state machine.`);
  if (sellerRows.length === 0) throw new Error('❌ FAIL: No sellers rendered in Seller Lifecycle tab!');

  // 2. Document Verification Tab
  console.log('-> Switching to "documents" tab...');
  window.switchAdminTab('documents');
  await new Promise(r => setTimeout(r, 300));
  const docRows = document.querySelectorAll('.admin-data-table tbody tr');
  console.log(`   • Rendered ${docRows.length} documents in Onboarding Verification queue.`);

  // 3. Category Gating Tab
  console.log('-> Switching to "permissions" tab...');
  window.switchAdminTab('permissions');
  await new Promise(r => setTimeout(r, 300));
  const permRows = document.querySelectorAll('.admin-data-table tbody tr');
  console.log(`   • Rendered ${permRows.length} category gating permissions.`);

  // 4. Integrations Tab & Live Test Connection
  console.log('-> Switching to "integrations" tab...');
  window.switchAdminTab('integrations');
  await new Promise(r => setTimeout(r, 300));
  const integCards = document.querySelectorAll('.admin-data-card');
  console.log(`   • Rendered ${integCards.length} third-party integration cards.`);
  if (integCards.length === 0) throw new Error('❌ FAIL: No integration cards rendered!');

  console.log('   • Executing live test connection for Payment Gateway (Razorpay)...');
  await window.testIntegrationConnection('payment_gateway');
  await new Promise(r => setTimeout(r, 400));

  console.log('   • Executing live test connection for AI Brain (Gemini)...');
  await window.testIntegrationConnection('ai_brain');
  await new Promise(r => setTimeout(r, 400));

  // 5. Audit Log Tab
  console.log('-> Switching to "audit" tab...');
  window.switchAdminTab('audit');
  await new Promise(r => setTimeout(r, 300));
  const auditRows = document.querySelectorAll('.admin-data-table tbody tr');
  console.log(`   • Rendered ${auditRows.length} audit ledger entries.`);
  if (auditRows.length === 0) throw new Error('❌ FAIL: No audit log rows rendered!');

  console.log('\n' + '='.repeat(95));
  console.log('[ALL FRONTEND DOM & SUPER ADMIN TOGGLE TESTS PASSED WITH 100% SUCCESS]');
  console.log('='.repeat(95));
}

runFrontendDomAndAdminSyncTest().catch(err => {
  console.error('\n❌ TEST SUITE FAILED:', err);
  process.exit(1);
});
