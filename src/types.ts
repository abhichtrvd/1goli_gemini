export type ProductCategory = 
  | 'dilution' 
  | 'mother_tincture' 
  | 'biochemic' 
  | 'trituration' 
  | 'patent_drops' 
  | 'cosmetic' 
  | 'otc' 
  | 'devices';

export type Potency = 'Q' | '3X' | '6X' | '12X' | '30CH' | '200CH' | '1M' | '10M' | 'CM' | 'Standard';

export interface SellerOffer {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerCity: string;
  sellerBadge: 'Super Saver' | 'Express 2-Hr' | 'Official Brand Store' | 'Top Rated Local';
  badgeType: 'best_price' | 'fastest_sla' | 'official' | 'top_rated';
  price: number;
  mrp: number;
  discountPercent: number;
  deliverySla: string; // e.g. "Today in 2 hrs" or "Tomorrow by 11 AM"
  deliveryDateEstimate: string; // e.g. "10 Aug 2026, 2:00 PM"
  inStockCount: number;
  isColdChain: boolean;
  batchExpiry: string;
  carrierPartner: string; // e.g. "Hyperlocal 1goli Courier" or "BlueDart ColdChain"
}

export interface SellerScorecard {
  sellerId: string;
  sellerName: string;
  city: string;
  authenticityScore: number; // e.g. 99.8%
  onTimeDeliverySla: number; // e.g. 98.4%
  customerRating: number; // e.g. 4.9
  totalReviews: number;
  pharmacistOnStaff: boolean;
  returnRate: number; // e.g. 0.4%
  licenseNo: string;
}

export interface ExplainableReason {
  triggerType: 'reorder_cycle' | 'symptom_pairing' | 'potency_ladder' | 'health_profile';
  headline: string;
  explanation: string;
  iconName?: string;
}

export interface Product {
  id: string;
  name: string;
  hindiName: string;
  latinName: string;
  brand: string;
  category: ProductCategory;
  form: string; // "Liquid Dilution", "Globules", "Drops", "Sugar Pellets", "Ointment"
  packSize: string; // "30 ml", "100 ml", "25 g"
  defaultPotency: Potency;
  availablePotencies: Potency[];
  mrp: number;
  bestPrice: number;
  indicativeUses: string[];
  symptomsHindi: string[];
  fullComposition: string;
  dosageGuide: string;
  verifiedByPharmacist: boolean;
  safetyWarning: string;
  requiresPrescription: boolean;
  totalSellers: number;
  image: string;
  consumptionDays: number; // Standard course duration, e.g. 30 days
  daysSinceLastPurchase?: number;
  reorderUrgency?: 'urgent' | 'due_soon' | 'refill_ready';
  explainableReason?: ExplainableReason;
  sellerOffers: SellerOffer[];
  crossSuggestions?: { id: string; name: string; brand: string; price: number }[];
  frequentlyPaired?: { id: string; name: string; reason: string; price: number }[];
}

export interface CartItem {
  product: Product;
  selectedPotency: Potency;
  selectedOffer: SellerOffer;
  quantity: number;
}

export interface Prescription {
  id: string;
  patientName: string;
  doctorName: string;
  hospitalOrClinic: string;
  uploadDate: string;
  verifiedStatus: 'verified' | 'pending_review' | 'rejected';
  remedyList: { remedyName: string; potency: string; dosage: string }[];
  imageUrl?: string;
}

export interface DoctorConsultation {
  id: string;
  name: string;
  degrees: string; // e.g. "BHMS, MD (Homeopathy), Gold Medalist"
  experienceYears: number;
  specialty: string;
  fee: number;
  rating: number;
  totalConsultations: number;
  languages: string[];
  nextAvailableSlot: string;
  avatar: string;
}

export interface OrderMilestone {
  title: string;
  timestamp: string;
  completed: boolean;
  description: string;
}

export interface Order {
  orderId: string;
  idempotencyKey: string;
  createdAt: string;
  items: CartItem[];
  totalMrp: number;
  totalDiscount: number;
  subtotal: number;
  deliveryFee: number;
  finalTotal: number;
  deliveryAddress: {
    name: string;
    phone: string;
    pincode: string;
    addressLine: string;
    city: string;
    state: string;
  };
  deliveryEstimate: string;
  carrierPartner: string;
  paymentMode: 'UPI_AUTO' | 'UPI_QR' | 'CARDS' | 'NETBANKING' | 'COD';
  status: 'PLACED' | 'PHARMACIST_VERIFIED' | 'PACKED' | 'DISPATCHED' | 'OUT_FOR_DELIVERY' | 'DELIVERED';
  milestones: OrderMilestone[];
  isPrescriptionVerified: boolean;
}

export interface HealthProfile {
  name: string;
  age: number;
  gender: string;
  chronicConditions: string[];
  activeRemedies: string[];
  preferredLanguage: 'en' | 'hi' | 'hinglish' | 'bn' | 'ta' | 'mr';
  preferredPincode: string;
  allowExplainableAI: boolean;
}
