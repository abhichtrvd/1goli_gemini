import { Product, SellerScorecard, DoctorConsultation, HealthProfile, Order } from './types';

export const SELLER_SCORECARDS: Record<string, SellerScorecard> = {
  'seller-apex': {
    sellerId: 'seller-apex',
    sellerName: 'Apex Homoeo Central (DL Lic #20B/314)',
    city: 'New Delhi (Connaught Place)',
    authenticityScore: 99.9,
    onTimeDeliverySla: 99.4,
    customerRating: 4.9,
    totalReviews: 8420,
    pharmacistOnStaff: true,
    returnRate: 0.2,
    licenseNo: 'DL-20B-314-2024'
  },
  'seller-reckeweg-direct': {
    sellerId: 'seller-reckeweg-direct',
    sellerName: 'Dr. Reckeweg Official Flagship Store',
    city: 'Noida (Sector 62 Hub)',
    authenticityScore: 100.0,
    onTimeDeliverySla: 98.8,
    customerRating: 4.95,
    totalReviews: 14200,
    pharmacistOnStaff: true,
    returnRate: 0.1,
    licenseNo: 'UP-20B-998-RECKE'
  },
  'seller-schwabe-official': {
    sellerId: 'seller-schwabe-official',
    sellerName: 'Schwabe India Direct Depot',
    city: 'Faridabad Industrial Hub',
    authenticityScore: 100.0,
    onTimeDeliverySla: 99.1,
    customerRating: 4.9,
    totalReviews: 11350,
    pharmacistOnStaff: true,
    returnRate: 0.15,
    licenseNo: 'HR-21B-440-SCHW'
  },
  'seller-shanti-express': {
    sellerId: 'seller-shanti-express',
    sellerName: 'Shanti Medicos Hyperlocal (<2h Delivery)',
    city: 'South Delhi (Greater Kailash)',
    authenticityScore: 99.2,
    onTimeDeliverySla: 97.9,
    customerRating: 4.8,
    totalReviews: 3200,
    pharmacistOnStaff: true,
    returnRate: 0.4,
    licenseNo: 'DL-20B-188-SHAN'
  },
  'seller-sbl-depot': {
    sellerId: 'seller-sbl-depot',
    sellerName: 'SBL Certified Distribution Hub',
    city: 'Ghaziabad Logistics Park',
    authenticityScore: 99.8,
    onTimeDeliverySla: 98.6,
    customerRating: 4.85,
    totalReviews: 9500,
    pharmacistOnStaff: true,
    returnRate: 0.3,
    licenseNo: 'UP-20B-712-SBL'
  }
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-arnica',
    name: 'Arnica Montana Dilution 30CH',
    hindiName: 'आर्निका मोंटाना (चोट, दर्द और मोच की अचूक दवा)',
    latinName: 'Arnica montana Linn.',
    brand: 'Dr. Willmar Schwabe Germany',
    category: 'dilution',
    form: 'Liquid Dilution in Extra Neutral Alcohol (ENA)',
    packSize: '30 ml sealed glass dropper bottle',
    defaultPotency: '30CH',
    availablePotencies: ['Q', '30CH', '200CH', '1M', '10M'],
    mrp: 140,
    bestPrice: 108,
    indicativeUses: [
      'Muscular soreness after physical exertion or trauma',
      'Bruises, ecchymosis, sprains, and blunt injuries',
      'Relieves post-surgical tenderness and shock',
      'Promotes micro-capillary healing and tissue recovery'
    ],
    symptomsHindi: ['chot dard', 'moch', 'shareer dard', 'neel padna', 'injury'],
    fullComposition: 'Arnica montana 30CH HPUS base in pure Grade-A neutral grain alcohol.',
    dosageGuide: '4 drops in 1 teaspoon water, thrice daily or as directed by homeopath.',
    verifiedByPharmacist: true,
    safetyWarning: 'Do not apply directly on broken open wounds. Dilution is for oral administration.',
    requiresPrescription: false,
    totalSellers: 4,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 30,
    daysSinceLastPurchase: 27,
    reorderUrgency: 'urgent',
    explainableReason: {
      triggerType: 'reorder_cycle',
      headline: '30-Day Refill Due in 3 Days',
      explanation: 'Because you bought Arnica 30CH on July 13th for muscle stiffness and typical 30ml course runs out in 30 days.'
    },
    sellerOffers: [
      {
        id: 'offer-arn-1',
        sellerId: 'seller-apex',
        sellerName: 'Apex Homoeo Central',
        sellerCity: 'New Delhi',
        sellerBadge: 'Super Saver',
        badgeType: 'best_price',
        price: 108,
        mrp: 140,
        discountPercent: 23,
        deliverySla: 'Tomorrow by 11:00 AM',
        deliveryDateEstimate: '10 Aug 2026, 11:00 AM',
        inStockCount: 48,
        isColdChain: true,
        batchExpiry: '04/2029',
        carrierPartner: 'Delhivery ColdAir'
      },
      {
        id: 'offer-arn-2',
        sellerId: 'seller-shanti-express',
        sellerName: 'Shanti Medicos Hyperlocal',
        sellerCity: 'South Delhi',
        sellerBadge: 'Express 2-Hr',
        badgeType: 'fastest_sla',
        price: 118,
        mrp: 140,
        discountPercent: 16,
        deliverySla: 'Today in 2 Hours (Hyperlocal)',
        deliveryDateEstimate: 'Today by 3:30 PM',
        inStockCount: 14,
        isColdChain: true,
        batchExpiry: '06/2029',
        carrierPartner: '1goli Express Hyperlocal'
      },
      {
        id: 'offer-arn-3',
        sellerId: 'seller-schwabe-official',
        sellerName: 'Schwabe India Direct Depot',
        sellerCity: 'Faridabad',
        sellerBadge: 'Official Brand Store',
        badgeType: 'official',
        price: 125,
        mrp: 140,
        discountPercent: 11,
        deliverySla: 'Tomorrow by 4:00 PM',
        deliveryDateEstimate: '10 Aug 2026, 4:00 PM',
        inStockCount: 200,
        isColdChain: true,
        batchExpiry: '11/2029',
        carrierPartner: 'BlueDart Air'
      }
    ],
    crossSuggestions: [
      { id: 'prod-sbl-arnica', name: 'SBL Arnica Montana 30CH (30ml)', brand: 'SBL India', price: 95 },
      { id: 'prod-reck-arnica', name: 'Dr. Reckeweg Arnica Montana 30CH (20ml)', brand: 'Dr. Reckeweg Germany', price: 175 }
    ],
    frequentlyPaired: [
      { id: 'prod-rhus-tox', name: 'Rhus Toxicodendron 200CH', reason: 'Synergistic for deep joint ache & morning stiffness', price: 115 }
    ]
  },
  {
    id: 'prod-nux-vomica',
    name: 'Nux Vomica Dilution 200CH',
    hindiName: 'नक्स वोमिका (गैस, एसिडिटी, कब्ज और बदहजमी)',
    latinName: 'Strychnos nux-vomica Linn.',
    brand: 'Dr. Reckeweg Germany',
    category: 'dilution',
    form: 'Sealed German Dropper Bottle',
    packSize: '20 ml',
    defaultPotency: '200CH',
    availablePotencies: ['30CH', '200CH', '1M', '10M'],
    mrp: 190,
    bestPrice: 155,
    indicativeUses: [
      'Chronic acidity, heartburn, sour eructations, and gastric distress',
      'Indigestion caused by irregular eating, spicy food, or sedentary lifestyle',
      'Morning nausea, feeling of incomplete bowel evacuation',
      'Restores healthy stomach motility and bile balance'
    ],
    symptomsHindi: ['pet dard', 'gas acidity', 'badhazmi', 'kabz', 'acidity'],
    fullComposition: 'Nux vomica 200CH in 90% v/v Extra Neutral Grain Alcohol.',
    dosageGuide: '3-4 drops in water at bedtime only, or as advised by physician.',
    verifiedByPharmacist: true,
    safetyWarning: 'Best taken at night. Avoid coffee, raw garlic, and strong mints 30 mins before/after.',
    requiresPrescription: false,
    totalSellers: 3,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 45,
    daysSinceLastPurchase: 42,
    reorderUrgency: 'urgent',
    explainableReason: {
      triggerType: 'health_profile',
      headline: 'Matches Your Acidity Profile',
      explanation: 'Recommended based on your digestive care preferences and chronic gastric reflux tags.'
    },
    sellerOffers: [
      {
        id: 'offer-nux-1',
        sellerId: 'seller-reckeweg-direct',
        sellerName: 'Dr. Reckeweg Official Flagship Store',
        sellerCity: 'Noida',
        sellerBadge: 'Official Brand Store',
        badgeType: 'official',
        price: 155,
        mrp: 190,
        discountPercent: 18,
        deliverySla: 'Tomorrow by 1:00 PM',
        deliveryDateEstimate: '10 Aug 2026, 1:00 PM',
        inStockCount: 82,
        isColdChain: true,
        batchExpiry: '08/2029',
        carrierPartner: 'BlueDart Express'
      },
      {
        id: 'offer-nux-2',
        sellerId: 'seller-apex',
        sellerName: 'Apex Homoeo Central',
        sellerCity: 'New Delhi',
        sellerBadge: 'Super Saver',
        badgeType: 'best_price',
        price: 158,
        mrp: 190,
        discountPercent: 17,
        deliverySla: 'Tomorrow by 11:00 AM',
        deliveryDateEstimate: '10 Aug 2026, 11:00 AM',
        inStockCount: 26,
        isColdChain: true,
        batchExpiry: '05/2029',
        carrierPartner: 'Delhivery Air'
      }
    ],
    frequentlyPaired: [
      { id: 'prod-r5-drops', name: 'Dr. Reckeweg R5 Stomach Drops', reason: 'Comprehensive relief for severe acidity & gastritis', price: 270 }
    ]
  },
  {
    id: 'prod-berberis-aquifolium',
    name: 'Berberis Aquifolium Mother Tincture Q',
    hindiName: 'बर्बेरिस एक्विफोलियम (साफ त्वचा, मुंहासे और चमक)',
    latinName: 'Mahonia aquifolium (Pursh) Nutt.',
    brand: 'Dr. Willmar Schwabe Germany',
    category: 'mother_tincture',
    form: 'Botanical Mother Tincture Liquid',
    packSize: '30 ml',
    defaultPotency: 'Q',
    availablePotencies: ['Q'],
    mrp: 230,
    bestPrice: 175,
    indicativeUses: [
      'Clears skin eruptions, acne vulgaris, and stubborn facial blemishes',
      'Stimulates hepatic detox to purify skin complexion from within',
      'Relieves dry, rough, scaly skin and dark pigmented spots',
      'Acts as a natural herbal blood purifier and glow enhancer'
    ],
    symptomsHindi: ['chehre ke daag', 'keel muhase', 'pimples', 'skin glow', 'rangat'],
    fullComposition: 'Fresh root bark extract of Berberis aquifolium in purified alcohol base.',
    dosageGuide: '10-15 drops in 1/4th cup lukewarm water, twice daily after meals.',
    verifiedByPharmacist: true,
    safetyWarning: 'For oral ingestion in water. Can also be applied topically diluted in rosewater.',
    requiresPrescription: false,
    totalSellers: 3,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 30,
    reorderUrgency: 'due_soon',
    explainableReason: {
      triggerType: 'symptom_pairing',
      headline: 'Top Rated for Skin Clarification',
      explanation: '98.6% of patients purchasing skin remedies report clear complexion after 4 weeks.'
    },
    sellerOffers: [
      {
        id: 'offer-ber-1',
        sellerId: 'seller-apex',
        sellerName: 'Apex Homoeo Central',
        sellerCity: 'New Delhi',
        sellerBadge: 'Super Saver',
        badgeType: 'best_price',
        price: 175,
        mrp: 230,
        discountPercent: 24,
        deliverySla: 'Tomorrow by 11:00 AM',
        deliveryDateEstimate: '10 Aug 2026, 11:00 AM',
        inStockCount: 65,
        isColdChain: true,
        batchExpiry: '12/2029',
        carrierPartner: 'Delhivery Air'
      }
    ]
  },
  {
    id: 'prod-r1-drops',
    name: 'Dr. Reckeweg R1 Glandular & Inflammation Drops',
    hindiName: 'डॉ. रेकवेग R1 ड्रॉप्स (गले में सूजन, टॉन्सिल और जलन)',
    latinName: 'Speciality Formulation Drops R1',
    brand: 'Dr. Reckeweg Germany',
    category: 'patent_drops',
    form: 'Speciality Oral Drops',
    packSize: '22 ml',
    defaultPotency: 'Standard',
    availablePotencies: ['Standard'],
    mrp: 310,
    bestPrice: 265,
    indicativeUses: [
      'Acute and subacute inflammation of throat, tonsils, and pharynx',
      'Swollen lymph nodes and glandular tenderness in neck',
      'Sudden feverish chills with dry, painful swallowing',
      'Contains Apis mellifica, Belladonna, Calcarea iodata, Hepar sulph'
    ],
    symptomsHindi: ['gala kharab', 'tonsils', 'khasi bukhar', 'throat pain', 'inflammation'],
    fullComposition: 'Apis mellifica D4, Belladonna D4, Calc iod D4, Hepar sulph D12, Kali bich D4, Marum ver D6, Merc corros D5, Phytolacca D4.',
    dosageGuide: '10-15 drops in a little water every 2 hours in acute states; reduced to 3 times daily as symptoms improve.',
    verifiedByPharmacist: true,
    safetyWarning: 'Keep away from strong sunlight and electromagnetic appliances.',
    requiresPrescription: false,
    totalSellers: 4,
    image: 'https://images.unsplash.com/photo-1576073719676-aa955fc6b889?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 20,
    reorderUrgency: 'refill_ready',
    explainableReason: {
      triggerType: 'symptom_pairing',
      headline: 'Seasonal Throat Defense',
      explanation: 'Surfaced due to seasonal weather change and high local search volume for sore throat in your pincode.'
    },
    sellerOffers: [
      {
        id: 'offer-r1-1',
        sellerId: 'seller-reckeweg-direct',
        sellerName: 'Dr. Reckeweg Official Flagship Store',
        sellerCity: 'Noida',
        sellerBadge: 'Official Brand Store',
        badgeType: 'official',
        price: 265,
        mrp: 310,
        discountPercent: 15,
        deliverySla: 'Tomorrow by 1:00 PM',
        deliveryDateEstimate: '10 Aug 2026, 1:00 PM',
        inStockCount: 110,
        isColdChain: true,
        batchExpiry: '07/2029',
        carrierPartner: 'BlueDart Air'
      },
      {
        id: 'offer-r1-2',
        sellerId: 'seller-shanti-express',
        sellerName: 'Shanti Medicos Hyperlocal',
        sellerCity: 'South Delhi',
        sellerBadge: 'Express 2-Hr',
        badgeType: 'fastest_sla',
        price: 279,
        mrp: 310,
        discountPercent: 10,
        deliverySla: 'Today in 2 Hours',
        deliveryDateEstimate: 'Today by 3:30 PM',
        inStockCount: 18,
        isColdChain: true,
        batchExpiry: '09/2029',
        carrierPartner: '1goli Express Hyperlocal'
      }
    ]
  },
  {
    id: 'prod-five-phos',
    name: 'Five Phos 6X Biochemic Nerve & Brain Tonic',
    hindiName: 'फाइव फॉस 6X (कमजोरी, थकान और दिमाग को ताकत)',
    latinName: 'Five Phosphate Tissue Salts',
    brand: 'SBL Sharda Boiron Laboratories',
    category: 'biochemic',
    form: 'Soluble Biochemic Tablets',
    packSize: '25 g (approx 250 micro-tablets)',
    defaultPotency: '6X',
    availablePotencies: ['3X', '6X', '12X'],
    mrp: 120,
    bestPrice: 94,
    indicativeUses: [
      'General debility, nervous exhaustion, fatigue, and burnout',
      'Restores vital cellular energy during convalescence after illness',
      'Enhances memory retention, focus, and restful sleep',
      'Combines Calc phos, Ferr phos, Kali phos, Mag phos, Nat phos'
    ],
    symptomsHindi: ['kamzori', 'thakan', 'energy', 'weakness', 'dimagi thakan'],
    fullComposition: 'Equal parts of Calcarea phosphorica 6X, Ferrum phosphoricum 6X, Kalium phosphoricum 6X, Magnesium phosphoricum 6X, Natrum phosphoricum 6X.',
    dosageGuide: '4 tablets dissolved on tongue, 3 to 4 times a day.',
    verifiedByPharmacist: true,
    safetyWarning: 'Biochemic tissue salts dissolve smoothly. Safe for all ages including children.',
    requiresPrescription: false,
    totalSellers: 3,
    image: 'https://images.unsplash.com/photo-1550572017-edb799884483?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 30,
    daysSinceLastPurchase: 18,
    reorderUrgency: 'due_soon',
    explainableReason: {
      triggerType: 'reorder_cycle',
      headline: 'Course 60% Completed',
      explanation: 'You purchased on July 22nd. 12 days remaining in your standard nerve vitality cycle.'
    },
    sellerOffers: [
      {
        id: 'offer-5p-1',
        sellerId: 'seller-sbl-depot',
        sellerName: 'SBL Certified Distribution Hub',
        sellerCity: 'Ghaziabad',
        sellerBadge: 'Official Brand Store',
        badgeType: 'official',
        price: 94,
        mrp: 120,
        discountPercent: 22,
        deliverySla: 'Tomorrow by 12:00 PM',
        deliveryDateEstimate: '10 Aug 2026, 12:00 PM',
        inStockCount: 140,
        isColdChain: false,
        batchExpiry: '03/2030',
        carrierPartner: 'Delhivery'
      }
    ]
  },
  {
    id: 'prod-rhus-tox',
    name: 'Rhus Toxicodendron Dilution 200CH',
    hindiName: 'रस टॉक्स 200CH (जोड़ों का दर्द, गठिया और सुबह की अकड़न)',
    latinName: 'Toxicodendron pubescens Mill.',
    brand: 'Dr. Willmar Schwabe Germany',
    category: 'dilution',
    form: 'Liquid Dilution in ENA',
    packSize: '30 ml',
    defaultPotency: '200CH',
    availablePotencies: ['30CH', '200CH', '1M'],
    mrp: 145,
    bestPrice: 112,
    indicativeUses: [
      'Joint stiffness and aching pain worse during first motion, better on continued walking',
      'Rheumatic pain aggravated in cold, damp weather or rainy season',
      'Ligament sprains, tendon soreness, and lower back strain'
    ],
    symptomsHindi: ['jod dard', 'gathiya', 'joint pain', 'stiffness', 'morning stiffness'],
    fullComposition: 'Rhus toxicodendron 200CH HPUS in neutral spirit base.',
    dosageGuide: '4 drops twice daily in morning and evening.',
    verifiedByPharmacist: true,
    safetyWarning: 'Protect from moisture and intense odors.',
    requiresPrescription: false,
    totalSellers: 3,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 30,
    reorderUrgency: 'refill_ready',
    explainableReason: {
      triggerType: 'health_profile',
      headline: 'Matched with Joint Care Profile',
      explanation: 'Surfaced because your health profile contains joint stiffness & monsoon sensitivity tags.'
    },
    sellerOffers: [
      {
        id: 'offer-rhus-1',
        sellerId: 'seller-apex',
        sellerName: 'Apex Homoeo Central',
        sellerCity: 'New Delhi',
        sellerBadge: 'Super Saver',
        badgeType: 'best_price',
        price: 112,
        mrp: 145,
        discountPercent: 23,
        deliverySla: 'Tomorrow by 11:00 AM',
        deliveryDateEstimate: '10 Aug 2026, 11:00 AM',
        inStockCount: 52,
        isColdChain: true,
        batchExpiry: '06/2029',
        carrierPartner: 'Delhivery Air'
      }
    ]
  },
  {
    id: 'prod-cantharis',
    name: 'Cantharis Dilution 30CH (Burns & Urinary Ease)',
    hindiName: 'कैन्थारिस 30CH (जलन, छाले और पेशाब में जलन)',
    latinName: 'Lytta vesicatoria',
    brand: 'SBL Sharda Boiron Laboratories',
    category: 'dilution',
    form: 'Liquid Dilution',
    packSize: '30 ml',
    defaultPotency: '30CH',
    availablePotencies: ['30CH', '200CH'],
    mrp: 115,
    bestPrice: 88,
    indicativeUses: [
      'Intense burning pain, scalds, sunburns, and blister formation',
      'Acute urinary tract discomfort with burning micturition'
    ],
    symptomsHindi: ['jalan', 'chhale', 'burns', 'peshab me jalan', 'uti'],
    fullComposition: 'Cantharis 30CH HPUS.',
    dosageGuide: '4 drops in 1 teaspoon water every 3 hours during acute burning.',
    verifiedByPharmacist: true,
    safetyWarning: 'Consult doctor if urinary fever persists beyond 24 hours.',
    requiresPrescription: false,
    totalSellers: 2,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 15,
    sellerOffers: [
      {
        id: 'offer-can-1',
        sellerId: 'seller-sbl-depot',
        sellerName: 'SBL Certified Distribution Hub',
        sellerCity: 'Ghaziabad',
        sellerBadge: 'Super Saver',
        badgeType: 'best_price',
        price: 88,
        mrp: 115,
        discountPercent: 23,
        deliverySla: 'Tomorrow by 12:00 PM',
        deliveryDateEstimate: '10 Aug 2026, 12:00 PM',
        inStockCount: 40,
        isColdChain: true,
        batchExpiry: '04/2029',
        carrierPartner: 'Delhivery'
      }
    ]
  },
  {
    id: 'prod-thuja',
    name: 'Thuja Occidentalis 200CH (Warts & Skin Growths)',
    hindiName: 'थूजा ऑक्सीडेंटालिस 200CH (मस्से और त्वचा की ओवरग्रोथ)',
    latinName: 'Thuja occidentalis Linn.',
    brand: 'Dr. Reckeweg Germany',
    category: 'dilution',
    form: 'Liquid Dilution',
    packSize: '20 ml',
    defaultPotency: '200CH',
    availablePotencies: ['30CH', '200CH', '1M'],
    mrp: 190,
    bestPrice: 158,
    indicativeUses: [
      'Specific constitutional remedy for skin warts, polypoid growths, and corns',
      'Regulates abnormal skin cell proliferation'
    ],
    symptomsHindi: ['massa', 'warts', 'corns', 'polyps', 'skin growth'],
    fullComposition: 'Thuja occidentalis 200CH.',
    dosageGuide: '4 drops once daily on an empty stomach in morning.',
    verifiedByPharmacist: true,
    safetyWarning: 'Oral administration only. Consistent use for 6-8 weeks recommended.',
    requiresPrescription: false,
    totalSellers: 3,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80',
    consumptionDays: 60,
    sellerOffers: [
      {
        id: 'offer-thu-1',
        sellerId: 'seller-reckeweg-direct',
        sellerName: 'Dr. Reckeweg Official Flagship Store',
        sellerCity: 'Noida',
        sellerBadge: 'Official Brand Store',
        badgeType: 'official',
        price: 158,
        mrp: 190,
        discountPercent: 17,
        deliverySla: 'Tomorrow by 1:00 PM',
        deliveryDateEstimate: '10 Aug 2026, 1:00 PM',
        inStockCount: 70,
        isColdChain: true,
        batchExpiry: '10/2029',
        carrierPartner: 'BlueDart Air'
      }
    ]
  }
];

export const MOCK_DOCTORS: DoctorConsultation[] = [
  {
    id: 'doc-1',
    name: 'Dr. Ananya Sharma, MD (Hom)',
    degrees: 'BHMS (Gold Medalist), MD (Homeopathy - Delhi Univ)',
    experienceYears: 16,
    specialty: 'Chronic Allergies, Pediatrics & Constitutional Healing',
    fee: 499,
    rating: 4.96,
    totalConsultations: 12400,
    languages: ['Hindi', 'English', 'Punjabi'],
    nextAvailableSlot: 'Today in 15 mins (Live Video/Audio)',
    avatar: 'https://images.unsplash.com/photo-1594824813589-cf7782b535d8?w=200&auto=format&fit=crop&q=80'
  },
  {
    id: 'doc-2',
    name: 'Dr. Rajeshwar Banerjee, BHMS',
    degrees: 'BHMS (NIH Kolkata), PG Hom (London)',
    experienceYears: 24,
    specialty: 'Arthritis, Gastric Disorders & Chronic Skin Conditions',
    fee: 599,
    rating: 4.92,
    totalConsultations: 28900,
    languages: ['Hindi', 'Bengali', 'English'],
    nextAvailableSlot: 'Today at 4:30 PM',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_HEALTH_PROFILE: HealthProfile = {
  name: 'Abhishek Roy',
  age: 34,
  gender: 'Male',
  chronicConditions: ['Gastric Acidity / Reflux', 'Mild Morning Joint Stiffness', 'Seasonal Dust Allergy'],
  activeRemedies: ['Nux Vomica 200CH (Night)', 'Arnica Montana 30CH (Post-workout)', 'Five Phos 6X (Daily tonic)'],
  preferredLanguage: 'hinglish',
  preferredPincode: '110001',
  allowExplainableAI: true
};

export const INITIAL_ORDERS: Order[] = [
  {
    orderId: '1GOLI-98421',
    idempotencyKey: 'idem-key-98421-2026',
    createdAt: '08 Aug 2026, 09:30 AM',
    items: [
      {
        product: MOCK_PRODUCTS[0], // Arnica
        selectedPotency: '30CH',
        selectedOffer: MOCK_PRODUCTS[0].sellerOffers[0],
        quantity: 1
      },
      {
        product: MOCK_PRODUCTS[1], // Nux Vomica
        selectedPotency: '200CH',
        selectedOffer: MOCK_PRODUCTS[1].sellerOffers[0],
        quantity: 1
      }
    ],
    totalMrp: 330,
    totalDiscount: 67,
    subtotal: 263,
    deliveryFee: 0,
    finalTotal: 263,
    deliveryAddress: {
      name: 'Abhishek Roy',
      phone: '+91 98765 43210',
      pincode: '110001',
      addressLine: 'Flat 4B, Green Park Towers',
      city: 'New Delhi',
      state: 'Delhi'
    },
    deliveryEstimate: 'Today by 2:00 PM',
    carrierPartner: 'Hyperlocal 1goli Courier (Cold-Chain Box #19)',
    paymentMode: 'UPI_AUTO',
    status: 'OUT_FOR_DELIVERY',
    isPrescriptionVerified: true,
    milestones: [
      { title: 'Order Placed (Idempotent Lock Active)', timestamp: '09:30 AM', completed: true, description: 'Order recorded with zero double-charge guarantee' },
      { title: 'Registered Homeopath Verified Batch', timestamp: '09:45 AM', completed: true, description: 'Batch #29188 verified for 100% seal integrity' },
      { title: 'Cold-Chain Insulated Packing Complete', timestamp: '10:15 AM', completed: true, description: 'Packed in anti-radiation tamper-evident bubble pod' },
      { title: 'Dispatched via Hyperlocal Hub', timestamp: '11:00 AM', completed: true, description: 'Handed over to rider (Vehicle DL-1S-7729)' },
      { title: 'Out for Delivery (1.2 km away)', timestamp: '01:15 PM', completed: true, description: 'Delivery agent is arriving at your gate' }
    ]
  }
];
