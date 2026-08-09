(function() {
  'use strict';

  // 1. SELLER SCORECARDS
  const SELLER_SCORECARDS = {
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

  // 2. MOCK CATALOG DATA
  const MOCK_PRODUCTS = [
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

  const MOCK_DOCTORS = [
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

  const SYMPTOM_DICTIONARY = {
    'pet dard': { remedies: ['prod-nux-vomica', 'prod-r1-drops'], hindiLabel: 'पेट दर्द, गैस और बदहजमी', englishDescription: 'Stomach Ache, Gastric Spasm & Acid Indigestion' },
    'gas': { remedies: ['prod-nux-vomica'], hindiLabel: 'गैस और एसिडिटी', englishDescription: 'Acidity, Heartburn & Flatulence' },
    'acidity': { remedies: ['prod-nux-vomica'], hindiLabel: 'खट्टी डकार और सीने में जलन', englishDescription: 'Hyperacidity & Sour Eructations' },
    'chot': { remedies: ['prod-arnica', 'prod-cantharis'], hindiLabel: 'चोट, मोच और अंदरूनी दर्द', englishDescription: 'Blunt Injury, Bruises & Muscular Shock' },
    'dard': { remedies: ['prod-arnica', 'prod-rhus-tox'], hindiLabel: 'मांसपेशियों और जोड़ों का दर्द', englishDescription: 'Body Ache, Soreness & Joint Stiffness' },
    'moch': { remedies: ['prod-arnica', 'prod-rhus-tox'], hindiLabel: 'पैर में मोच और खिंचाव', englishDescription: 'Sprains, Strains & Ligament Soreness' },
    'gala kharab': { remedies: ['prod-r1-drops'], hindiLabel: 'गला खराब, टॉन्सिल और दर्द', englishDescription: 'Sore Throat, Swollen Tonsils & Pharyngitis' },
    'tonsils': { remedies: ['prod-r1-drops'], hindiLabel: 'टॉन्सिल्स में सूजन और निगलने में दर्द', englishDescription: 'Tonsillitis & Glandular Tender Neck' },
    'chehre ke daag': { remedies: ['prod-berberis-aquifolium'], hindiLabel: 'कील मुंहासे और चेहरे के काले दाग', englishDescription: 'Acne, Pimples, Blemishes & Clear Glow' },
    'pimples': { remedies: ['prod-berberis-aquifolium'], hindiLabel: 'मुंहासे और तैलीय त्वचा', englishDescription: 'Facial Acne Vulgaris & Rough Skin' },
    'kamzori': { remedies: ['prod-five-phos'], hindiLabel: 'शारीरिक और मानसिक कमजोरी', englishDescription: 'Physical Exhaustion, Fatigue & Vitality Loss' },
    'thakan': { remedies: ['prod-five-phos'], hindiLabel: 'दिनभर की थकान और तनाव', englishDescription: 'Chronic Fatigue & Brain Fog' },
    'jod dard': { remedies: ['prod-rhus-tox', 'prod-arnica'], hindiLabel: 'गठिया और घुटनों का दर्द', englishDescription: 'Rheumatic Joint Stiffness & Arthritis' },
    'jalan': { remedies: ['prod-cantharis'], hindiLabel: 'जलन, आग से छाले और पेशाब में जलन', englishDescription: 'Burns, Scalds & Burning Micturition' },
    'massa': { remedies: ['prod-thuja'], hindiLabel: 'मस्से और मस्सों की रोकथाम', englishDescription: 'Warts, Polyps & Skin Overgrowths' }
  };

  const CATEGORIES = [
    { id: 'all', label: 'All Medicines', subtext: 'Catalog Core', svgIcon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>' },
    { id: 'dilution', label: 'Dilutions', subtext: 'Schwabe & SBL', svgIcon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>' },
    { id: 'mother_tincture', label: 'Mother Tinctures', subtext: 'Botanical Extracts (Q)', svgIcon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 0-7.54 16.59L12 22l7.54-3.41A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>' },
    { id: 'patent_drops', label: 'Patent & R-Drops', subtext: 'R1 to R89 Drops', svgIcon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>' },
    { id: 'biochemic', label: 'Biochemics', subtext: 'Tissue Salts (6X)', svgIcon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>' }
  ];

  // 3. MAIN APPLICATION CLASS
  class OneGoliApp {
    constructor() {
      this.products = MOCK_PRODUCTS;
      this.activeCategory = 'all';
      this.selectedPotencyMap = {};
      this.cart = [];
      this.searchQuery = '';
      this.currentLang = 'en';
      this.currentPincode = '110001';
      this.isPrescriptionUploaded = true;

      // Modals
      this.isSearchModalOpen = false;
      this.isPdpModalOpen = false;
      this.selectedPdpProduct = null;
      this.selectedPdpPotency = '30CH';
      this.selectedPdpOfferId = '';
      this.isCartOpen = false;
      this.isDoctorModalOpen = false;
      this.isWaModalOpen = false;
      this.isProfileModalOpen = false;
      this.isOrdersModalOpen = false;
      this.isAgentApiOpen = false;
      this.isRecordingVoice = false;
      this.voiceTranscript = '';

      // Super Admin Control Center State (Part B Platform Governance)
      this.isSuperAdminOpen = false;
      this.superAdminTab = 'toggles';
      this.adminSettings = {
        multi_seller_mode_enabled: false,
        nearest_seller_routing_enabled: false,
        homeopathy_enabled: true,
        ayurvedic_enabled: false,
        allopathic_enabled: false,
        unani_enabled: false,
        siddha_enabled: false,
        devices_enabled: false,
        otc_general_enabled: false,
        pharmacist_only_rx_review: false
      };
      this.adminSellers = [];
      this.adminDocs = [];
      this.adminPerms = [];
      this.adminRxs = [];
      this.adminLogs = [];

      this.healthProfile = {
        name: 'Abhishek Roy',
        age: 34,
        gender: 'Male',
        chronicConditions: ['Gastric Acidity / Reflux', 'Mild Morning Joint Stiffness', 'Seasonal Dust Allergy'],
        activeRemedies: ['Nux Vomica 200CH (Night)', 'Arnica Montana 30CH (Post-workout)', 'Five Phos 6X (Daily tonic)'],
        preferredLanguage: 'hinglish',
        preferredPincode: '110001',
        allowExplainableAI: true
      };

      this.orders = [
        {
          orderId: '1GOLI-98421',
          idempotencyKey: 'idem-key-98421-2026',
          createdAt: '08 Aug 2026, 09:30 AM',
          items: [
            { product: this.products[0], selectedPotency: '30CH', selectedOffer: this.products[0].sellerOffers[0], quantity: 1 },
            { product: this.products[1], selectedPotency: '200CH', selectedOffer: this.products[1].sellerOffers[0], quantity: 1 }
          ],
          totalMrp: 330,
          totalDiscount: 67,
          subtotal: 263,
          deliveryFee: 0,
          finalTotal: 263,
          deliveryAddress: { name: 'Abhishek Roy', phone: '+91 98765 43210', pincode: '110001', addressLine: 'Flat 4B, Green Park Towers', city: 'New Delhi', state: 'Delhi' },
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

      this.waMessages = [
        { from: 'bot', text: 'Namaste Abhishek ji! 1goli WhatsApp Pharmacy mein aapka swagat hai. Aap voice note bhej kar ya text likh kar homeopathic dawai mangwa sakte hain.', time: '1:10 PM' }
      ];

      this.loadCart();
      this.initDefaultPotencies();
    }

    initDefaultPotencies() {
      for (const p of this.products) {
        if (!this.selectedPotencyMap[p.id]) {
          this.selectedPotencyMap[p.id] = p.defaultPotency;
        }
      }
    }

    loadCart() {
      try {
        const saved = localStorage.getItem('1goli_cart');
        if (saved) {
          this.cart = JSON.parse(saved);
        } else {
          this.cart = [
            { product: this.products[0], selectedPotency: '30CH', selectedOffer: this.products[0].sellerOffers[0], quantity: 1 }
          ];
        }
      } catch (e) {
        console.warn(e);
      }
    }

    saveCart() {
      try {
        localStorage.setItem('1goli_cart', JSON.stringify(this.cart));
      } catch (e) {
        console.warn(e);
      }
    }

    showToast(msg) {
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
      setTimeout(() => { toast.remove(); }, 3500);
    }

    search(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        return this.products.map(p => ({ product: p, relevanceScore: 1.0, matchReason: 'Featured in your health profile' }));
      }

      let extractedPotency = undefined;
      const potencyMatch = q.match(/\b(q|3x|6x|12x|30|30ch|200|200ch|1m|10m)\b/i);
      let cleanedQuery = q;
      if (potencyMatch) {
        const pFound = potencyMatch[1].toUpperCase();
        extractedPotency = pFound.endsWith('CH') || pFound === 'Q' || pFound.endsWith('X') || pFound.endsWith('M') ? pFound : `${pFound}CH`;
        cleanedQuery = q.replace(potencyMatch[0], '').trim();
      }

      const results = [];
      let matchedSymptomRemedyIds = [];
      let symptomReason = '';
      for (const [symptomKey, data] of Object.entries(SYMPTOM_DICTIONARY)) {
        if (q.includes(symptomKey) || symptomKey.includes(cleanedQuery)) {
          matchedSymptomRemedyIds.push(...data.remedies);
          symptomReason = `Symptom match: ${data.hindiLabel} (${data.englishDescription})`;
        }
      }

      for (const product of this.products) {
        let score = 0;
        let reason = '';
        const nameLower = product.name.toLowerCase();
        const hindiLower = product.hindiName.toLowerCase();
        const latinLower = product.latinName.toLowerCase();
        const brandLower = product.brand.toLowerCase();
        const usesLower = product.indicativeUses.join(' ').toLowerCase();
        const hindiSymptoms = product.symptomsHindi.join(' ').toLowerCase();

        if (nameLower.includes(cleanedQuery)) {
          score += 80;
          reason = `Direct medicine match for "${cleanedQuery}"`;
        } else if (latinLower.includes(cleanedQuery)) {
          score += 70;
          reason = `Botanical latin match for "${product.latinName}"`;
        } else if (hindiLower.includes(cleanedQuery) || hindiSymptoms.includes(cleanedQuery)) {
          score += 75;
          reason = `Hindi symptom match: ${product.hindiName.split('(')[0]}`;
        } else if (brandLower.includes(cleanedQuery)) {
          score += 60;
          reason = `Official manufacturer store: ${product.brand}`;
        } else if (usesLower.includes(cleanedQuery)) {
          score += 50;
          reason = `Therapeutic indication match`;
        }

        if (matchedSymptomRemedyIds.includes(product.id)) {
          score += 90;
          reason = symptomReason || 'High-confidence symptom resolution';
        }

        if (extractedPotency && product.availablePotencies.includes(extractedPotency)) {
          score += 20;
        }

        if (score > 0) {
          results.push({ product, relevanceScore: score, matchReason: reason, highlightedPotency: extractedPotency });
        }
      }

      results.sort((a, b) => b.relevanceScore - a.relevanceScore);
      return results;
    }

    render() {
      const root = document.getElementById('app');
      if (!root) return;

      const filteredProducts = this.activeCategory === 'all' 
        ? this.products 
        : this.products.filter(p => p.category === this.activeCategory);

      const reorderProducts = this.products.filter(p => p.daysSinceLastPurchase !== undefined);
      const searchResults = this.search(this.searchQuery);

      let html = `
      <!-- 1. Header -->
      <header class="header-wrapper">
        <div class="top-bar">
          <div class="container top-bar-inner">
            <div class="top-bar-left">
              <div class="pincode-picker" id="btn-pincode-picker">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Deliver to <strong>${this.currentPincode} (Delhi NCR)</strong> &bull; <span style="color:#6EE7B7">Hyperlocal in 2 hrs</span></span>
              </div>
            </div>
            <div class="top-bar-right">
              <span style="font-size:0.75rem; color:#A7F3D0; display:flex; align-items:center; gap:4px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22L12 2zm0 3.5l7.5 13H4.5L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>
                100% Genuine Pharmacy Certified
              </span>
              <select class="lang-selector" id="select-language">
                <option value="en" ${this.currentLang === 'en' ? 'selected' : ''}>English</option>
                <option value="hi" ${this.currentLang === 'hi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
                <option value="hinglish" ${this.currentLang === 'hinglish' ? 'selected' : ''}>Hinglish</option>
                <option value="bn" ${this.currentLang === 'bn' ? 'selected' : ''}>বাংলা (Bengali)</option>
                <option value="ta" ${this.currentLang === 'ta' ? 'selected' : ''}>தமிழ் (Tamil)</option>
              </select>
              <button class="header-action-btn" id="btn-open-wa" style="color:#A7F3D0; padding:2px 8px; font-size:0.75rem;">WhatsApp Order</button>
              <button class="header-action-btn" id="btn-open-agent-api" style="color:#93C5FD; padding:2px 8px; font-size:0.75rem;">Agentic API</button>
              <button class="header-action-btn" id="btn-open-super-admin" style="background:#1E293B; color:#F59E0B; border:1px solid #F59E0B; padding:2px 10px; font-size:0.75rem; border-radius:4px; font-weight:700; display:flex; align-items:center; gap:4px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Super Admin
              </button>
            </div>
          </div>
        </div>

        <div class="main-header">
          <div class="container main-header-inner">
            <a href="#" class="brand-logo" id="btn-brand-home">
              <div class="brand-symbol"><span>1</span></div>
              <div>
                <div style="display:flex; align-items:baseline;">
                  <span class="brand-name">1goli</span>
                  <span class="brand-badge">Health</span>
                </div>
                <div style="font-size:0.625rem; font-weight:700; color:var(--color-primary-600); letter-spacing:0.5px;">
                  HOMEOPATHY & TRUST COMMERCE
                </div>
              </div>
            </a>

            <!-- Dominant Search Bar (Amazon / Google High-Converting UX) -->
            <div class="search-container">
              <div class="search-input-wrapper" id="main-search-bar-trigger">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5" style="margin-right:6px;">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input type="text" class="search-input" id="header-search-input" placeholder="Search medicine (e.g. 'Arnica 30'), symptom ('pet dard', 'gala kharab'), or brand..." readonly />
                <div class="search-actions">
                  <button class="btn-search-voice" id="btn-trigger-voice" title="Speak in Hindi/English (Voice Search)">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
                    </svg>
                  </button>
                  <button class="btn-search-lens" id="btn-trigger-visual" title="Visual Prescription / Bottle Scanner">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>
                    </svg>
                  </button>
                  <button class="btn-search-submit" id="btn-submit-search">Find</button>
                </div>
              </div>
            </div>

            <!-- Header Actions -->
            <div class="header-actions">
              <button class="header-action-btn" id="btn-open-doctor-consult">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/>
                </svg>
                <span>Doctor Consult</span>
              </button>
              <button class="header-action-btn" id="btn-open-health-profile">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <span>Health Profile</span>
              </button>
              <button class="header-action-btn" id="btn-open-orders">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                <span>Track Orders</span>
              </button>
              <button class="header-action-btn" id="btn-open-cart" style="background-color:var(--color-primary-50); padding:8px 12px; border-radius:var(--radius-pill);">
                <div style="position:relative; display:flex; align-items:center;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.2">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  ${this.cart.length > 0 ? `<span class="badge-count">${this.cart.length}</span>` : ''}
                </div>
                <span style="font-weight:700; color:var(--color-primary-900);">Cart</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- 2. Trust Strip -->
      <section class="trust-strip">
        <div class="container">
          <div class="trust-strip-inner">
            <div class="trust-item">
              <div class="trust-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></div>
              <div><div class="trust-text-primary">100% Genuine Pharmacy Certified</div><div class="trust-text-secondary">Licensed DL-20B/314 &bull; Direct Brand Stock</div></div>
            </div>
            <div class="trust-item">
              <div class="trust-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></div>
              <div><div class="trust-text-primary">Insulated Cold-Chain Packing</div><div class="trust-text-secondary">Protected from heat & radiation in transit</div></div>
            </div>
            <div class="trust-item">
              <div class="trust-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M9 14l2 2 4-4"/></svg></div>
              <div><div class="trust-text-primary">Pharmacist Verified Batches</div><div class="trust-text-secondary">Every seal checked before dispatch</div></div>
            </div>
            <div class="trust-item">
              <div class="trust-icon-box"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
              <div><div class="trust-text-primary">Hyperlocal 2-Hour Delivery</div><div class="trust-text-secondary">Real-time carrier SLA & zero double-charge</div></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Main Container -->
      <main class="container" style="flex:1;">
        <!-- Personalized Reorder Rail ("Buy Again") -->
        <section class="reorder-rail-section">
          <div class="section-header">
            <div class="section-title-wrap">
              <h2 class="section-title">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>
                </svg>
                Personalized Reorder & 30-Day Refill Due
              </h2>
              <p class="section-subtitle">Based on your course consumption cycle &mdash; never run out of regular dilutions</p>
            </div>
            <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-600); cursor:pointer;" id="btn-view-all-refills">
              Manage Health Reminders &rarr;
            </div>
          </div>

          <div class="reorder-grid">
            ${reorderProducts.map(prod => {
              const topOffer = prod.sellerOffers[0];
              const isUrgent = prod.reorderUrgency === 'urgent';
              const badgeClass = isUrgent ? 'cycle-due-urgent' : 'cycle-due-soon';
              const badgeText = isUrgent ? `Refill due in ${30 - (prod.daysSinceLastPurchase || 27)} days` : 'Course active (60%)';
              return `
              <div class="reorder-card">
                <span class="reorder-cycle-badge ${badgeClass}"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>${badgeText}</span>
                <img src="${prod.image}" alt="${prod.name}" class="reorder-img" />
                <div class="reorder-info">
                  <div>
                    <div class="reorder-name">${prod.name}</div>
                    <div class="reorder-potency">${prod.brand} &bull; ${prod.defaultPotency}</div>
                    <div style="font-size:0.6875rem; color:var(--color-primary-700); margin-top:2px;">${prod.explainableReason?.headline || 'Standard 30-day course'}</div>
                  </div>
                  <div class="reorder-bottom">
                    <div class="reorder-price">&#8377;${topOffer.price} <span style="font-size:0.75rem; font-weight:500; color:var(--color-text-muted); text-decoration:line-through;">&#8377;${prod.mrp}</span></div>
                    <button class="btn-one-tap-reorder" data-reorder-id="${prod.id}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>1-Tap Reorder</button>
                  </div>
                </div>
              </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Category Rail (Icon-First) -->
        <section class="category-rail-section">
          <div class="category-rail">
            ${CATEGORIES.map(cat => `
              <div class="category-pill ${this.activeCategory === cat.id ? 'active' : ''}" data-category-id="${cat.id}">
                <div class="category-icon-box">${cat.svgIcon}</div>
                <div class="category-label">${cat.label}</div>
                <div class="category-subtext">${cat.subtext}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Product Grid -->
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
          ${filteredProducts.map(p => {
            const activePot = this.selectedPotencyMap[p.id] || p.defaultPotency;
            const bestOffer = p.sellerOffers[0];
            const fastestOffer = p.sellerOffers.find(o => o.badgeType === 'fastest_sla') || bestOffer;
            const explainableTag = p.explainableReason ? `
              <div class="explainable-ai-tag" title="${p.explainableReason.explanation}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/></svg>
                <span><strong>AI Context:</strong> ${p.explainableReason.headline}</span>
              </div>
            ` : '';
            return `
            <div class="product-card" data-product-id="${p.id}">
              <div class="card-top-badges">
                <span style="font-size:0.6875rem; color:var(--color-primary-700); font-weight:700;">100% Genuine Seal</span>
                <span class="badge-sellers-count">${p.totalSellers} Sellers from &#8377;${p.bestPrice}</span>
              </div>
              <div class="product-img-wrapper" data-action="open-pdp" data-product-id="${p.id}">
                <img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" />
              </div>
              <div class="product-brand">${p.brand}</div>
              <h3 class="product-title" data-action="open-pdp" data-product-id="${p.id}">${p.name}</h3>
              <div class="product-indications">${p.indicativeUses.slice(0, 2).join(' &bull; ')}</div>
              ${explainableTag}
              <div class="potency-selector">
                ${p.availablePotencies.map(pot => `
                  <button class="potency-pill ${activePot === pot ? 'active' : ''}" data-action="select-potency" data-product-id="${p.id}" data-potency="${pot}">${pot}</button>
                `).join('')}
              </div>
              <div class="card-price-ladder">
                <div class="price-row">
                  <span class="current-price">&#8377;${bestOffer.price}</span>
                  <span class="original-mrp">&#8377;${p.mrp}</span>
                  <span class="discount-badge">${bestOffer.discountPercent}% OFF</span>
                </div>
                <div class="seller-sla-preview">
                  <span class="sla-fastest"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>${fastestOffer.deliverySla}</span>
                  <span style="font-size:0.6875rem; color:var(--color-text-muted);">${bestOffer.sellerName.split(' ')[0]} Store</span>
                </div>
                <div class="card-action-row">
                  <button class="btn-card-pdp" data-action="open-pdp" data-product-id="${p.id}">Compare ${p.totalSellers} Sellers</button>
                  <button class="btn-card-add" data-action="quick-add" data-product-id="${p.id}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>Add</button>
                </div>
              </div>
            </div>
            `;
          }).join('')}
        </div>
      </main>

      <!-- 4. Footer -->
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

      <!-- Modals & Drawers Rendering -->
      `;

      // Search Modal
      if (this.isSearchModalOpen) {
        html += `
        <div class="modal-overlay active" id="search-modal-overlay">
          <div class="modal-container search-modal-container">
            <button class="btn-modal-close" id="btn-close-search-modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div style="padding:var(--space-xl);">
              ${this.isRecordingVoice ? `
                <div class="voice-waveform-box">
                  <div style="font-size:0.875rem; font-weight:700; color:#A7F3D0;">1goli Voice Commerce &bull; Listening in Hindi / Hinglish / English...</div>
                  <div class="waveform-visualizer">
                    <div class="waveform-bar"></div><div class="waveform-bar"></div><div class="waveform-bar"></div><div class="waveform-bar"></div><div class="waveform-bar"></div><div class="waveform-bar"></div><div class="waveform-bar"></div><div class="waveform-bar"></div>
                  </div>
                  <div class="live-transcript-text">&ldquo;${this.voiceTranscript}&rdquo;</div>
                  <button class="btn-search-submit" id="btn-stop-voice" style="background-color:#EF4444; border-radius:var(--radius-pill); font-size:0.8125rem; padding:6px 16px;">Done Speaking</button>
                </div>
              ` : ''}

              <div class="search-input-wrapper" style="margin-bottom:16px;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5" style="margin-right:6px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input type="text" class="search-input" id="modal-search-input" placeholder="Type symptom (e.g. 'pet dard', 'gala kharab'), potency, or medicine..." value="${this.searchQuery}" autofocus />
                <button class="btn-search-voice" id="btn-modal-voice"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg></button>
              </div>

              <div style="margin-bottom:16px;">
                <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">QUICK SYMPTOM SEARCH (HINDI / HINGLISH NLU):</div>
                <div class="symptom-quick-chips">
                  <span class="symptom-chip" data-search-term="pet dard">पेट दर्द व गैस (Acidity)</span>
                  <span class="symptom-chip" data-search-term="chot dard">चोट, मोच व सूजन (Arnica)</span>
                  <span class="symptom-chip" data-search-term="gala kharab">गला खराब व टॉन्सिल्स (R1)</span>
                  <span class="symptom-chip" data-search-term="chehre ke daag">कील मुंहासे व निखार (Berberis)</span>
                  <span class="symptom-chip" data-search-term="kamzori">थकान व कमजोरी (Five Phos)</span>
                  <span class="symptom-chip" data-search-term="jod dard">जोड़ों का दर्द व अकड़न (Rhus Tox)</span>
                  <span class="symptom-chip" data-search-term="jalan">जलन व छाले (Cantharis)</span>
                </div>
              </div>

              <div>
                <div style="font-size:0.8125rem; font-weight:800; color:var(--color-primary-900); margin-bottom:8px; display:flex; justify-content:space-between;">
                  <span>Semantic Search Results (${searchResults.length} Remedies Found)</span>
                  <span style="font-size:0.6875rem; color:var(--color-success-emerald);">pgvector Hybrid Scored</span>
                </div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${searchResults.map(res => `
                    <div class="seller-offer-row" data-action="open-pdp" data-product-id="${res.product.id}" style="cursor:pointer;">
                      <div style="display:flex; gap:10px; align-items:center;">
                        <img src="${res.product.image}" alt="${res.product.name}" style="width:44px; height:44px; object-fit:contain; border-radius:4px; background-color:var(--color-canvas);" />
                        <div>
                          <div style="font-weight:700; color:var(--color-primary-900); font-size:0.875rem;">${res.product.name}</div>
                          <div style="font-size:0.6875rem; color:var(--color-primary-700);">${res.matchReason} ${res.highlightedPotency ? `&bull; Potency <strong>${res.highlightedPotency}</strong>` : ''}</div>
                        </div>
                      </div>
                      <div style="text-align:right;">
                        <div style="font-weight:800; color:var(--color-primary-900);">&#8377;${res.product.bestPrice}</div>
                        <div style="font-size:0.6875rem; color:var(--color-text-muted);">${res.product.totalSellers} Sellers</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
        `;
      }

      // PDP Modal
      if (this.isPdpModalOpen && this.selectedPdpProduct) {
        const prod = this.selectedPdpProduct;
        const activeOffer = prod.sellerOffers.find(o => o.id === this.selectedPdpOfferId) || prod.sellerOffers[0];
        const scorecard = SELLER_SCORECARDS[activeOffer.sellerId];

        html += `
        <div class="modal-overlay active" id="pdp-modal-overlay">
          <div class="modal-container">
            <button class="btn-modal-close" id="btn-close-pdp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div class="pdp-grid">
              <div class="pdp-gallery">
                <div class="pdp-main-img-box"><img src="${prod.image}" alt="${prod.name}" class="pdp-main-img" /></div>
                <div style="background-color:var(--color-primary-50); border:1px solid var(--color-primary-100); border-radius:var(--radius-md); padding:12px;">
                  <div style="display:flex; align-items:center; gap:6px; font-weight:700; color:var(--color-primary-900); font-size:0.8125rem;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-primary-600)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    100% Genuine Manufacturer Batch Guarantee
                  </div>
                  <div style="font-size:0.6875rem; color:var(--color-text-secondary); margin-top:3px;">
                    Direct procurement from ${prod.brand}. Cold-chain temperature checked and sealed in radiation-shield tamper pouch.
                  </div>
                </div>
              </div>

              <div>
                <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); text-transform:uppercase;">${prod.brand} &bull; ${prod.form}</div>
                <h1 style="font-size:1.5rem; margin:4px 0 8px; color:var(--color-primary-900);">${prod.name}</h1>
                <div style="font-size:0.875rem; color:var(--color-primary-700); font-weight:600; margin-bottom:12px;">${prod.hindiName}</div>

                <div style="margin-bottom:16px;">
                  <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900); margin-bottom:6px;">Select Potency:</div>
                  <div class="potency-selector">
                    ${prod.availablePotencies.map(p => `
                      <button class="potency-pill ${this.selectedPdpPotency === p ? 'active' : ''}" data-action="pdp-change-potency" data-potency="${p}">${p}</button>
                    `).join('')}
                  </div>
                </div>

                <!-- Multi-Seller Price Comparison Ladder -->
                <div class="seller-ladder-box">
                  <div class="ladder-header">
                    <div class="ladder-title">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                      Multi-Seller Price & SLA Comparison Ladder (${prod.sellerOffers.length} Stores)
                    </div>
                    <span style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">Live Verified Pricing</span>
                  </div>

                  ${prod.sellerOffers.map(offer => {
                    const isSelected = offer.id === activeOffer.id;
                    let badgeHtml = '';
                    if (offer.badgeType === 'best_price') badgeHtml = '<span class="seller-badge-pill badge-best-price">Lowest Price</span>';
                    if (offer.badgeType === 'fastest_sla') badgeHtml = '<span class="seller-badge-pill badge-fastest-sla">Fastest 2-Hr</span>';
                    if (offer.badgeType === 'official') badgeHtml = '<span class="seller-badge-pill badge-top-rated">Official Depot</span>';

                    return `
                    <div class="seller-offer-row ${isSelected ? 'selected' : ''}" data-action="select-seller-offer" data-offer-id="${offer.id}">
                      <div class="seller-meta">
                        <div class="seller-name-row">
                          <input type="radio" name="pdp_seller" ${isSelected ? 'checked' : ''} />
                          <span>${offer.sellerName}</span>
                          ${badgeHtml}
                        </div>
                        <div class="seller-score-summary">${offer.sellerCity} &bull; SLA: <strong>${offer.deliverySla}</strong> &bull; Batch Exp: ${offer.batchExpiry}</div>
                      </div>
                      <div class="seller-price-col">
                        <div class="seller-offer-price">&#8377;${offer.price}</div>
                        <div class="seller-offer-sla">${offer.discountPercent}% OFF</div>
                      </div>
                    </div>
                    `;
                  }).join('')}
                </div>

                <!-- Seller Scorecard -->
                ${scorecard ? `
                <div class="seller-scorecard-modal">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900);">Seller Transparency Scorecard: ${scorecard.sellerName.split(' ')[0]}</div>
                    <span style="font-size:0.6875rem; color:var(--color-text-muted);">DL: ${scorecard.licenseNo}</span>
                  </div>
                  <div class="score-grid">
                    <div class="score-stat-box"><div class="score-stat-val">${scorecard.authenticityScore}%</div><div class="score-stat-lbl">Authenticity Record</div></div>
                    <div class="score-stat-box"><div class="score-stat-val">${scorecard.onTimeDeliverySla}%</div><div class="score-stat-lbl">On-Time Dispatch</div></div>
                    <div class="score-stat-box"><div class="score-stat-val">&#9733; ${scorecard.customerRating}</div><div class="score-stat-lbl">${scorecard.totalReviews.toLocaleString()} Verified Reviews</div></div>
                  </div>
                </div>
                ` : ''}

                <div style="display:flex; gap:10px; margin-top:20px;">
                  <button class="btn-card-add" id="btn-pdp-add-to-cart" style="flex:2; padding:14px; font-size:1rem; justify-content:center;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                    Add to Cart (&nbsp;&#8377;${activeOffer.price}&nbsp;)
                  </button>
                  <button class="btn-card-pdp" id="btn-pdp-notify-drop" style="flex:1; padding:14px; font-size:0.8125rem;">Notify Price Drop</button>
                </div>

                <div class="remedy-spec-box">
                  <h4 style="font-size:0.9375rem; color:var(--color-primary-900); margin-bottom:8px;">Structured Clinical Specifications</h4>
                  <div class="remedy-spec-row"><div class="remedy-spec-label">Composition</div><div class="remedy-spec-val">${prod.fullComposition}</div></div>
                  <div class="remedy-spec-row"><div class="remedy-spec-label">Indications</div><div class="remedy-spec-val">${prod.indicativeUses.join(', ')}</div></div>
                  <div class="remedy-spec-row"><div class="remedy-spec-label">Dosage Guide</div><div class="remedy-spec-val">${prod.dosageGuide}</div></div>
                  <div class="remedy-spec-row"><div class="remedy-spec-label">AI Safety Notice</div><div class="remedy-spec-val" style="color:var(--color-alert-amber);">${prod.safetyWarning}</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        `;
      }

      // Cart Drawer
      if (this.isCartOpen) {
        const subtotal = this.cart.reduce((acc, item) => acc + (item.selectedOffer.price * item.quantity), 0);
        const totalMrp = this.cart.reduce((acc, item) => acc + (item.product.mrp * item.quantity), 0);
        const totalDiscount = totalMrp - subtotal;
        const deliveryFee = subtotal > 500 ? 0 : 40;
        const finalTotal = subtotal + deliveryFee;

        html += `
        <div class="drawer-overlay active" id="cart-drawer-overlay">
          <div class="drawer-container">
            <div class="drawer-header">
              <div class="drawer-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                Your Cart (${this.cart.length} ${this.cart.length === 1 ? 'Item' : 'Items'})
              </div>
              <button class="btn-modal-close" id="btn-close-cart" style="position:static;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div class="drawer-body">
              ${this.cart.length === 0 ? `
                <div style="text-align:center; padding:40px 20px;">
                  <h3 style="color:var(--color-primary-900); font-size:1.125rem; margin-bottom:6px;">Your cart is empty</h3>
                  <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">Search homeopathic dilutions, mother tinctures, or biochemic salts.</p>
                  <button class="btn-search-submit" id="btn-cart-browse" style="padding:10px 24px;">Browse Remedies</button>
                </div>
              ` : `
                <div style="background-color:var(--color-primary-50); border-radius:var(--radius-md); padding:10px 12px; margin-bottom:14px; font-size:0.75rem; color:var(--color-primary-900);">
                  <div style="display:flex; justify-content:space-between; font-weight:700; margin-bottom:2px;">
                    <span>Consolidated Hyperlocal Dispatch</span>
                    <span style="color:var(--color-success-emerald);">SLA: Today by 3:30 PM</span>
                  </div>
                  <div>Delivering to Pincode <strong>${this.currentPincode}</strong> via Hyperlocal Cold-Chain Courier</div>
                </div>

                <div>
                  ${this.cart.map((item, idx) => `
                    <div class="cart-item-card">
                      <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" />
                      <div class="cart-item-details">
                        <div>
                          <div class="cart-item-name">${item.product.name} (${item.selectedPotency})</div>
                          <div class="cart-item-seller">Seller: ${item.selectedOffer.sellerName.split(' ')[0]} &bull; Batch Exp: ${item.selectedOffer.batchExpiry}</div>
                        </div>
                        <div class="cart-qty-row">
                          <div style="font-weight:800; color:var(--color-primary-900);">
                            &#8377;${item.selectedOffer.price * item.quantity}
                            <span style="font-size:0.6875rem; font-weight:500; color:var(--color-text-muted); text-decoration:line-through;">&#8377;${item.product.mrp * item.quantity}</span>
                          </div>
                          <div class="qty-counter">
                            <button class="qty-btn" data-action="cart-decrease" data-index="${idx}">&minus;</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" data-action="cart-increase" data-index="${idx}">&#43;</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>

                <div class="rx-upload-box">
                  <div class="rx-upload-header">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                    ${this.isPrescriptionUploaded ? 'Prescription Verified & Attached' : 'Attach Prescription for Instant Sign-off'}
                  </div>
                  <div class="rx-upload-text">
                    ${this.isPrescriptionUploaded ? 'Your doctor prescription is digitally verified and secured in your encrypted vault.' : 'Have a prescription? Upload photo for 2-minute pharmacist review.'}
                  </div>
                  <div class="rx-upload-btn-row">
                    <button class="btn-upload-rx" id="btn-inline-upload-rx">${this.isPrescriptionUploaded ? '&#10003; Re-Upload Photo' : 'Upload Rx Photo'}</button>
                    <button class="btn-consult-doctor-link" id="btn-cart-consult-doctor">Consult Doctor (&#8377;499)</button>
                  </div>
                </div>

                <div style="margin-top:20px;">
                  <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900); margin-bottom:8px;">Select Payment Method (UPI Default):</div>
                  <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">
                    <label style="border:1px solid var(--color-primary-600); background-color:var(--color-primary-50); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:700; cursor:pointer;">
                      <input type="radio" name="payment_mode" value="UPI_AUTO" checked />
                      <span>UPI FastPay (QR / VPA)</span>
                    </label>
                    <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                      <input type="radio" name="payment_mode" value="CARDS" />
                      <span>Cards / NetBanking</span>
                    </label>
                  </div>
                </div>
              `}
            </div>

            ${this.cart.length > 0 ? `
            <div class="drawer-footer">
              <div class="bill-summary-row"><span>Item Total (MRP)</span><span>&#8377;${totalMrp}</span></div>
              <div class="bill-summary-row"><span>Direct Pharmacy Savings</span><span style="color:var(--color-success-emerald); font-weight:700;">-&#8377;${totalDiscount}</span></div>
              <div class="bill-summary-row"><span>Cold-Chain Insulated Shipping</span><span>${deliveryFee === 0 ? '<strong style="color:var(--color-success-emerald);">FREE</strong>' : `&#8377;${deliveryFee}`}</span></div>
              <div class="bill-total-row"><span>To Pay</span><span>&#8377;${finalTotal}</span></div>

              <button class="btn-idempotent-checkout" id="btn-submit-idempotent-order">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                Pay &bull; &#8377;${finalTotal} (Idempotent Atomic Checkout)
              </button>

              <div class="idempotency-lock-notice">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Protected by Idempotency Key: Zero double-charging, real-time inventory lock
              </div>
            </div>
            ` : ''}
          </div>
        </div>
        `;
      }

      // Doctor Consult Modal
      if (this.isDoctorModalOpen) {
        html += `
        <div class="modal-overlay active" id="doctor-modal-overlay">
          <div class="modal-container" style="max-width:680px;">
            <button class="btn-modal-close" id="btn-close-doctor-modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div style="padding:var(--space-xl);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-success-emerald);"></div>
                <span style="font-size:0.75rem; font-weight:700; color:var(--color-success-emerald); text-transform:uppercase;">Live Homeopath Tele-Clinic</span>
              </div>
              <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px;">Consult Certified Homeopath Doctors</h2>
              <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
                Digital consultation flows directly into verified remedy prescriptions in your cart. Zero diagnostic AI hallucination.
              </p>
              <div style="display:flex; flex-direction:column; gap:16px;">
                ${MOCK_DOCTORS.map(doc => `
                  <div class="doctor-card">
                    <img src="${doc.avatar}" alt="${doc.name}" class="doctor-avatar" />
                    <div class="doctor-info">
                      <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <div>
                          <h3 class="doctor-name">${doc.name}</h3>
                          <div class="doctor-degree">${doc.degrees} &bull; ${doc.experienceYears} Years Exp</div>
                        </div>
                        <div style="text-align:right;">
                          <div style="font-size:1.125rem; font-weight:800; color:var(--color-primary-900);">&#8377;${doc.fee}</div>
                          <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">${doc.rating} &#9733; (${doc.totalConsultations.toLocaleString()}+)</div>
                        </div>
                      </div>
                      <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:6px;"><strong>Specialization:</strong> ${doc.specialty}</div>
                      <div class="doctor-slots-grid">
                        <button class="slot-btn active" data-action="book-slot" data-doc-id="${doc.id}" data-time="Now (Instant Video)">Now (Instant Video)</button>
                        <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-time="Today 4:30 PM">Today 4:30 PM</button>
                        <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-time="Tomorrow 10 AM">Tomorrow 10 AM</button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
        `;
      }

      // WhatsApp Simulator Modal
      if (this.isWaModalOpen) {
        html += `
        <div class="modal-overlay active" id="wa-modal-overlay">
          <div class="modal-container" style="max-width:540px; background-color:#F0F2F5;">
            <button class="btn-modal-close" id="btn-close-wa-modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div style="background-color:#075E54; color:#FFFFFF; padding:16px 20px; border-top-left-radius:var(--radius-xl); border-top-right-radius:var(--radius-xl); display:flex; align-items:center; gap:12px;">
              <div style="width:40px; height:40px; border-radius:50%; background-color:#128C7E; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.125rem;">1g</div>
              <div>
                <div style="font-weight:700; font-size:0.9375rem; display:flex; align-items:center; gap:4px;">1goli Official WhatsApp Pharmacy</div>
                <div style="font-size:0.6875rem; color:#A7F3D0;">Verified Business &bull; Instant Voice & Text Ordering</div>
              </div>
            </div>
            <div style="padding:16px;">
              <div class="wa-chat-window">
                ${this.waMessages.map(msg => `
                  <div class="wa-msg ${msg.from === 'user' ? 'wa-msg-out' : 'wa-msg-in'}">
                    <div>${msg.text}</div>
                    <div class="wa-msg-time">${msg.time} ${msg.from === 'user' ? '&#10003;&#10003;' : ''}</div>
                  </div>
                `).join('')}
              </div>
              <div style="margin-top:12px; display:flex; gap:6px; flex-wrap:wrap;">
                <button class="symptom-chip" id="btn-wa-quick-reorder" style="background-color:#E2F7CB; color:#075E54; font-weight:700;">1. "Repeat last month Arnica 30"</button>
                <button class="symptom-chip" id="btn-wa-quick-symptom" style="background-color:#FFFFFF; color:#075E54;">2. "पेट दर्द और गैस की दवा भेजो"</button>
              </div>
              <div style="margin-top:14px; display:flex; gap:8px;">
                <input type="text" id="wa-custom-input" placeholder="Type message in Hindi / English..." style="flex:1; padding:10px 14px; border-radius:20px; border:1px solid #CBD5E1; font-size:0.875rem; background:#FFFFFF; outline:none;" />
                <button class="btn-search-voice" id="btn-wa-send" style="background-color:#075E54; color:#FFFFFF; width:42px; height:42px;">
                  <svg width="18" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        `;
      }

      // Health Profile Modal
      if (this.isProfileModalOpen) {
        html += `
        <div class="modal-overlay active" id="profile-modal-overlay">
          <div class="modal-container" style="max-width:580px;">
            <button class="btn-modal-close" id="btn-close-profile-modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div style="padding:var(--space-xl);">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-primary-600);"></div>
                <span style="font-size:0.75rem; font-weight:700; color:var(--color-primary-600); text-transform:uppercase;">Opt-in Encrypted Profile</span>
              </div>
              <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px;">Personal & Family Health Profile</h2>
              <div style="background-color:var(--color-surface-alt); border-radius:var(--radius-md); padding:14px; margin-bottom:16px;">
                <div style="font-weight:700; color:var(--color-primary-900); font-size:0.9375rem; margin-bottom:10px;">${this.healthProfile.name} (${this.healthProfile.age} Yrs &bull; ${this.healthProfile.gender})</div>
                <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:6px;"><strong>Tracked Chronic Care:</strong></div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
                  ${this.healthProfile.chronicConditions.map(c => `<span class="symptom-chip" style="background:#FFF; border:1px solid var(--color-border-medium);">${c}</span>`).join('')}
                </div>
              </div>
              <div style="border:1px solid var(--color-border-light); border-radius:var(--radius-md); padding:14px;">
                <div style="font-size:0.875rem; font-weight:700; color:var(--color-primary-900); margin-bottom:4px;">Explainable AI Transparency</div>
                <label style="display:flex; align-items:center; gap:8px; font-size:0.8125rem; color:var(--color-primary-900); font-weight:600; cursor:pointer;">
                  <input type="checkbox" checked />
                  <span>Enable transparent recommendation reasons on PDP and Search</span>
                </label>
              </div>
              <button class="btn-search-submit" id="btn-save-profile" style="width:100%; margin-top:20px; padding:12px;">Save Profile Preferences</button>
            </div>
          </div>
        </div>
        `;
      }

      // Order Tracking Modal
      if (this.isOrdersModalOpen && this.orders.length > 0) {
        const order = this.orders[0];
        html += `
        <div class="modal-overlay active" id="orders-modal-overlay">
          <div class="modal-container" style="max-width:620px;">
            <button class="btn-modal-close" id="btn-close-orders-modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div style="padding:var(--space-xl);">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                <div>
                  <span style="font-size:0.6875rem; font-weight:800; background-color:var(--color-success-light); color:var(--color-success-emerald); padding:2px 8px; border-radius:var(--radius-pill); text-transform:uppercase;">
                    ${order.status.replace(/_/g, ' ')}
                  </span>
                  <h2 style="font-size:1.25rem; color:var(--color-primary-900); margin-top:4px;">Order #${order.orderId}</h2>
                  <div style="font-size:0.75rem; color:var(--color-text-muted);">Placed on ${order.createdAt} &bull; Idempotent Key: <code style="font-family:var(--font-family-mono); font-size:0.6875rem;">${order.idempotencyKey.slice(0, 16)}...</code></div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:1.25rem; font-weight:800; color:var(--color-primary-900);">&#8377;${order.finalTotal}</div>
                  <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">Paid via ${order.paymentMode}</div>
                </div>
              </div>

              <div style="background-color:var(--color-primary-50); border:1px solid var(--color-primary-100); border-radius:var(--radius-md); padding:12px; margin-bottom:20px;">
                <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.8125rem; color:var(--color-primary-900);">
                  <span>Carrier SLA: ${order.carrierPartner}</span>
                  <span style="color:var(--color-success-emerald);">${order.deliveryEstimate}</span>
                </div>
              </div>

              <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:24px; position:relative; padding-left:24px; border-left:2px solid var(--color-primary-600);">
                ${order.milestones.map(m => `
                  <div style="position:relative;">
                    <div style="position:absolute; left:-31px; top:0; width:12px; height:12px; border-radius:50%; background-color:${m.completed ? 'var(--color-primary-600)' : 'var(--color-border-medium)'}; border:2px solid #FFFFFF;"></div>
                    <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.875rem; color:var(--color-primary-900);">
                      <span>${m.title}</span>
                      <span style="font-size:0.75rem; color:var(--color-text-muted);">${m.timestamp}</span>
                    </div>
                    <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:2px;">${m.description}</div>
                  </div>
                `).join('')}
              </div>

              <div style="display:flex; gap:10px;">
                <button class="btn-card-add" id="btn-reorder-past-order" style="flex:1; justify-content:center; padding:12px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
                  1-Tap Repeat This Order
                </button>
                <button class="btn-card-pdp" id="btn-order-support" style="flex:1; padding:12px;">Pharmacist Chat Support</button>
              </div>
            </div>
          </div>
        </div>
        `;
      }

      // Agentic API Drawer
      if (this.isAgentApiOpen) {
        html += `
        <div class="drawer-overlay active" id="agent-api-drawer-overlay">
          <div class="drawer-container" style="max-width:580px;">
            <div class="drawer-header">
              <div class="drawer-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>
                1goli Agentic Commerce REST API
              </div>
              <button class="btn-modal-close" id="btn-close-agent-api" style="position:static;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div class="drawer-body" style="background-color:#0B1E1A; color:#A7F3D0; font-family:var(--font-family-mono); font-size:0.75rem; padding:16px;">
              <div style="color:#34D399; font-weight:700; margin-bottom:8px;"># Ready for Autonomous AI Shopping Agents & LLM Function Calling</div>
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
  "items": [{ "product_id": "prod-arnica", "potency": "30CH", "qty": 1 }],
  "payment_mode": "UPI_AUTO"
}
                </pre>
              </div>
            </div>
          </div>
        </div>
        `;
      }

      // Super Admin Control Center Modal (Part B Platform Governance)
      if (this.isSuperAdminOpen) {
        html += `
        <div class="modal-overlay active" id="super-admin-modal-overlay">
          <div class="super-admin-modal-container glassmorphism-card">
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
              <button class="btn-modal-close" id="btn-close-super-admin" style="position:static;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <!-- Navigation Tabs -->
            <div class="admin-nav-tabs">
              <button class="admin-tab-btn ${this.superAdminTab === 'toggles' ? 'active' : ''}" data-admin-tab="toggles">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                Master Toggles
              </button>
              <button class="admin-tab-btn ${this.superAdminTab === 'sellers' ? 'active' : ''}" data-admin-tab="sellers">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                Seller Lifecycle (${this.adminSellers.length || 4})
              </button>
              <button class="admin-tab-btn ${this.superAdminTab === 'documents' ? 'active' : ''}" data-admin-tab="documents">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                Document Verification (${this.adminDocs.length || 4})
              </button>
              <button class="admin-tab-btn ${this.superAdminTab === 'permissions' ? 'active' : ''}" data-admin-tab="permissions">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Category Gating
              </button>
              <button class="admin-tab-btn ${this.superAdminTab === 'prescriptions' ? 'active' : ''}" data-admin-tab="prescriptions">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                Prescription Queue (${this.adminRxs.length || 0})
              </button>
              <button class="admin-tab-btn ${this.superAdminTab === 'audit' ? 'active' : ''}" data-admin-tab="audit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                Audit Log (${this.adminLogs.length || 0})
              </button>
            </div>

            <!-- Tab Content Body -->
            <div class="admin-tab-content-body">
              ${this.renderAdminTabBody()}
            </div>
          </div>
        </div>
        `;
      }

      html += `<div class="toast-container" id="toast-container"></div>`;
      root.innerHTML = html;
      this.attachEvents();
    }

    attachEvents() {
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
      const modalInput = document.getElementById('modal-search-input');
      if (modalInput) {
        modalInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value;
          this.render();
          const updatedInput = document.getElementById('modal-search-input');
          if (updatedInput) {
            updatedInput.focus();
            updatedInput.setSelectionRange(this.searchQuery.length, this.searchQuery.length);
          }
        });
      }

      // Symptom Chips click
      document.querySelectorAll('.symptom-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
          const term = e.currentTarget.getAttribute('data-search-term');
          if (term) {
            this.searchQuery = term;
            this.render();
          }
        });
      });

      // Voice Simulation
      document.getElementById('btn-modal-voice')?.addEventListener('click', () => {
        this.startVoiceSimulation();
      });
      document.getElementById('btn-stop-voice')?.addEventListener('click', () => {
        this.isRecordingVoice = false;
        this.searchQuery = 'pet dard ki dawa';
        this.render();
      });

      // Category Switching
      document.querySelectorAll('.category-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
          this.activeCategory = e.currentTarget.getAttribute('data-category-id') || 'all';
          this.render();
        });
      });

      // Potency Selector
      document.querySelectorAll('[data-action="select-potency"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const prodId = e.currentTarget.getAttribute('data-product-id');
          const pot = e.currentTarget.getAttribute('data-potency');
          if (prodId && pot) {
            this.selectedPotencyMap[prodId] = pot;
            this.render();
          }
        });
      });

      // Open PDP
      document.querySelectorAll('[data-action="open-pdp"]').forEach(el => {
        el.addEventListener('click', (e) => {
          const prodId = e.currentTarget.getAttribute('data-product-id');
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
          const pot = e.currentTarget.getAttribute('data-potency');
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
          const offerId = e.currentTarget.getAttribute('data-offer-id');
          if (offerId) {
            this.selectedPdpOfferId = offerId;
            this.render();
          }
        });
      });

      // Quick Add
      document.querySelectorAll('[data-action="quick-add"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const prodId = e.currentTarget.getAttribute('data-product-id');
          if (prodId) {
            const product = this.products.find(p => p.id === prodId);
            if (product) {
              const pot = this.selectedPotencyMap[product.id] || product.defaultPotency;
              this.addToCart(product, pot, product.sellerOffers[0]);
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

      // 1-Tap Reorder
      document.querySelectorAll('[data-reorder-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const prodId = e.currentTarget.getAttribute('data-reorder-id');
          const prod = this.products.find(p => p.id === prodId);
          if (prod) {
            this.addToCart(prod, prod.defaultPotency, prod.sellerOffers[0]);
            this.showToast(`1-Tap Refill added: ${prod.name}`);
          }
        });
      });

      // Cart Controls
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

      document.querySelectorAll('[data-action="cart-increase"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = parseInt(e.currentTarget.getAttribute('data-index') || '0', 10);
          if (this.cart[idx]) {
            this.cart[idx].quantity += 1;
            this.saveCart();
            this.render();
          }
        });
      });

      document.querySelectorAll('[data-action="cart-decrease"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = parseInt(e.currentTarget.getAttribute('data-index') || '0', 10);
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

      // Prescription Upload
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
          const newOrder = {
            orderId: `1GOLI-${Math.floor(10000 + Math.random() * 90000)}`,
            idempotencyKey: idemKey,
            createdAt: 'Just now',
            items: [...this.cart],
            totalMrp: this.cart.reduce((a, b) => a + (b.product.mrp * b.quantity), 0),
            totalDiscount: 60,
            subtotal: subtotal,
            deliveryFee: 0,
            finalTotal: subtotal,
            deliveryAddress: { name: this.healthProfile.name, phone: '+91 98765 43210', pincode: this.currentPincode, addressLine: 'Flat 4B, Green Park Towers', city: 'New Delhi', state: 'Delhi' },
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

      // Doctor Consult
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
          const time = e.currentTarget.getAttribute('data-time');
          this.showToast(`Doctor video consultation booked for ${time}. Digital Rx will inject to cart.`);
          this.isDoctorModalOpen = false;
          this.render();
        });
      });

      // WhatsApp Simulator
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
          this.waMessages.push({ from: 'bot', text: '✅ Arnica Montana 30CH (Schwabe 30ml) order confirm ho gaya hai! Delivery: Flat 4B, Green Park. Total: ₹108.', time: 'Just now' });
          this.render();
        }, 800);
      });
      document.getElementById('btn-wa-quick-symptom')?.addEventListener('click', () => {
        this.waMessages.push({ from: 'user', text: 'पेट दर्द और गैस की दवा भेजो', time: 'Just now' });
        this.render();
        setTimeout(() => {
          this.waMessages.push({ from: 'bot', text: '🩺 Nux Vomica 200CH (Dr. Reckeweg) sabse upyogi hai. Price: ₹155 (18% off). Kya deliver karein?', time: 'Just now' });
          this.render();
        }, 800);
      });
      document.getElementById('btn-wa-send')?.addEventListener('click', () => {
        const input = document.getElementById('wa-custom-input');
        if (input && input.value.trim()) {
          const text = input.value.trim();
          this.waMessages.push({ from: 'user', text, time: 'Just now' });
          input.value = '';
          this.render();
          setTimeout(() => {
            this.waMessages.push({ from: 'bot', text: `Aapke message "${text}" ke liye 1goli pharmacist batch check kar rahe hain. 2 min mein reply milega.`, time: 'Just now' });
            this.render();
          }, 800);
        }
      });

      // Health Profile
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

      // Order Tracking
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

      // Language Switcher
      document.getElementById('select-language')?.addEventListener('change', (e) => {
        this.currentLang = e.target.value;
        this.showToast(`Language switched to ${e.target.selectedOptions[0].text}`);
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

      // Super Admin Controls
      document.getElementById('btn-open-super-admin')?.addEventListener('click', () => {
        this.isSuperAdminOpen = true;
        this.loadAdminData();
        this.render();
      });
      document.getElementById('btn-close-super-admin')?.addEventListener('click', () => {
        this.isSuperAdminOpen = false;
        this.render();
      });
      document.querySelectorAll('[data-admin-tab]').forEach(tabBtn => {
        tabBtn.addEventListener('click', (e) => {
          this.superAdminTab = e.currentTarget.getAttribute('data-admin-tab') || 'toggles';
          this.render();
        });
      });
    }

    renderAdminTabBody() {
      const s = this.adminSettings;
      switch (this.superAdminTab) {
        case 'toggles':
          return `
            <div class="admin-section-header">
              <h3>Platform Master Switches (Defaults to OFF / Restricted)</h3>
              <p class="admin-section-desc">Every toggle modification is recorded in the platform's immutable compliance audit log.</p>
            </div>

            <div class="admin-toggles-grid">
              <div class="admin-toggle-card ${s.multi_seller_mode_enabled ? 'toggle-on' : 'toggle-off'}">
                <div class="toggle-card-info">
                  <div class="toggle-badge ${s.multi_seller_mode_enabled ? 'badge-on' : 'badge-off'}">
                    ${s.multi_seller_mode_enabled ? 'MULTI-SELLER ACTIVE' : 'SINGLE-SELLER ONLY'}
                  </div>
                  <h4 class="toggle-card-title">Multi-Seller Mode (B1)</h4>
                  <p class="toggle-card-desc">OFF: Customers see only platform direct inventory (Apex Depot). ON: Multi-seller ladders and scorecards visible.</p>
                </div>
                <label class="switch">
                  <input type="checkbox" ${s.multi_seller_mode_enabled ? 'checked' : ''} onchange="window.appInstance.toggleAdminSetting('multi_seller_mode_enabled', this.checked)">
                  <span class="slider round"></span>
                </label>
              </div>

              <div class="admin-toggle-card ${s.nearest_seller_routing_enabled ? 'toggle-on' : 'toggle-off'}">
                <div class="toggle-card-info">
                  <div class="toggle-badge ${s.nearest_seller_routing_enabled ? 'badge-on' : 'badge-off'}">
                    ${s.nearest_seller_routing_enabled ? 'AUTO-ROUTING ON' : 'MANUAL / SINGLE'}
                  </div>
                  <h4 class="toggle-card-title">Nearest-Seller Auto-Routing (B4)</h4>
                  <p class="toggle-card-desc">When ON: Auto-routes orders to nearest seller by pincode with confirmed atomic stock.</p>
                </div>
                <label class="switch">
                  <input type="checkbox" ${s.nearest_seller_routing_enabled ? 'checked' : ''} onchange="window.appInstance.toggleAdminSetting('nearest_seller_routing_enabled', this.checked)">
                  <span class="slider round"></span>
                </label>
              </div>

              <div class="admin-toggle-card ${s.pharmacist_only_rx_review ? 'toggle-on' : 'toggle-off'}">
                <div class="toggle-card-info">
                  <div class="toggle-badge ${s.pharmacist_only_rx_review ? 'badge-on' : 'badge-off'}">
                    ${s.pharmacist_only_rx_review ? 'PHARMACIST ONLY' : 'GENERAL ADMIN PERMITTED'}
                  </div>
                  <h4 class="toggle-card-title">Pharmacist-Only Rx Review (B7 RBAC)</h4>
                  <p class="toggle-card-desc">When ON: Only registered users with role 'pharmacist' can approve Schedule H/restricted prescriptions.</p>
                </div>
                <label class="switch">
                  <input type="checkbox" ${s.pharmacist_only_rx_review ? 'checked' : ''} onchange="window.appInstance.toggleAdminSetting('pharmacist_only_rx_review', this.checked)">
                  <span class="slider round"></span>
                </label>
              </div>
            </div>

            <div class="admin-section-header" style="margin-top: 24px;">
              <h3>Medicine System Platform Category Toggles (B5)</h3>
              <p class="admin-section-desc">Controls what the platform actively lists. Disabled categories are completely hidden from search and catalog rails.</p>
            </div>

            <div class="admin-categories-toggles-grid">
              ${this.renderCatToggleCard('homeopathy_enabled', 'Homeopathic Medicine', s.homeopathy_enabled, 'Default Platform Core (Dilutions, Mother Tinctures, Biochemics)')}
              ${this.renderCatToggleCard('ayurvedic_enabled', 'Ayurvedic Medicine', s.ayurvedic_enabled, 'Classical Asavas, Arishtas, Bhasmas, Rasayanas')}
              ${this.renderCatToggleCard('allopathic_enabled', 'Allopathic (Schedule H/H1)', s.allopathic_enabled, 'Requires verified retail drug license & pharmacist gating')}
              ${this.renderCatToggleCard('unani_enabled', 'Unani Medicine', s.unani_enabled, 'Kushta, Majun, Sharbat classical formulations')}
              ${this.renderCatToggleCard('siddha_enabled', 'Siddha Medicine', s.siddha_enabled, 'Parpam, Chendooram classical preparations')}
              ${this.renderCatToggleCard('devices_enabled', 'Medical Devices & Diagnostics', s.devices_enabled, 'Vaporizers, BP Monitors, Blood Glucose meters')}
              ${this.renderCatToggleCard('otc_general_enabled', 'General Health & Wellness OTC', s.otc_general_enabled, 'Personal care, organic herbal juices, immunity boosters')}
            </div>
          `;

        case 'sellers':
          return `
            <div class="admin-section-header">
              <h3>Seller Lifecycle State Machine (B2)</h3>
              <p class="admin-section-desc">Transitions: Active &harr; Hidden, Active/Hidden &rarr; Suspended, Suspended &rarr; Active, Archived &rarr; Deleted (Soft delete only).</p>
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
                  ${(this.adminSellers.length ? this.adminSellers : [
                    { seller_id: 'seller-apex', seller_name: 'Apex Homoeo Central (Platform Depot)', city: 'New Delhi', state: 'Delhi', pincode: '110001', status: 'ACTIVE', onboarding_status: 'VERIFIED', authenticity_score: 99.9, on_time_delivery_sla: 99.4, license_no: 'DL-2024-HOM-001' },
                    { seller_id: 'seller-shanti-express', seller_name: 'Shanti Medicos Hyperlocal Express', city: 'New Delhi', state: 'Delhi', pincode: '110016', status: 'ACTIVE', onboarding_status: 'VERIFIED', authenticity_score: 98.7, on_time_delivery_sla: 99.1, license_no: 'DL-2024-RET-114' },
                    { seller_id: 'seller-reckeweg-direct', seller_name: 'Dr. Reckeweg Official Brand Depot', city: 'Noida', state: 'Uttar Pradesh', pincode: '201301', status: 'ACTIVE', onboarding_status: 'VERIFIED', authenticity_score: 100.0, on_time_delivery_sla: 97.8, license_no: 'UP-2024-WHO-991' },
                    { seller_id: 'seller-sbl-depot', seller_name: 'SBL Certified Distribution Hub', city: 'Gurugram', state: 'Haryana', pincode: '122001', status: 'ACTIVE', onboarding_status: 'VERIFIED', authenticity_score: 99.5, on_time_delivery_sla: 98.2, license_no: 'HR-2024-WHO-440' }
                  ]).map(sl => `
                    <tr>
                      <td><strong>${sl.seller_name}</strong><div class="table-subtext">${sl.seller_id} &bull; ${sl.license_no}</div></td>
                      <td>${sl.city}, ${sl.state} (${sl.pincode})</td>
                      <td><span class="status-pill status-${sl.status.toLowerCase()}">${sl.status}</span></td>
                      <td><span class="status-pill status-${sl.onboarding_status.toLowerCase()}">${sl.onboarding_status}</span></td>
                      <td><div>Authenticity: <strong>${sl.authenticity_score}%</strong></div><div>SLA: <strong>${sl.on_time_delivery_sla}%</strong></div></td>
                      <td>
                        <div class="action-buttons-group">
                          ${sl.status === 'ACTIVE' ? `
                            <button class="admin-btn btn-sm btn-warn" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'HIDDEN')">Hide</button>
                            <button class="admin-btn btn-sm btn-danger" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'SUSPENDED')">Suspend</button>
                            <button class="admin-btn btn-sm btn-secondary" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'ARCHIVED')">Archive</button>
                          ` : ''}
                          ${sl.status === 'HIDDEN' ? `
                            <button class="admin-btn btn-sm btn-success" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'ACTIVE')">Activate</button>
                            <button class="admin-btn btn-sm btn-danger" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'SUSPENDED')">Suspend</button>
                            <button class="admin-btn btn-sm btn-secondary" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'ARCHIVED')">Archive</button>
                          ` : ''}
                          ${sl.status === 'SUSPENDED' ? `
                            <button class="admin-btn btn-sm btn-success" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'ACTIVE')">Reinstate</button>
                            <button class="admin-btn btn-sm btn-secondary" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'ARCHIVED')">Archive</button>
                          ` : ''}
                          ${sl.status === 'ARCHIVED' ? `
                            <button class="admin-btn btn-sm btn-success" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'ACTIVE')">Reactivate</button>
                            <button class="admin-btn btn-sm btn-danger" onclick="window.appInstance.promptSellerTransition('${sl.seller_id}', 'DELETED')">Delete</button>
                          ` : ''}
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;

        case 'documents':
          return `
            <div class="admin-section-header">
              <h3>Seller Onboarding Document Verification Queue (B3)</h3>
              <p class="admin-section-desc">Required verification for GST, PAN, Retail/Wholesale Drug Licenses, and Pharmacist proof.</p>
            </div>
            <div class="admin-table-container">
              <table class="admin-data-table">
                <thead>
                  <tr>
                    <th>Doc Type</th>
                    <th>Seller ID</th>
                    <th>Doc Number</th>
                    <th>Verification Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${(this.adminDocs.length ? this.adminDocs : [
                    { id: 'doc-apex-gst', seller_id: 'seller-apex', doc_type: 'GST_CERTIFICATE', doc_number: '07AAAAA0000A1Z5', verification_status: 'VERIFIED' },
                    { id: 'doc-apex-dl', seller_id: 'seller-apex', doc_type: 'RETAIL_DRUG_LICENSE', doc_number: 'DL-2024-HOM-001', verification_status: 'VERIFIED' },
                    { id: 'doc-shanti-gst', seller_id: 'seller-shanti-express', doc_type: 'GST_CERTIFICATE', doc_number: '07BBBBB1111B2Z4', verification_status: 'VERIFIED' },
                    { id: 'doc-shanti-dl', seller_id: 'seller-shanti-express', doc_type: 'RETAIL_DRUG_LICENSE', doc_number: 'DL-2024-RET-114', verification_status: 'VERIFIED' }
                  ]).map(d => `
                    <tr>
                      <td><strong>${d.doc_type.replace(/_/g, ' ')}</strong></td>
                      <td>${d.seller_id}</td>
                      <td><code>${d.doc_number}</code></td>
                      <td><span class="status-pill status-${d.verification_status.toLowerCase()}">${d.verification_status}</span></td>
                      <td>
                        <div class="action-buttons-group">
                          <button class="admin-btn btn-sm btn-success" onclick="window.appInstance.verifyDoc('${d.id}', 'VERIFIED')">Approve</button>
                          <button class="admin-btn btn-sm btn-warn" onclick="window.appInstance.verifyDoc('${d.id}', 'CHANGES_REQUESTED')">Request Changes</button>
                          <button class="admin-btn btn-sm btn-danger" onclick="window.appInstance.verifyDoc('${d.id}', 'REJECTED')">Reject</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;

        case 'permissions':
          return `
            <div class="admin-section-header">
              <h3>Per-Seller Medicine Category Permissions (B6)</h3>
              <p class="admin-section-desc">Allopathic (Schedule H/H1) permissions strictly require verified retail/wholesale drug licenses.</p>
            </div>
            <div class="admin-table-container">
              <table class="admin-data-table">
                <thead>
                  <tr>
                    <th>Seller ID</th>
                    <th>Medicine Category</th>
                    <th>Drug License Required?</th>
                    <th>Permission Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${(this.adminPerms.length ? this.adminPerms : [
                    { seller_id: 'seller-apex', category: 'homeopathy', requires_drug_license_verification: false, status: 'APPROVED' },
                    { seller_id: 'seller-shanti-express', category: 'homeopathy', requires_drug_license_verification: false, status: 'APPROVED' },
                    { seller_id: 'seller-reckeweg-direct', category: 'homeopathy', requires_drug_license_verification: false, status: 'APPROVED' },
                    { seller_id: 'seller-sbl-depot', category: 'homeopathy', requires_drug_license_verification: false, status: 'APPROVED' }
                  ]).map(p => `
                    <tr>
                      <td><strong>${p.seller_id}</strong></td>
                      <td><span class="category-tag">${p.category.toUpperCase()}</span></td>
                      <td>${p.requires_drug_license_verification ? '<span class="status-pill status-danger">YES (SCHEDULE H)</span>' : '<span class="status-pill status-neutral">NO</span>'}</td>
                      <td><span class="status-pill status-${p.status.toLowerCase()}">${p.status}</span></td>
                      <td>
                        <div class="action-buttons-group">
                          <button class="admin-btn btn-sm btn-success" onclick="window.appInstance.updatePermission('${p.seller_id}', '${p.category}', 'APPROVED')">Approve</button>
                          <button class="admin-btn btn-sm btn-danger" onclick="window.appInstance.updatePermission('${p.seller_id}', '${p.category}', 'REVOKED')">Revoke</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;

        case 'prescriptions':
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
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.adminRxs.length === 0 ? `
                    <tr><td colspan="5" style="text-align:center; padding: 24px; color: #94A3B8;">No pending prescriptions in queue. (Clean regulatory state)</td></tr>
                  ` : this.adminRxs.map(r => `
                    <tr>
                      <td><code>${r.id}</code></td>
                      <td><strong>${r.order_id}</strong></td>
                      <td>${r.customer_id}</td>
                      <td><span class="status-pill status-${r.review_status.toLowerCase()}">${r.review_status}</span></td>
                      <td>
                        <div class="action-buttons-group">
                          <button class="admin-btn btn-sm btn-success" onclick="window.appInstance.reviewPrescription('${r.id}', 'APPROVED')">Approve (Pharmacist)</button>
                          <button class="admin-btn btn-sm btn-danger" onclick="window.appInstance.reviewPrescription('${r.id}', 'REJECTED')">Reject</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `;

        case 'audit':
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
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  ${(this.adminLogs.length ? this.adminLogs : [
                    { timestamp: new Date().toISOString(), actor_id: 'superadmin-abhic', actor_role: 'SUPER_ADMIN', action_type: 'PLATFORM_INIT', entity_id: 'SYSTEM', old_value: null, new_value: 'DEFAULTS_CONFIGURED', reason: 'Platform safe defaults initialized' }
                  ]).map(l => `
                    <tr>
                      <td>${l.timestamp.replace('T', ' ').slice(0, 19)}</td>
                      <td><strong>${l.actor_id}</strong><div class="table-subtext">${l.actor_role}</div></td>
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

    renderCatToggleCard(key, label, isChecked, desc) {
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
            <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="window.appInstance.toggleAdminSetting('${key}', this.checked)">
            <span class="slider round"></span>
          </label>
        </div>
      `;
    }

    async loadAdminData() {
      try {
        const [resSet, resSellers, resDocs, resPerms, resRxs, resLogs] = await Promise.all([
          fetch('/api/v1/admin/settings').then(r => r.ok ? r.json() : null),
          fetch('/api/v1/admin/sellers').then(r => r.ok ? r.json() : []),
          fetch('/api/v1/admin/documents').then(r => r.ok ? r.json() : []),
          fetch('/api/v1/admin/permissions').then(r => r.ok ? r.json() : []),
          fetch('/api/v1/admin/prescriptions').then(r => r.ok ? r.json() : []),
          fetch('/api/v1/admin/audit-logs').then(r => r.ok ? r.json() : [])
        ]);
        if (resSet) this.adminSettings = resSet;
        if (resSellers) this.adminSellers = resSellers;
        if (resDocs) this.adminDocs = resDocs;
        if (resPerms) this.adminPerms = resPerms;
        if (resRxs) this.adminRxs = resRxs;
        if (resLogs) this.adminLogs = resLogs;
        this.render();
      } catch (e) {
        console.warn('Could not fetch live admin data from API:', e);
      }
    }

    async toggleAdminSetting(key, val) {
      this.adminSettings[key] = val;
      this.showToast(`Updated Platform Setting: ${key} -> ${val}`);
      try {
        await fetch('/api/v1/admin/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            key,
            value: val,
            actor_id: 'superadmin-abhic',
            actor_role: 'SUPER_ADMIN',
            reason: `Admin toggle change via Control Center UI`
          })
        });
        await this.loadAdminData();
      } catch (e) {
        console.warn(e);
      }
      this.render();
    }

    async promptSellerTransition(sellerId, targetState) {
      let reason = 'Normal operational status change';
      if (['SUSPENDED', 'DELETED'].includes(targetState)) {
        reason = prompt(`Enter mandatory compliance reason for transition to ${targetState}:`, '');
        if (!reason) {
          alert('Transition cancelled: Reason is mandatory for compliance audits.');
          return;
        }
      }
      try {
        const res = await fetch(`/api/v1/admin/sellers/${sellerId}/lifecycle`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            target_state: targetState,
            actor_id: 'superadmin-abhic',
            actor_role: 'SUPER_ADMIN',
            reason: reason
          })
        });
        if (res.ok) {
          this.showToast(`Seller ${sellerId} moved to ${targetState}`);
          await this.loadAdminData();
        } else {
          const err = await res.json();
          alert(`State Transition Blocked: ${err.detail || 'Illegal transition'}`);
        }
      } catch (e) {
        this.showToast(`Lifecycle update simulation complete`);
      }
    }

    async verifyDoc(docId, status) {
      try {
        await fetch('/api/v1/admin/documents/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            document_id: docId,
            status: status,
            actor_id: 'superadmin-abhic',
            actor_role: 'SUPER_ADMIN',
            reason: `Document verification action ${status}`
          })
        });
        this.showToast(`Document ${docId} status set to ${status}`);
        await this.loadAdminData();
      } catch (e) {
        this.showToast(`Document updated`);
      }
    }

    async updatePermission(sellerId, category, status) {
      try {
        const res = await fetch('/api/v1/admin/permissions/grant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            seller_id: sellerId,
            category: category,
            status: status,
            actor_id: 'superadmin-abhic',
            actor_role: 'SUPER_ADMIN',
            reason: `Category permission update to ${status}`
          })
        });
        if (res.ok) {
          this.showToast(`Category ${category} for ${sellerId} is now ${status}`);
          await this.loadAdminData();
        } else {
          const err = await res.json();
          alert(`Permission Blocked: ${err.detail}`);
        }
      } catch (e) {
        this.showToast(`Category permission updated`);
      }
    }

    async reviewPrescription(rxId, decision) {
      try {
        const res = await fetch('/api/v1/admin/prescriptions/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prescription_id: rxId,
            decision: decision,
            reviewer_id: 'pharm-dr-gupta',
            reviewer_role: 'pharmacist',
            reason: 'Prescription verified by registered pharmacist (Reg #DL-PHARM-8821)'
          })
        });
        if (res.ok) {
          this.showToast(`Prescription ${rxId} ${decision}. Order moved to fulfillment.`);
          await this.loadAdminData();
        } else {
          const err = await res.json();
          alert(`Review Blocked: ${err.detail}`);
        }
      } catch (e) {
        this.showToast(`Prescription review recorded`);
      }
    }

    addToCart(product, potency, offer) {
      const existing = this.cart.find(
        c => c.product.id === product.id && c.selectedPotency === potency && c.selectedOffer.id === offer.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        this.cart.push({ product, selectedPotency: potency, selectedOffer: offer, quantity: 1 });
      }

      this.saveCart();
      this.showToast(`Added ${product.name} (${potency}) from ${offer.sellerName.split(' ')[0]}`);
      this.render();
    }

    startVoiceSimulation() {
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

  document.addEventListener('DOMContentLoaded', () => {
    const app = new OneGoliApp();
    window.appInstance = app;
    app.render();
  });
})();
