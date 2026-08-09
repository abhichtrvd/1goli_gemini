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
import { renderDoctorConsultModal } from './components/DoctorConsultModal';
import { renderWhatsAppSimulator } from './components/WhatsAppSimulator';
import { renderHealthProfileModal } from './components/HealthProfileModal';
import { renderOrderTrackingModal } from './components/OrderTrackingModal';
import { renderAgenticAPIDrawer } from './components/AgenticAPIDrawer';

class OneGoliApp {
  private products: Product[] = MOCK_PRODUCTS;
  private searchEngine: SemanticSearchEngine = new SemanticSearchEngine(MOCK_PRODUCTS);
  private healthProfile: HealthProfile = INITIAL_HEALTH_PROFILE;
  private orders: Order[] = INITIAL_ORDERS;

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

    // 4. Personalized Reorder Rail (Buy Again)
    html += renderReorderRail(reorderProducts);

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
        ${filteredProducts.map(p => renderProductCard(p, this.selectedPotencyMap)).join('')}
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
        this.selectedPdpOfferId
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
      html += renderDoctorConsultModal();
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
      btn.addEventListener('click', (e) => {
        const time = (e.currentTarget as HTMLElement).getAttribute('data-time');
        this.showToast(`Doctor video consultation booked for ${time}. Digital Rx will inject to cart.`);
        this.isDoctorModalOpen = false;
        this.render();
      });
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

    document.getElementById('btn-wa-quick-reorder')?.addEventListener('click', () => {
      this.waMessages.push({ from: 'user', text: 'Repeat last month Arnica 30 bottle', time: 'Just now' });
      this.render();
      setTimeout(() => {
        this.waMessages.push({ 
          from: 'bot', 
          text: '✅ Arnica Montana 30CH (Schwabe 30ml) order confirm ho gaya hai! Delivery address: Flat 4B, Green Park. Total: ₹108. UPI Link: 1goli@icici', 
          time: 'Just now' 
        });
        this.render();
      }, 800);
    });

    document.getElementById('btn-wa-quick-symptom')?.addEventListener('click', () => {
      this.waMessages.push({ from: 'user', text: 'पेट दर्द और गैस की दवा भेजो', time: 'Just now' });
      this.render();
      setTimeout(() => {
        this.waMessages.push({ 
          from: 'bot', 
          text: '🩺 Nux Vomica 200CH (Dr. Reckeweg) sabse upyogi hai. Price: ₹155 (18% off). Kya 2-ghante mein deliver karein?', 
          time: 'Just now' 
        });
        this.render();
      }, 800);
    });

    document.getElementById('btn-wa-send')?.addEventListener('click', () => {
      const input = document.getElementById('wa-custom-input') as HTMLInputElement;
      if (input && input.value.trim()) {
        const text = input.value.trim();
        this.waMessages.push({ from: 'user', text, time: 'Just now' });
        input.value = '';
        this.render();
        setTimeout(() => {
          this.waMessages.push({ 
            from: 'bot', 
            text: `Aapke message "${text}" ke liye 1goli pharmacist batch check kar rahe hain. 2 minutes mein reply milega.`, 
            time: 'Just now' 
          });
          this.render();
        }, 800);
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

    setTimeout(() => {
      if (this.isRecordingVoice) {
        this.voiceTranscript = 'Recognized: "पेट दर्द और गैस की दवा" (Stomach ache & gas)';
        this.render();

        setTimeout(() => {
          this.isRecordingVoice = false;
          this.searchQuery = 'pet dard';
          this.render();
        }, 1200);
      }
    }, 1500);
  }
}

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new OneGoliApp();
  app.render();
});
