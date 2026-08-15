(() => {
  // src/mockData.ts
  var SELLER_SCORECARDS = {
    "seller-apex": {
      sellerId: "seller-apex",
      sellerName: "Apex Homoeo Central (DL Lic #20B/314)",
      city: "New Delhi (Connaught Place)",
      authenticityScore: 99.9,
      onTimeDeliverySla: 99.4,
      customerRating: 4.9,
      totalReviews: 8420,
      pharmacistOnStaff: true,
      returnRate: 0.2,
      licenseNo: "DL-20B-314-2024"
    },
    "seller-reckeweg-direct": {
      sellerId: "seller-reckeweg-direct",
      sellerName: "Dr. Reckeweg Official Flagship Store",
      city: "Noida (Sector 62 Hub)",
      authenticityScore: 100,
      onTimeDeliverySla: 98.8,
      customerRating: 4.95,
      totalReviews: 14200,
      pharmacistOnStaff: true,
      returnRate: 0.1,
      licenseNo: "UP-20B-998-RECKE"
    },
    "seller-schwabe-official": {
      sellerId: "seller-schwabe-official",
      sellerName: "Schwabe India Direct Depot",
      city: "Faridabad Industrial Hub",
      authenticityScore: 100,
      onTimeDeliverySla: 99.1,
      customerRating: 4.9,
      totalReviews: 11350,
      pharmacistOnStaff: true,
      returnRate: 0.15,
      licenseNo: "HR-21B-440-SCHW"
    },
    "seller-shanti-express": {
      sellerId: "seller-shanti-express",
      sellerName: "Shanti Medicos Hyperlocal (<2h Delivery)",
      city: "South Delhi (Greater Kailash)",
      authenticityScore: 99.2,
      onTimeDeliverySla: 97.9,
      customerRating: 4.8,
      totalReviews: 3200,
      pharmacistOnStaff: true,
      returnRate: 0.4,
      licenseNo: "DL-20B-188-SHAN"
    },
    "seller-sbl-depot": {
      sellerId: "seller-sbl-depot",
      sellerName: "SBL Certified Distribution Hub",
      city: "Ghaziabad Logistics Park",
      authenticityScore: 99.8,
      onTimeDeliverySla: 98.6,
      customerRating: 4.85,
      totalReviews: 9500,
      pharmacistOnStaff: true,
      returnRate: 0.3,
      licenseNo: "UP-20B-712-SBL"
    }
  };
  var MOCK_PRODUCTS = [
    {
      id: "prod-arnica",
      name: "Arnica Montana Dilution 30CH",
      hindiName: "\u0906\u0930\u094D\u0928\u093F\u0915\u093E \u092E\u094B\u0902\u091F\u093E\u0928\u093E (\u091A\u094B\u091F, \u0926\u0930\u094D\u0926 \u0914\u0930 \u092E\u094B\u091A \u0915\u0940 \u0905\u091A\u0942\u0915 \u0926\u0935\u093E)",
      latinName: "Arnica montana Linn.",
      brand: "Dr. Willmar Schwabe Germany",
      category: "dilution",
      form: "Liquid Dilution in Extra Neutral Alcohol (ENA)",
      packSize: "30 ml sealed glass dropper bottle",
      defaultPotency: "30CH",
      availablePotencies: ["Q", "30CH", "200CH", "1M", "10M"],
      mrp: 140,
      bestPrice: 108,
      indicativeUses: [
        "Muscular soreness after physical exertion or trauma",
        "Bruises, ecchymosis, sprains, and blunt injuries",
        "Relieves post-surgical tenderness and shock",
        "Promotes micro-capillary healing and tissue recovery"
      ],
      symptomsHindi: ["chot dard", "moch", "shareer dard", "neel padna", "injury"],
      fullComposition: "Arnica montana 30CH HPUS base in pure Grade-A neutral grain alcohol.",
      dosageGuide: "4 drops in 1 teaspoon water, thrice daily or as directed by homeopath.",
      verifiedByPharmacist: true,
      safetyWarning: "Do not apply directly on broken open wounds. Dilution is for oral administration.",
      requiresPrescription: false,
      totalSellers: 4,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 30,
      daysSinceLastPurchase: 27,
      reorderUrgency: "urgent",
      explainableReason: {
        triggerType: "reorder_cycle",
        headline: "30-Day Refill Due in 3 Days",
        explanation: "Because you bought Arnica 30CH on July 13th for muscle stiffness and typical 30ml course runs out in 30 days."
      },
      sellerOffers: [
        {
          id: "offer-arn-1",
          sellerId: "seller-apex",
          sellerName: "Apex Homoeo Central",
          sellerCity: "New Delhi",
          sellerBadge: "Super Saver",
          badgeType: "best_price",
          price: 108,
          mrp: 140,
          discountPercent: 23,
          deliverySla: "Tomorrow by 11:00 AM",
          deliveryDateEstimate: "10 Aug 2026, 11:00 AM",
          inStockCount: 48,
          isColdChain: true,
          batchExpiry: "04/2029",
          carrierPartner: "Delhivery ColdAir"
        },
        {
          id: "offer-arn-2",
          sellerId: "seller-shanti-express",
          sellerName: "Shanti Medicos Hyperlocal",
          sellerCity: "South Delhi",
          sellerBadge: "Express 2-Hr",
          badgeType: "fastest_sla",
          price: 118,
          mrp: 140,
          discountPercent: 16,
          deliverySla: "Today in 2 Hours (Hyperlocal)",
          deliveryDateEstimate: "Today by 3:30 PM",
          inStockCount: 14,
          isColdChain: true,
          batchExpiry: "06/2029",
          carrierPartner: "1goli Express Hyperlocal"
        },
        {
          id: "offer-arn-3",
          sellerId: "seller-schwabe-official",
          sellerName: "Schwabe India Direct Depot",
          sellerCity: "Faridabad",
          sellerBadge: "Official Brand Store",
          badgeType: "official",
          price: 125,
          mrp: 140,
          discountPercent: 11,
          deliverySla: "Tomorrow by 4:00 PM",
          deliveryDateEstimate: "10 Aug 2026, 4:00 PM",
          inStockCount: 200,
          isColdChain: true,
          batchExpiry: "11/2029",
          carrierPartner: "BlueDart Air"
        }
      ],
      crossSuggestions: [
        { id: "prod-sbl-arnica", name: "SBL Arnica Montana 30CH (30ml)", brand: "SBL India", price: 95 },
        { id: "prod-reck-arnica", name: "Dr. Reckeweg Arnica Montana 30CH (20ml)", brand: "Dr. Reckeweg Germany", price: 175 }
      ],
      frequentlyPaired: [
        { id: "prod-rhus-tox", name: "Rhus Toxicodendron 200CH", reason: "Synergistic for deep joint ache & morning stiffness", price: 115 }
      ]
    },
    {
      id: "prod-nux-vomica",
      name: "Nux Vomica Dilution 200CH",
      hindiName: "\u0928\u0915\u094D\u0938 \u0935\u094B\u092E\u093F\u0915\u093E (\u0917\u0948\u0938, \u090F\u0938\u093F\u0921\u093F\u091F\u0940, \u0915\u092C\u094D\u091C \u0914\u0930 \u092C\u0926\u0939\u091C\u092E\u0940)",
      latinName: "Strychnos nux-vomica Linn.",
      brand: "Dr. Reckeweg Germany",
      category: "dilution",
      form: "Sealed German Dropper Bottle",
      packSize: "20 ml",
      defaultPotency: "200CH",
      availablePotencies: ["30CH", "200CH", "1M", "10M"],
      mrp: 190,
      bestPrice: 155,
      indicativeUses: [
        "Chronic acidity, heartburn, sour eructations, and gastric distress",
        "Indigestion caused by irregular eating, spicy food, or sedentary lifestyle",
        "Morning nausea, feeling of incomplete bowel evacuation",
        "Restores healthy stomach motility and bile balance"
      ],
      symptomsHindi: ["pet dard", "gas acidity", "badhazmi", "kabz", "acidity"],
      fullComposition: "Nux vomica 200CH in 90% v/v Extra Neutral Grain Alcohol.",
      dosageGuide: "3-4 drops in water at bedtime only, or as advised by physician.",
      verifiedByPharmacist: true,
      safetyWarning: "Best taken at night. Avoid coffee, raw garlic, and strong mints 30 mins before/after.",
      requiresPrescription: false,
      totalSellers: 3,
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 45,
      daysSinceLastPurchase: 42,
      reorderUrgency: "urgent",
      explainableReason: {
        triggerType: "health_profile",
        headline: "Matches Your Acidity Profile",
        explanation: "Recommended based on your digestive care preferences and chronic gastric reflux tags."
      },
      sellerOffers: [
        {
          id: "offer-nux-1",
          sellerId: "seller-reckeweg-direct",
          sellerName: "Dr. Reckeweg Official Flagship Store",
          sellerCity: "Noida",
          sellerBadge: "Official Brand Store",
          badgeType: "official",
          price: 155,
          mrp: 190,
          discountPercent: 18,
          deliverySla: "Tomorrow by 1:00 PM",
          deliveryDateEstimate: "10 Aug 2026, 1:00 PM",
          inStockCount: 82,
          isColdChain: true,
          batchExpiry: "08/2029",
          carrierPartner: "BlueDart Express"
        },
        {
          id: "offer-nux-2",
          sellerId: "seller-apex",
          sellerName: "Apex Homoeo Central",
          sellerCity: "New Delhi",
          sellerBadge: "Super Saver",
          badgeType: "best_price",
          price: 158,
          mrp: 190,
          discountPercent: 17,
          deliverySla: "Tomorrow by 11:00 AM",
          deliveryDateEstimate: "10 Aug 2026, 11:00 AM",
          inStockCount: 26,
          isColdChain: true,
          batchExpiry: "05/2029",
          carrierPartner: "Delhivery Air"
        }
      ],
      frequentlyPaired: [
        { id: "prod-r5-drops", name: "Dr. Reckeweg R5 Stomach Drops", reason: "Comprehensive relief for severe acidity & gastritis", price: 270 }
      ]
    },
    {
      id: "prod-berberis-aquifolium",
      name: "Berberis Aquifolium Mother Tincture Q",
      hindiName: "\u092C\u0930\u094D\u092C\u0947\u0930\u093F\u0938 \u090F\u0915\u094D\u0935\u093F\u092B\u094B\u0932\u093F\u092F\u092E (\u0938\u093E\u092B \u0924\u094D\u0935\u091A\u093E, \u092E\u0941\u0902\u0939\u093E\u0938\u0947 \u0914\u0930 \u091A\u092E\u0915)",
      latinName: "Mahonia aquifolium (Pursh) Nutt.",
      brand: "Dr. Willmar Schwabe Germany",
      category: "mother_tincture",
      form: "Botanical Mother Tincture Liquid",
      packSize: "30 ml",
      defaultPotency: "Q",
      availablePotencies: ["Q"],
      mrp: 230,
      bestPrice: 175,
      indicativeUses: [
        "Clears skin eruptions, acne vulgaris, and stubborn facial blemishes",
        "Stimulates hepatic detox to purify skin complexion from within",
        "Relieves dry, rough, scaly skin and dark pigmented spots",
        "Acts as a natural herbal blood purifier and glow enhancer"
      ],
      symptomsHindi: ["chehre ke daag", "keel muhase", "pimples", "skin glow", "rangat"],
      fullComposition: "Fresh root bark extract of Berberis aquifolium in purified alcohol base.",
      dosageGuide: "10-15 drops in 1/4th cup lukewarm water, twice daily after meals.",
      verifiedByPharmacist: true,
      safetyWarning: "For oral ingestion in water. Can also be applied topically diluted in rosewater.",
      requiresPrescription: false,
      totalSellers: 3,
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 30,
      reorderUrgency: "due_soon",
      explainableReason: {
        triggerType: "symptom_pairing",
        headline: "Top Rated for Skin Clarification",
        explanation: "98.6% of patients purchasing skin remedies report clear complexion after 4 weeks."
      },
      sellerOffers: [
        {
          id: "offer-ber-1",
          sellerId: "seller-apex",
          sellerName: "Apex Homoeo Central",
          sellerCity: "New Delhi",
          sellerBadge: "Super Saver",
          badgeType: "best_price",
          price: 175,
          mrp: 230,
          discountPercent: 24,
          deliverySla: "Tomorrow by 11:00 AM",
          deliveryDateEstimate: "10 Aug 2026, 11:00 AM",
          inStockCount: 65,
          isColdChain: true,
          batchExpiry: "12/2029",
          carrierPartner: "Delhivery Air"
        }
      ]
    },
    {
      id: "prod-r1-drops",
      name: "Dr. Reckeweg R1 Glandular & Inflammation Drops",
      hindiName: "\u0921\u0949. \u0930\u0947\u0915\u0935\u0947\u0917 R1 \u0921\u094D\u0930\u0949\u092A\u094D\u0938 (\u0917\u0932\u0947 \u092E\u0947\u0902 \u0938\u0942\u091C\u0928, \u091F\u0949\u0928\u094D\u0938\u093F\u0932 \u0914\u0930 \u091C\u0932\u0928)",
      latinName: "Speciality Formulation Drops R1",
      brand: "Dr. Reckeweg Germany",
      category: "patent_drops",
      form: "Speciality Oral Drops",
      packSize: "22 ml",
      defaultPotency: "Standard",
      availablePotencies: ["Standard"],
      mrp: 310,
      bestPrice: 265,
      indicativeUses: [
        "Acute and subacute inflammation of throat, tonsils, and pharynx",
        "Swollen lymph nodes and glandular tenderness in neck",
        "Sudden feverish chills with dry, painful swallowing",
        "Contains Apis mellifica, Belladonna, Calcarea iodata, Hepar sulph"
      ],
      symptomsHindi: ["gala kharab", "tonsils", "khasi bukhar", "throat pain", "inflammation"],
      fullComposition: "Apis mellifica D4, Belladonna D4, Calc iod D4, Hepar sulph D12, Kali bich D4, Marum ver D6, Merc corros D5, Phytolacca D4.",
      dosageGuide: "10-15 drops in a little water every 2 hours in acute states; reduced to 3 times daily as symptoms improve.",
      verifiedByPharmacist: true,
      safetyWarning: "Keep away from strong sunlight and electromagnetic appliances.",
      requiresPrescription: false,
      totalSellers: 4,
      image: "https://images.unsplash.com/photo-1576073719676-aa955fc6b889?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 20,
      reorderUrgency: "refill_ready",
      explainableReason: {
        triggerType: "symptom_pairing",
        headline: "Seasonal Throat Defense",
        explanation: "Surfaced due to seasonal weather change and high local search volume for sore throat in your pincode."
      },
      sellerOffers: [
        {
          id: "offer-r1-1",
          sellerId: "seller-reckeweg-direct",
          sellerName: "Dr. Reckeweg Official Flagship Store",
          sellerCity: "Noida",
          sellerBadge: "Official Brand Store",
          badgeType: "official",
          price: 265,
          mrp: 310,
          discountPercent: 15,
          deliverySla: "Tomorrow by 1:00 PM",
          deliveryDateEstimate: "10 Aug 2026, 1:00 PM",
          inStockCount: 110,
          isColdChain: true,
          batchExpiry: "07/2029",
          carrierPartner: "BlueDart Air"
        },
        {
          id: "offer-r1-2",
          sellerId: "seller-shanti-express",
          sellerName: "Shanti Medicos Hyperlocal",
          sellerCity: "South Delhi",
          sellerBadge: "Express 2-Hr",
          badgeType: "fastest_sla",
          price: 279,
          mrp: 310,
          discountPercent: 10,
          deliverySla: "Today in 2 Hours",
          deliveryDateEstimate: "Today by 3:30 PM",
          inStockCount: 18,
          isColdChain: true,
          batchExpiry: "09/2029",
          carrierPartner: "1goli Express Hyperlocal"
        }
      ]
    },
    {
      id: "prod-five-phos",
      name: "Five Phos 6X Biochemic Nerve & Brain Tonic",
      hindiName: "\u092B\u093E\u0907\u0935 \u092B\u0949\u0938 6X (\u0915\u092E\u091C\u094B\u0930\u0940, \u0925\u0915\u093E\u0928 \u0914\u0930 \u0926\u093F\u092E\u093E\u0917 \u0915\u094B \u0924\u093E\u0915\u0924)",
      latinName: "Five Phosphate Tissue Salts",
      brand: "SBL Sharda Boiron Laboratories",
      category: "biochemic",
      form: "Soluble Biochemic Tablets",
      packSize: "25 g (approx 250 micro-tablets)",
      defaultPotency: "6X",
      availablePotencies: ["3X", "6X", "12X"],
      mrp: 120,
      bestPrice: 94,
      indicativeUses: [
        "General debility, nervous exhaustion, fatigue, and burnout",
        "Restores vital cellular energy during convalescence after illness",
        "Enhances memory retention, focus, and restful sleep",
        "Combines Calc phos, Ferr phos, Kali phos, Mag phos, Nat phos"
      ],
      symptomsHindi: ["kamzori", "thakan", "energy", "weakness", "dimagi thakan"],
      fullComposition: "Equal parts of Calcarea phosphorica 6X, Ferrum phosphoricum 6X, Kalium phosphoricum 6X, Magnesium phosphoricum 6X, Natrum phosphoricum 6X.",
      dosageGuide: "4 tablets dissolved on tongue, 3 to 4 times a day.",
      verifiedByPharmacist: true,
      safetyWarning: "Biochemic tissue salts dissolve smoothly. Safe for all ages including children.",
      requiresPrescription: false,
      totalSellers: 3,
      image: "https://images.unsplash.com/photo-1550572017-edb799884483?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 30,
      daysSinceLastPurchase: 18,
      reorderUrgency: "due_soon",
      explainableReason: {
        triggerType: "reorder_cycle",
        headline: "Course 60% Completed",
        explanation: "You purchased on July 22nd. 12 days remaining in your standard nerve vitality cycle."
      },
      sellerOffers: [
        {
          id: "offer-5p-1",
          sellerId: "seller-sbl-depot",
          sellerName: "SBL Certified Distribution Hub",
          sellerCity: "Ghaziabad",
          sellerBadge: "Official Brand Store",
          badgeType: "official",
          price: 94,
          mrp: 120,
          discountPercent: 22,
          deliverySla: "Tomorrow by 12:00 PM",
          deliveryDateEstimate: "10 Aug 2026, 12:00 PM",
          inStockCount: 140,
          isColdChain: false,
          batchExpiry: "03/2030",
          carrierPartner: "Delhivery"
        }
      ]
    },
    {
      id: "prod-rhus-tox",
      name: "Rhus Toxicodendron Dilution 200CH",
      hindiName: "\u0930\u0938 \u091F\u0949\u0915\u094D\u0938 200CH (\u091C\u094B\u095C\u094B\u0902 \u0915\u093E \u0926\u0930\u094D\u0926, \u0917\u0920\u093F\u092F\u093E \u0914\u0930 \u0938\u0941\u092C\u0939 \u0915\u0940 \u0905\u0915\u095C\u0928)",
      latinName: "Toxicodendron pubescens Mill.",
      brand: "Dr. Willmar Schwabe Germany",
      category: "dilution",
      form: "Liquid Dilution in ENA",
      packSize: "30 ml",
      defaultPotency: "200CH",
      availablePotencies: ["30CH", "200CH", "1M"],
      mrp: 145,
      bestPrice: 112,
      indicativeUses: [
        "Joint stiffness and aching pain worse during first motion, better on continued walking",
        "Rheumatic pain aggravated in cold, damp weather or rainy season",
        "Ligament sprains, tendon soreness, and lower back strain"
      ],
      symptomsHindi: ["jod dard", "gathiya", "joint pain", "stiffness", "morning stiffness"],
      fullComposition: "Rhus toxicodendron 200CH HPUS in neutral spirit base.",
      dosageGuide: "4 drops twice daily in morning and evening.",
      verifiedByPharmacist: true,
      safetyWarning: "Protect from moisture and intense odors.",
      requiresPrescription: false,
      totalSellers: 3,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 30,
      reorderUrgency: "refill_ready",
      explainableReason: {
        triggerType: "health_profile",
        headline: "Matched with Joint Care Profile",
        explanation: "Surfaced because your health profile contains joint stiffness & monsoon sensitivity tags."
      },
      sellerOffers: [
        {
          id: "offer-rhus-1",
          sellerId: "seller-apex",
          sellerName: "Apex Homoeo Central",
          sellerCity: "New Delhi",
          sellerBadge: "Super Saver",
          badgeType: "best_price",
          price: 112,
          mrp: 145,
          discountPercent: 23,
          deliverySla: "Tomorrow by 11:00 AM",
          deliveryDateEstimate: "10 Aug 2026, 11:00 AM",
          inStockCount: 52,
          isColdChain: true,
          batchExpiry: "06/2029",
          carrierPartner: "Delhivery Air"
        }
      ]
    },
    {
      id: "prod-cantharis",
      name: "Cantharis Dilution 30CH (Burns & Urinary Ease)",
      hindiName: "\u0915\u0948\u0928\u094D\u0925\u093E\u0930\u093F\u0938 30CH (\u091C\u0932\u0928, \u091B\u093E\u0932\u0947 \u0914\u0930 \u092A\u0947\u0936\u093E\u092C \u092E\u0947\u0902 \u091C\u0932\u0928)",
      latinName: "Lytta vesicatoria",
      brand: "SBL Sharda Boiron Laboratories",
      category: "dilution",
      form: "Liquid Dilution",
      packSize: "30 ml",
      defaultPotency: "30CH",
      availablePotencies: ["30CH", "200CH"],
      mrp: 115,
      bestPrice: 88,
      indicativeUses: [
        "Intense burning pain, scalds, sunburns, and blister formation",
        "Acute urinary tract discomfort with burning micturition"
      ],
      symptomsHindi: ["jalan", "chhale", "burns", "peshab me jalan", "uti"],
      fullComposition: "Cantharis 30CH HPUS.",
      dosageGuide: "4 drops in 1 teaspoon water every 3 hours during acute burning.",
      verifiedByPharmacist: true,
      safetyWarning: "Consult doctor if urinary fever persists beyond 24 hours.",
      requiresPrescription: false,
      totalSellers: 2,
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 15,
      sellerOffers: [
        {
          id: "offer-can-1",
          sellerId: "seller-sbl-depot",
          sellerName: "SBL Certified Distribution Hub",
          sellerCity: "Ghaziabad",
          sellerBadge: "Super Saver",
          badgeType: "best_price",
          price: 88,
          mrp: 115,
          discountPercent: 23,
          deliverySla: "Tomorrow by 12:00 PM",
          deliveryDateEstimate: "10 Aug 2026, 12:00 PM",
          inStockCount: 40,
          isColdChain: true,
          batchExpiry: "04/2029",
          carrierPartner: "Delhivery"
        }
      ]
    },
    {
      id: "prod-thuja",
      name: "Thuja Occidentalis 200CH (Warts & Skin Growths)",
      hindiName: "\u0925\u0942\u091C\u093E \u0911\u0915\u094D\u0938\u0940\u0921\u0947\u0902\u091F\u093E\u0932\u093F\u0938 200CH (\u092E\u0938\u094D\u0938\u0947 \u0914\u0930 \u0924\u094D\u0935\u091A\u093E \u0915\u0940 \u0913\u0935\u0930\u0917\u094D\u0930\u094B\u0925)",
      latinName: "Thuja occidentalis Linn.",
      brand: "Dr. Reckeweg Germany",
      category: "dilution",
      form: "Liquid Dilution",
      packSize: "20 ml",
      defaultPotency: "200CH",
      availablePotencies: ["30CH", "200CH", "1M"],
      mrp: 190,
      bestPrice: 158,
      indicativeUses: [
        "Specific constitutional remedy for skin warts, polypoid growths, and corns",
        "Regulates abnormal skin cell proliferation"
      ],
      symptomsHindi: ["massa", "warts", "corns", "polyps", "skin growth"],
      fullComposition: "Thuja occidentalis 200CH.",
      dosageGuide: "4 drops once daily on an empty stomach in morning.",
      verifiedByPharmacist: true,
      safetyWarning: "Oral administration only. Consistent use for 6-8 weeks recommended.",
      requiresPrescription: false,
      totalSellers: 3,
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80",
      consumptionDays: 60,
      sellerOffers: [
        {
          id: "offer-thu-1",
          sellerId: "seller-reckeweg-direct",
          sellerName: "Dr. Reckeweg Official Flagship Store",
          sellerCity: "Noida",
          sellerBadge: "Official Brand Store",
          badgeType: "official",
          price: 158,
          mrp: 190,
          discountPercent: 17,
          deliverySla: "Tomorrow by 1:00 PM",
          deliveryDateEstimate: "10 Aug 2026, 1:00 PM",
          inStockCount: 70,
          isColdChain: true,
          batchExpiry: "10/2029",
          carrierPartner: "BlueDart Air"
        }
      ]
    }
  ];
  var MOCK_DOCTORS = [
    {
      id: "doc-1",
      name: "Dr. Ananya Sharma, MD (Hom)",
      degrees: "BHMS (Gold Medalist), MD (Homeopathy - Delhi Univ)",
      experienceYears: 16,
      specialty: "Chronic Allergies, Pediatrics & Constitutional Healing",
      fee: 499,
      rating: 4.96,
      totalConsultations: 12400,
      languages: ["Hindi", "English", "Punjabi"],
      nextAvailableSlot: "Today in 15 mins (Live Video/Audio)",
      avatar: "https://images.unsplash.com/photo-1594824813589-cf7782b535d8?w=200&auto=format&fit=crop&q=80"
    },
    {
      id: "doc-2",
      name: "Dr. Rajeshwar Banerjee, BHMS",
      degrees: "BHMS (NIH Kolkata), PG Hom (London)",
      experienceYears: 24,
      specialty: "Arthritis, Gastric Disorders & Chronic Skin Conditions",
      fee: 599,
      rating: 4.92,
      totalConsultations: 28900,
      languages: ["Hindi", "Bengali", "English"],
      nextAvailableSlot: "Today at 4:30 PM",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80"
    }
  ];
  var INITIAL_HEALTH_PROFILE = {
    name: "Abhishek Roy",
    age: 34,
    gender: "Male",
    chronicConditions: ["Gastric Acidity / Reflux", "Mild Morning Joint Stiffness", "Seasonal Dust Allergy"],
    activeRemedies: ["Nux Vomica 200CH (Night)", "Arnica Montana 30CH (Post-workout)", "Five Phos 6X (Daily tonic)"],
    preferredLanguage: "hinglish",
    preferredPincode: "110001",
    allowExplainableAI: true
  };
  var INITIAL_ORDERS = [
    {
      orderId: "1GOLI-98421",
      idempotencyKey: "idem-key-98421-2026",
      createdAt: "08 Aug 2026, 09:30 AM",
      items: [
        {
          product: MOCK_PRODUCTS[0],
          // Arnica
          selectedPotency: "30CH",
          selectedOffer: MOCK_PRODUCTS[0].sellerOffers[0],
          quantity: 1
        },
        {
          product: MOCK_PRODUCTS[1],
          // Nux Vomica
          selectedPotency: "200CH",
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
        name: "Abhishek Roy",
        phone: "+91 98765 43210",
        pincode: "110001",
        addressLine: "Flat 4B, Green Park Towers",
        city: "New Delhi",
        state: "Delhi"
      },
      deliveryEstimate: "Today by 2:00 PM",
      carrierPartner: "Hyperlocal 1goli Courier (Cold-Chain Box #19)",
      paymentMode: "UPI_AUTO",
      status: "OUT_FOR_DELIVERY",
      isPrescriptionVerified: true,
      milestones: [
        { title: "Order Placed (Idempotent Lock Active)", timestamp: "09:30 AM", completed: true, description: "Order recorded with zero double-charge guarantee" },
        { title: "Registered Homeopath Verified Batch", timestamp: "09:45 AM", completed: true, description: "Batch #29188 verified for 100% seal integrity" },
        { title: "Cold-Chain Insulated Packing Complete", timestamp: "10:15 AM", completed: true, description: "Packed in anti-radiation tamper-evident bubble pod" },
        { title: "Dispatched via Hyperlocal Hub", timestamp: "11:00 AM", completed: true, description: "Handed over to rider (Vehicle DL-1S-7729)" },
        { title: "Out for Delivery (1.2 km away)", timestamp: "01:15 PM", completed: true, description: "Delivery agent is arriving at your gate" }
      ]
    }
  ];

  // src/searchEngine.ts
  var SYMPTOM_DICTIONARY = {
    "pet dard": {
      remedies: ["prod-nux-vomica", "prod-r1-drops"],
      hindiLabel: "\u092A\u0947\u091F \u0926\u0930\u094D\u0926, \u0917\u0948\u0938 \u0914\u0930 \u092C\u0926\u0939\u091C\u092E\u0940",
      englishDescription: "Stomach Ache, Gastric Spasm & Acid Indigestion"
    },
    "gas": {
      remedies: ["prod-nux-vomica"],
      hindiLabel: "\u0917\u0948\u0938 \u0914\u0930 \u090F\u0938\u093F\u0921\u093F\u091F\u0940",
      englishDescription: "Acidity, Heartburn & Flatulence"
    },
    "acidity": {
      remedies: ["prod-nux-vomica"],
      hindiLabel: "\u0916\u091F\u094D\u091F\u0940 \u0921\u0915\u093E\u0930 \u0914\u0930 \u0938\u0940\u0928\u0947 \u092E\u0947\u0902 \u091C\u0932\u0928",
      englishDescription: "Hyperacidity & Sour Eructations"
    },
    "chot": {
      remedies: ["prod-arnica", "prod-cantharis"],
      hindiLabel: "\u091A\u094B\u091F, \u092E\u094B\u091A \u0914\u0930 \u0905\u0902\u0926\u0930\u0942\u0928\u0940 \u0926\u0930\u094D\u0926",
      englishDescription: "Blunt Injury, Bruises & Muscular Shock"
    },
    "dard": {
      remedies: ["prod-arnica", "prod-rhus-tox"],
      hindiLabel: "\u092E\u093E\u0902\u0938\u092A\u0947\u0936\u093F\u092F\u094B\u0902 \u0914\u0930 \u091C\u094B\u0921\u093C\u094B\u0902 \u0915\u093E \u0926\u0930\u094D\u0926",
      englishDescription: "Body Ache, Soreness & Joint Stiffness"
    },
    "moch": {
      remedies: ["prod-arnica", "prod-rhus-tox"],
      hindiLabel: "\u092A\u0948\u0930 \u092E\u0947\u0902 \u092E\u094B\u091A \u0914\u0930 \u0916\u093F\u0902\u091A\u093E\u0935",
      englishDescription: "Sprains, Strains & Ligament Soreness"
    },
    "gala kharab": {
      remedies: ["prod-r1-drops"],
      hindiLabel: "\u0917\u0932\u093E \u0916\u0930\u093E\u092C, \u091F\u0949\u0928\u094D\u0938\u093F\u0932 \u0914\u0930 \u0926\u0930\u094D\u0926",
      englishDescription: "Sore Throat, Swollen Tonsils & Pharyngitis"
    },
    "tonsils": {
      remedies: ["prod-r1-drops"],
      hindiLabel: "\u091F\u0949\u0928\u094D\u0938\u093F\u0932\u094D\u0938 \u092E\u0947\u0902 \u0938\u0942\u091C\u0928 \u0914\u0930 \u0928\u093F\u0917\u0932\u0928\u0947 \u092E\u0947\u0902 \u0926\u0930\u094D\u0926",
      englishDescription: "Tonsillitis & Glandular Tender Neck"
    },
    "chehre ke daag": {
      remedies: ["prod-berberis-aquifolium"],
      hindiLabel: "\u0915\u0940\u0932 \u092E\u0941\u0902\u0939\u093E\u0938\u0947 \u0914\u0930 \u091A\u0947\u0939\u0930\u0947 \u0915\u0947 \u0915\u093E\u0932\u0947 \u0926\u093E\u0917",
      englishDescription: "Acne, Pimples, Blemishes & Clear Glow"
    },
    "pimples": {
      remedies: ["prod-berberis-aquifolium"],
      hindiLabel: "\u092E\u0941\u0902\u0939\u093E\u0938\u0947 \u0914\u0930 \u0924\u0948\u0932\u0940\u092F \u0924\u094D\u0935\u091A\u093E",
      englishDescription: "Facial Acne Vulgaris & Rough Skin"
    },
    "kamzori": {
      remedies: ["prod-five-phos"],
      hindiLabel: "\u0936\u093E\u0930\u0940\u0930\u093F\u0915 \u0914\u0930 \u092E\u093E\u0928\u0938\u093F\u0915 \u0915\u092E\u091C\u094B\u0930\u0940",
      englishDescription: "Physical Exhaustion, Fatigue & Vitality Loss"
    },
    "thakan": {
      remedies: ["prod-five-phos"],
      hindiLabel: "\u0926\u093F\u0928\u092D\u0930 \u0915\u0940 \u0925\u0915\u093E\u0928 \u0914\u0930 \u0924\u0928\u093E\u0935",
      englishDescription: "Chronic Fatigue & Brain Fog"
    },
    "jod dard": {
      remedies: ["prod-rhus-tox", "prod-arnica"],
      hindiLabel: "\u0917\u0920\u093F\u092F\u093E \u0914\u0930 \u0918\u0941\u091F\u0928\u094B\u0902 \u0915\u093E \u0926\u0930\u094D\u0926",
      englishDescription: "Rheumatic Joint Stiffness & Arthritis"
    },
    "gathiya": {
      remedies: ["prod-rhus-tox"],
      hindiLabel: "\u0917\u0920\u093F\u092F\u093E \u0914\u0930 \u092E\u094C\u0938\u092E \u0938\u0947 \u092C\u095D\u0924\u093E \u0926\u0930\u094D\u0926",
      englishDescription: "Arthritis Aggravated by Cold/Rain"
    },
    "jalan": {
      remedies: ["prod-cantharis"],
      hindiLabel: "\u091C\u0932\u0928, \u0906\u0917 \u0938\u0947 \u091B\u093E\u0932\u0947 \u0914\u0930 \u092A\u0947\u0936\u093E\u092C \u092E\u0947\u0902 \u091C\u0932\u0928",
      englishDescription: "Burns, Scalds & Burning Micturition"
    },
    "massa": {
      remedies: ["prod-thuja"],
      hindiLabel: "\u092E\u0938\u094D\u0938\u0947 \u0914\u0930 \u092E\u0938\u094D\u0938\u094B\u0902 \u0915\u0940 \u0930\u094B\u0915\u0925\u093E\u092E",
      englishDescription: "Warts, Polyps & Skin Overgrowths"
    }
  };
  var SemanticSearchEngine = class {
    products;
    constructor(products = MOCK_PRODUCTS) {
      this.products = products;
    }
    search(rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        return this.products.map((p) => ({
          product: p,
          relevanceScore: 1,
          matchReason: "Featured remedy in your health profile"
        }));
      }
      let extractedPotency = void 0;
      const potencyMatch = q.match(/\b(q|3x|6x|12x|30|30ch|200|200ch|1m|10m)\b/i);
      let cleanedQuery = q;
      if (potencyMatch) {
        const pFound = potencyMatch[1].toUpperCase();
        extractedPotency = pFound.endsWith("CH") || pFound === "Q" || pFound.endsWith("X") || pFound.endsWith("M") ? pFound : `${pFound}CH`;
        cleanedQuery = q.replace(potencyMatch[0], "").trim();
      }
      const results = [];
      let matchedSymptomRemedyIds = [];
      let symptomReason = "";
      for (const [symptomKey, data] of Object.entries(SYMPTOM_DICTIONARY)) {
        if (q.includes(symptomKey) || symptomKey.includes(cleanedQuery)) {
          matchedSymptomRemedyIds.push(...data.remedies);
          symptomReason = `Symptom match: ${data.hindiLabel} (${data.englishDescription})`;
        }
      }
      for (const product of this.products) {
        let score = 0;
        let reason = "";
        const nameLower = product.name.toLowerCase();
        const hindiLower = product.hindiName.toLowerCase();
        const latinLower = product.latinName.toLowerCase();
        const brandLower = product.brand.toLowerCase();
        const usesLower = product.indicativeUses.join(" ").toLowerCase();
        const hindiSymptoms = product.symptomsHindi.join(" ").toLowerCase();
        if (nameLower.includes(cleanedQuery)) {
          score += 80;
          reason = `Direct medicine match for "${cleanedQuery}"`;
        } else if (latinLower.includes(cleanedQuery)) {
          score += 70;
          reason = `Botanical latin match for "${product.latinName}"`;
        } else if (hindiLower.includes(cleanedQuery) || hindiSymptoms.includes(cleanedQuery)) {
          score += 75;
          reason = `Hindi symptom match: ${product.hindiName.split("(")[0]}`;
        } else if (brandLower.includes(cleanedQuery)) {
          score += 60;
          reason = `Official manufacturer store: ${product.brand}`;
        } else if (usesLower.includes(cleanedQuery)) {
          score += 50;
          reason = `Therapeutic indication match`;
        }
        if (matchedSymptomRemedyIds.includes(product.id)) {
          score += 90;
          reason = symptomReason || "High-confidence symptom resolution";
        }
        if (score === 0) {
          const words = cleanedQuery.split(/\s+/);
          for (const w of words) {
            if (w.length > 2 && (nameLower.includes(w) || usesLower.includes(w) || hindiSymptoms.includes(w))) {
              score += 30;
              reason = `Fuzzy phonetic match for "${w}"`;
            }
          }
        }
        if (extractedPotency && product.availablePotencies.includes(extractedPotency)) {
          score += 20;
        }
        if (score > 0) {
          results.push({
            product,
            relevanceScore: score,
            matchReason: reason,
            highlightedPotency: extractedPotency
          });
        }
      }
      results.sort((a, b) => b.relevanceScore - a.relevanceScore);
      return results;
    }
    getAutocompleteSuggestions(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        return {
          medicines: this.products.slice(0, 4).map((p) => ({
            id: p.id,
            name: p.name,
            brand: p.brand,
            price: p.bestPrice,
            form: p.form
          })),
          symptoms: [
            { query: "pet dard ki dawa", matchedCount: 2, hindiMeaning: "\u0917\u0948\u0938 \u0914\u0930 \u092A\u0947\u091F \u092E\u0947\u0902 \u0926\u0930\u094D\u0926" },
            { query: "chot dard & neel", matchedCount: 2, hindiMeaning: "\u091A\u094B\u091F, \u092E\u094B\u091A \u0914\u0930 \u0938\u0942\u091C\u0928" },
            { query: "gala kharab & tonsils", matchedCount: 1, hindiMeaning: "\u0917\u0932\u0947 \u092E\u0947\u0902 \u0926\u0930\u094D\u0926 \u0914\u0930 \u0916\u0930\u093E\u0936" },
            { query: "chehre ke pimples", matchedCount: 1, hindiMeaning: "\u0938\u093E\u092B \u0924\u094D\u0935\u091A\u093E \u0914\u0930 \u092E\u0941\u0902\u0939\u093E\u0938\u0947" }
          ],
          brands: [
            { name: "Dr. Willmar Schwabe", count: 3, origin: "Germany" },
            { name: "Dr. Reckeweg & Co", count: 3, origin: "Germany" },
            { name: "SBL Sharda Boiron", count: 2, origin: "India" }
          ],
          doctors: [
            { name: "Dr. Ananya Sharma", specialty: "Pediatrics & Allergies", fee: 499 },
            { name: "Dr. Rajeshwar Banerjee", specialty: "Arthritis & Gastric", fee: 599 }
          ]
        };
      }
      const matchedMeds = this.products.filter((p) => p.name.toLowerCase().includes(q) || p.symptomsHindi.some((s) => s.includes(q)) || p.indicativeUses.some((u) => u.toLowerCase().includes(q))).slice(0, 4).map((p) => ({
        id: p.id,
        name: p.name,
        brand: p.brand,
        price: p.bestPrice,
        form: p.form
      }));
      const matchedSymptoms = [];
      for (const [key, data] of Object.entries(SYMPTOM_DICTIONARY)) {
        if (key.includes(q) || data.hindiLabel.includes(q) || data.englishDescription.toLowerCase().includes(q)) {
          matchedSymptoms.push({
            query: key,
            matchedCount: data.remedies.length,
            hindiMeaning: data.hindiLabel
          });
        }
      }
      return {
        medicines: matchedMeds,
        symptoms: matchedSymptoms.slice(0, 4),
        brands: [
          { name: "Dr. Willmar Schwabe", count: 3, origin: "Germany" },
          { name: "Dr. Reckeweg & Co", count: 3, origin: "Germany" },
          { name: "SBL Sharda Boiron", count: 2, origin: "India" }
        ].filter((b) => b.name.toLowerCase().includes(q)),
        doctors: [
          { name: "Dr. Ananya Sharma", specialty: "Pediatrics & Allergies", fee: 499 },
          { name: "Dr. Rajeshwar Banerjee", specialty: "Arthritis & Gastric", fee: 599 }
        ].filter((d) => d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q))
      };
    }
  };

  // src/components/Header.ts
  function renderHeader(cartCount, currentLang, currentPincode) {
    const langLabels = {
      en: "English",
      hi: "\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)",
      hinglish: "Hinglish",
      bn: "\u09AC\u09BE\u0982\u09B2\u09BE (Bengali)",
      ta: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD (Tamil)",
      mr: "\u092E\u0930\u093E\u0920\u0940 (Marathi)"
    };
    return `
  <header class="header-wrapper">
    <!-- Trust & Delivery Top Bar -->
    <div class="top-bar">
      <div class="container top-bar-inner">
        <div class="top-bar-left">
          <div class="pincode-picker" id="btn-pincode-picker" title="Change delivery pincode">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Deliver to <strong>${currentPincode} (Delhi NCR)</strong> &bull; <span style="color:#6EE7B7">Hyperlocal in 2 hrs</span></span>
          </div>
        </div>

        <div class="top-bar-right">
          <span style="font-size:0.75rem; color:#A7F3D0; display:flex; align-items:center; gap:4px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22L12 2zm0 3.5l7.5 13H4.5L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>
            100% Genuine Pharmacy Certified
          </span>

          <select class="lang-selector" id="select-language" title="Select preferred language">
            <option value="en" ${currentLang === "en" ? "selected" : ""}>English</option>
            <option value="hi" ${currentLang === "hi" ? "selected" : ""}>\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
            <option value="hinglish" ${currentLang === "hinglish" ? "selected" : ""}>Hinglish</option>
            <option value="bn" ${currentLang === "bn" ? "selected" : ""}>\u09AC\u09BE\u0982\u09B2\u09BE (Bengali)</option>
            <option value="ta" ${currentLang === "ta" ? "selected" : ""}>\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD (Tamil)</option>
            <option value="mr" ${currentLang === "mr" ? "selected" : ""}>\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
          </select>

          <button class="header-action-btn" id="btn-open-wa" style="color:#A7F3D0; padding:2px 8px; font-size:0.75rem;">
            WhatsApp Order
          </button>
          <button class="header-action-btn" id="btn-open-agent-api" style="color:#93C5FD; padding:2px 8px; font-size:0.75rem;">
            Agentic API
          </button>
          <button class="header-action-btn" id="btn-open-seller-central" style="background:#16463C; color:#A7F3D0; border:1px solid #2C7A65; padding:2px 10px; font-size:0.75rem; border-radius:4px; font-weight:700; display:flex; align-items:center; gap:4px;">
            <span>\u{1F4E6}</span> Seller Central
          </button>
          <button class="header-action-btn" id="btn-open-super-admin" style="background:#1E293B; color:#F59E0B; border:1px solid #F59E0B; padding:2px 10px; font-size:0.75rem; border-radius:4px; font-weight:700; display:flex; align-items:center; gap:4px;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Super Admin
          </button>
        </div>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="main-header">
      <div class="container main-header-inner">
        <!-- Logo -->
        <a href="#" class="brand-logo" id="btn-brand-home">
          <div class="brand-symbol">
            <span>1</span>
          </div>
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

        <!-- Dominant Search Bar (World-Class UX: Dominant element like Amazon/Google) -->
        <div class="search-container">
          <div class="search-input-wrapper" id="main-search-bar-trigger">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5" style="margin-right:6px;">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              class="search-input" 
              id="header-search-input"
              placeholder="Search medicine (e.g. 'Arnica 30'), symptom ('pet dard', 'gala kharab'), or brand..."
              readonly
            />
            <div class="search-actions">
              <button class="btn-search-voice" id="btn-trigger-voice" title="Speak in Hindi/English (Voice Search)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </svg>
              </button>
              <button class="btn-search-lens" id="btn-trigger-visual" title="Visual Prescription / Bottle Scanner">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </button>
              <button class="btn-search-submit" id="btn-submit-search">
                Find
              </button>
            </div>
          </div>
        </div>

        <!-- Right User Actions -->
        <div class="header-actions">
          <button class="header-action-btn" id="btn-open-doctor-consult">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <polyline points="17 11 19 13 23 9"/>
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
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            <span>Track Orders</span>
          </button>

          <button class="header-action-btn" id="btn-open-cart" style="background-color:var(--color-primary-50); padding:8px 12px; border-radius:var(--radius-pill);">
            <div style="position:relative; display:flex; align-items:center;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              ${cartCount > 0 ? `<span class="badge-count">${cartCount}</span>` : ""}
            </div>
            <span style="font-weight:700; color:var(--color-primary-900);">Cart</span>
          </button>
        </div>
      </div>
    </div>
  </header>
  `;
  }

  // src/components/TrustStrip.ts
  function renderTrustStrip() {
    return `
  <section class="trust-strip">
    <div class="container">
      <div class="trust-strip-inner">
        <!-- 1. Licensed Pharmacy Guarantee -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">100% Genuine Pharmacy Certified</div>
            <div class="trust-text-secondary">Licensed DL-20B/314 &bull; Direct Brand Stock</div>
          </div>
        </div>

        <!-- 2. Cold Chain & Radiation Shield -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">Insulated Cold-Chain Packing</div>
            <div class="trust-text-secondary">Protected from heat & sunlight during transit</div>
          </div>
        </div>

        <!-- 3. Certified Pharmacist Batch Review -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
              <path d="M9 14l2 2 4-4"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">Pharmacist Verified Batches</div>
            <div class="trust-text-secondary">Every seal checked before dispatch</div>
          </div>
        </div>

        <!-- 4. Atomic Idempotent Checkout SLA -->
        <div class="trust-item">
          <div class="trust-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div>
            <div class="trust-text-primary">Hyperlocal 2-Hour Delivery</div>
            <div class="trust-text-secondary">Real-time carrier SLA & zero double-charge</div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
  }

  // src/components/ReorderRail.ts
  function renderReorderRail(reorderProducts, liveReorderItems) {
    if (liveReorderItems && liveReorderItems.length > 0) {
      return `
    <section class="reorder-rail-section">
      <div class="container">
        <div class="section-header">
          <div class="section-title-wrap">
            <h2 class="section-title">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                <path d="M21 3v5h-5"/>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                <path d="M8 16H3v5"/>
              </svg>
              Personalized 30-Day Course Refill & Reorder
            </h2>
            <p class="section-subtitle">
              Calculated live from your PostgreSQL order history &mdash; never run out of regular dilutions
            </p>
          </div>
          <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-600); cursor:pointer;" id="btn-view-all-refills">
            Health Profile Reminders &rarr;
          </div>
        </div>

        <div class="reorder-grid">
          ${liveReorderItems.map((item) => {
        const isUrgent = item.is_refill_due;
        const badgeClass = isUrgent ? "cycle-due-urgent" : "cycle-due-soon";
        const badgeText = `Refill Due (Ordered: ${item.last_ordered_date})`;
        return `
            <div class="reorder-card" style="background:#FFFFFF; border:1px solid #E2E8E5; border-radius:12px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 2px 8px rgba(12,45,39,0.04);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="font-size:11px; font-weight:700; color:#1A6B54; display:flex; align-items:center; gap:4px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83"/></svg>
                  30-Day Cycle
                </span>
                <span class="reorder-cycle-badge ${badgeClass}" style="font-size:10px; font-weight:700; background:${isUrgent ? "#FEE2E2" : "#E8F7F0"}; color:${isUrgent ? "#991B1B" : "#0F8A5F"}; padding:3px 8px; border-radius:20px;">
                  ${badgeText}
                </span>
              </div>

              <div style="display:flex; gap:14px; align-items:center;">
                <img src="${item.image}" alt="${item.name}" style="width:64px; height:64px; object-fit:cover; border-radius:8px; border:1px solid #E2E8E5; flex-shrink:0;" />
                <div style="flex:1;">
                  <div style="font-weight:700; font-size:14px; color:#0C2D27; line-height:1.3;">${item.name}</div>
                  <div style="font-size:12px; color:#64748B; margin-top:2px;">${item.brand} &bull; ${item.recommended_potency}</div>
                  <div style="font-size:11px; color:#1A6B54; margin-top:4px; font-weight:600;">
                    ${item.days_since_last_order} days consumed
                  </div>
                </div>
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px solid #F1F5F9;">
                <div>
                  <div style="font-size:16px; font-weight:800; color:#0C2D27;">\u20B9${item.recommended_price} <span style="font-size:12px; font-weight:500; color:#94A3B8; text-decoration:line-through;">\u20B9${item.mrp}</span></div>
                  <div style="font-size:10px; color:#64748B;">Seller: ${item.recommended_seller_id}</div>
                </div>
                <button class="btn-one-tap-reorder" data-reorder-id="${item.product_id}" data-seller-id="${item.recommended_seller_id}" data-price="${item.recommended_price}" style="background:#1A6B54; color:#FFFFFF; border:none; padding:8px 14px; font-size:12px; font-weight:700; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:6px;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                  1-Tap Refill
                </button>
              </div>
            </div>
            `;
      }).join("")}
        </div>
      </div>
    </section>
    `;
    }
    if (reorderProducts.length === 0) return "";
    return `
  <section class="reorder-rail-section">
    <div class="container">
      <div class="section-header">
        <div class="section-title-wrap">
          <h2 class="section-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
              <path d="M21 3v5h-5"/>
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
              <path d="M8 16H3v5"/>
            </svg>
            Personalized Reorder & 30-Day Refill Due
          </h2>
          <p class="section-subtitle">
            Based on your course consumption cycle &mdash; never run out of regular dilutions
          </p>
        </div>
        <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-600); cursor:pointer;" id="btn-view-all-refills">
          Manage Health Reminders &rarr;
        </div>
      </div>

      <div class="reorder-grid">
        ${reorderProducts.map((prod) => {
      const topOffer = prod.sellerOffers[0];
      const isUrgent = prod.reorderUrgency === "urgent";
      const badgeClass = isUrgent ? "cycle-due-urgent" : "cycle-due-soon";
      const badgeText = isUrgent ? `Refill due in ${30 - (prod.daysSinceLastPurchase || 27)} days` : "Course active (60%)";
      return `
          <div class="reorder-card" style="background:#FFFFFF; border:1px solid #E2E8E5; border-radius:12px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 2px 8px rgba(12,45,39,0.04);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:11px; font-weight:700; color:#1A6B54; display:flex; align-items:center; gap:4px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83"/></svg>
                30-Day Cycle
              </span>
              <span class="reorder-cycle-badge ${badgeClass}" style="font-size:10px; font-weight:700; background:${isUrgent ? "#FEE2E2" : "#E8F7F0"}; color:${isUrgent ? "#991B1B" : "#0F8A5F"}; padding:3px 8px; border-radius:20px;">
                ${badgeText}
              </span>
            </div>

            <div style="display:flex; gap:14px; align-items:center;">
              <img src="${prod.image}" alt="${prod.name}" style="width:64px; height:64px; object-fit:cover; border-radius:8px; border:1px solid #E2E8E5; flex-shrink:0;" />
              <div style="flex:1;">
                <div style="font-weight:700; font-size:14px; color:#0C2D27; line-height:1.3;">${prod.name}</div>
                <div style="font-size:12px; color:#64748B; margin-top:2px;">${prod.brand} &bull; ${prod.defaultPotency}</div>
                <div style="font-size:11px; color:#1A6B54; margin-top:4px; font-weight:600;">
                  ${prod.explainableReason?.headline || "Standard 30-day course"}
                </div>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px solid #F1F5F9;">
              <div>
                <div style="font-size:16px; font-weight:800; color:#0C2D27;">\u20B9${topOffer.price} <span style="font-size:12px; font-weight:500; color:#94A3B8; text-decoration:line-through;">\u20B9${prod.mrp}</span></div>
                <div style="font-size:10px; color:#64748B;">Seller: ${topOffer.sellerName || topOffer.sellerId}</div>
              </div>
              <button class="btn-one-tap-reorder" data-reorder-id="${prod.id}" style="background:#1A6B54; color:#FFFFFF; border:none; padding:8px 14px; font-size:12px; font-weight:700; border-radius:6px; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
                1-Tap Refill
              </button>
            </div>
          </div>
          `;
    }).join("")}
      </div>
    </div>
  </section>
  `;
  }

  // src/components/CategoryRail.ts
  var CATEGORIES = [
    {
      id: "all",
      label: "All Medicines",
      hindiLabel: "\u0938\u092D\u0940 \u0926\u0935\u093E\u0907\u092F\u093E\u0902",
      subtext: "Catalog Core",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
    },
    {
      id: "dilution",
      label: "Dilutions",
      hindiLabel: "\u0921\u093E\u092F\u0932\u094D\u092F\u0942\u0936\u0928 (30CH/200CH)",
      subtext: "Schwabe & SBL",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>`
    },
    {
      id: "mother_tincture",
      label: "Mother Tinctures",
      hindiLabel: "\u092E\u0926\u0930 \u091F\u093F\u0902\u091A\u0930 (Q)",
      subtext: "Botanical Extracts",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 0-7.54 16.59L12 22l7.54-3.41A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>`
    },
    {
      id: "patent_drops",
      label: "Patent & R-Drops",
      hindiLabel: "\u0921\u0949. \u0930\u0947\u0915\u0935\u0947\u0917 \u0921\u094D\u0930\u0949\u092A\u094D\u0938",
      subtext: "R1 to R89 Drops",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
    },
    {
      id: "biochemic",
      label: "Biochemics",
      hindiLabel: "\u092C\u093E\u092F\u094B\u0915\u0947\u092E\u093F\u0915 \u0938\u093E\u0932\u094D\u091F\u094D\u0938 (6X)",
      subtext: "Tissue Salts",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>`
    },
    {
      id: "trituration",
      label: "Triturations",
      hindiLabel: "\u091F\u094D\u0930\u093F\u091A\u094D\u092F\u0941\u0930\u0947\u0936\u0928 \u091F\u0948\u092C\u0932\u0947\u091F\u094D\u0938",
      subtext: "Purified Pellets",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`
    },
    {
      id: "cosmetic",
      label: "Herbal Care",
      hindiLabel: "\u0939\u0930\u094D\u092C\u0932 \u0936\u0948\u092E\u094D\u092A\u0942 \u0935 \u0915\u094D\u0930\u0940\u092E",
      subtext: "Skin & Hair",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
    },
    {
      id: "devices",
      label: "Home Devices",
      hindiLabel: "\u092C\u0940\u092A\u0940 \u0935 \u0936\u0941\u0917\u0930 \u092E\u0949\u0928\u093F\u091F\u0930",
      subtext: "Omron & AccuChek",
      svgIcon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`
    }
  ];
  function renderCategoryRail(activeCategory) {
    return `
  <section class="category-rail-section">
    <div class="container">
      <div class="category-rail">
        ${CATEGORIES.map((cat) => `
          <div class="category-pill ${activeCategory === cat.id ? "active" : ""}" data-category-id="${cat.id}">
            <div class="category-icon-box">
              ${cat.svgIcon}
            </div>
            <div class="category-label">${cat.label}</div>
            <div class="category-subtext">${cat.subtext}</div>
          </div>
        `).join("")}
      </div>
    </div>
  </section>
  `;
  }

  // src/components/ProductCard.ts
  function renderProductCard(product, selectedPotencyMap, isMultiSeller = false) {
    const activePotency = selectedPotencyMap[product.id] || product.defaultPotency;
    const bestOffer = product.sellerOffers[0] || {
      id: "offer-direct",
      sellerId: "seller-bareilly-dn",
      sellerName: "1goli Central Bareilly Depot",
      sellerCity: "Bareilly",
      price: product.bestPrice,
      discountPercent: 12,
      deliverySla: "2-Day Express Delivery",
      batchExpiry: "08/2028",
      badgeType: "official"
    };
    const fastestOffer = product.sellerOffers.find((o) => o.badgeType === "fastest_sla") || bestOffer;
    const explainableTag = product.explainableReason ? `
    <div class="explainable-ai-tag" title="${product.explainableReason.explanation}">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/>
      </svg>
      <span><strong>AI Context:</strong> ${product.explainableReason.headline}</span>
    </div>
  ` : "";
    const rxBadge = product.requiresPrescription ? `
    <span class="badge-rx-gate">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
      Rx Needed
    </span>
  ` : `
    <span style="font-size:0.6875rem; color:var(--color-primary-700); font-weight:700;">
      100% Genuine Seal
    </span>
  `;
    const sellersBadge = isMultiSeller ? `
    <span class="badge-sellers-count">
      ${product.totalSellers} Sellers from &#8377;${product.bestPrice}
    </span>
  ` : `
    <span class="badge-single-seller" style="background:#0F172A; color:#38BDF8; font-size:10px; font-weight:700; padding:2px 8px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      1goli Direct Official Store
    </span>
  `;
    const compareOrViewBtn = isMultiSeller ? `
    <button class="btn-card-pdp" data-action="open-pdp" data-product-id="${product.id}">
      Compare ${product.totalSellers} Sellers
    </button>
  ` : `
    <button class="btn-card-pdp" data-action="open-pdp" data-product-id="${product.id}" style="background:#0F172A; color:#F8FAFC;">
      View Details
    </button>
  `;
    return `
  <div class="product-card" data-product-id="${product.id}">
    <div class="card-top-badges">
      ${rxBadge}
      ${sellersBadge}
    </div>

    <div class="product-img-wrapper" data-action="open-pdp" data-product-id="${product.id}">
      <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
    </div>

    <div class="product-brand">${product.brand}</div>
    <h3 class="product-title" data-action="open-pdp" data-product-id="${product.id}">
      ${product.name}
    </h3>

    <div class="product-indications">
      ${product.indicativeUses.slice(0, 2).join(" &bull; ")}
    </div>

    ${explainableTag}

    <!-- Potency Selector Pills -->
    <div class="potency-selector">
      ${product.availablePotencies.map((p) => `
        <button 
          class="potency-pill ${activePotency === p ? "active" : ""}" 
          data-action="select-potency" 
          data-product-id="${product.id}" 
          data-potency="${p}">
          ${p}
        </button>
      `).join("")}
    </div>

    <!-- Price & Fulfillment Preview -->
    <div class="card-price-ladder">
      <div class="price-row">
        <span class="current-price">&#8377;${bestOffer.price}</span>
        <span class="original-mrp">&#8377;${product.mrp}</span>
        <span class="discount-badge">${bestOffer.discountPercent}% OFF</span>
      </div>

      <div class="seller-sla-preview">
        <span class="sla-fastest">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
          ${isMultiSeller ? fastestOffer.deliverySla : "Bareilly Hub &bull; 2-Day Express"}
        </span>
        <span style="font-size:0.6875rem; color:var(--color-text-muted);">
          ${isMultiSeller ? `${bestOffer.sellerName.split(" ")[0]} Store` : "Direct Dispensing"}
        </span>
      </div>

      <div class="card-action-row">
        ${compareOrViewBtn}
        <button class="btn-card-add" data-action="quick-add" data-product-id="${product.id}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Add
        </button>
      </div>
    </div>
  </div>
  `;
  }

  // src/components/ProductDetailModal.ts
  function renderProductDetailModal(product, selectedPotency, selectedOfferId, isMultiSeller = false) {
    const activeOffer = product.sellerOffers.find((o) => o.id === selectedOfferId) || product.sellerOffers[0];
    const scorecard = SELLER_SCORECARDS[activeOffer.sellerId];
    const multiSellerLadderHtml = `
    <!-- Multi-Seller Price Comparison Ladder (Core 1goli Differentiator) -->
    <div class="seller-ladder-box">
      <div class="ladder-header">
        <div class="ladder-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          Multi-Seller Price & SLA Comparison Ladder (${product.sellerOffers.length} Licensed Stores)
        </div>
        <span style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">
          Live Verified Pricing
        </span>
      </div>

      ${product.sellerOffers.map((offer, idx) => {
      const isSelected = offer.id === activeOffer.id;
      let badgeHtml = "";
      if (idx === 0) {
        badgeHtml = '<span class="seller-badge-pill" style="background:#1A6B54; color:#FFFFFF; font-weight:700; padding:2px 8px; border-radius:4px; font-size:10px;">\u2605 Featured Offer (Buy Box)</span>';
      } else if (offer.badgeType === "best_price") {
        badgeHtml = '<span class="seller-badge-pill badge-best-price">Lowest Price</span>';
      } else if (offer.badgeType === "fastest_sla") {
        badgeHtml = '<span class="seller-badge-pill badge-fastest-sla">Fastest 2-Hr Delivery</span>';
      } else if (offer.badgeType === "official") {
        badgeHtml = '<span class="seller-badge-pill badge-top-rated">Official Depot</span>';
      }
      return `
        <div class="seller-offer-row ${isSelected ? "selected" : ""}" data-action="select-seller-offer" data-offer-id="${offer.id}">
          <div class="seller-meta">
            <div class="seller-name-row">
              <input type="radio" name="pdp_seller" ${isSelected ? "checked" : ""} />
              <span>${offer.sellerName}</span>
              ${badgeHtml}
            </div>
            <div class="seller-score-summary">
              ${offer.sellerCity} &bull; SLA: <strong>${offer.deliverySla}</strong> &bull; Batch Exp: ${offer.batchExpiry}
            </div>
          </div>

          <div class="seller-price-col">
            <div class="seller-offer-price">&#8377;${offer.price}</div>
            <div class="seller-offer-sla">${offer.discountPercent}% OFF</div>
          </div>
        </div>
        `;
    }).join("")}
    </div>
  `;
    const singleSellerDirectBoxHtml = `
    <!-- Single-Seller Certified Direct Fulfillment Box -->
    <div class="single-seller-fulfillment-box" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:var(--radius-md); padding:16px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
        <div>
          <span style="background:#0F172A; color:#38BDF8; font-size:10px; font-weight:700; padding:2px 8px; border-radius:4px; display:inline-flex; align-items:center; gap:4px;">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            1GOLI DIRECT VERIFIED DISPENSING
          </span>
          <h3 style="font-size:1.05rem; font-weight:700; color:var(--color-primary-900); margin:8px 0 2px;">
            ${activeOffer.sellerName}
          </h3>
          <div style="font-size:0.75rem; color:var(--color-text-secondary);">
            Central Licensed Depot (${activeOffer.sellerCity}) &bull; Batch Exp: <strong>${activeOffer.batchExpiry}</strong>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.375rem; font-weight:800; color:var(--color-primary-900);">&#8377;${activeOffer.price}</div>
          <div style="font-size:0.75rem; color:var(--color-success-emerald); font-weight:700;">${activeOffer.discountPercent}% OFF</div>
          <div style="font-size:0.6875rem; color:var(--color-text-muted); text-decoration:line-through;">MRP &#8377;${product.mrp}</div>
        </div>
      </div>
      <div style="font-size:0.6875rem; color:#0369A1; background:#E0F2FE; padding:6px 10px; border-radius:4px; display:flex; align-items:center; gap:6px; margin-top:10px;">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
        <span>Single-Seller Mode Active: Standard central warehouse fulfillment with sealed batch assurance.</span>
      </div>
    </div>
  `;
    return `
  <div class="modal-overlay active" id="pdp-modal-overlay">
    <div class="modal-container">
      <button class="btn-modal-close" id="btn-close-pdp">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div class="pdp-grid">
        <!-- Left: Image Gallery & Authenticity Strip -->
        <div class="pdp-gallery">
          <div class="pdp-main-img-box">
            <img src="${product.image}" alt="${product.name}" class="pdp-main-img" />
          </div>

          <div style="background-color:var(--color-primary-50); border:1px solid var(--color-primary-100); border-radius:var(--radius-md); padding:12px;">
            <div style="display:flex; align-items:center; gap:6px; font-weight:700; color:var(--color-primary-900); font-size:0.8125rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-primary-600)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              100% Genuine Manufacturer Batch Guarantee
            </div>
            <div style="font-size:0.6875rem; color:var(--color-text-secondary); margin-top:3px;">
              Direct procurement from ${product.brand}. Cold-chain temperature checked and sealed in radiation-shield tamper pouch.
            </div>
          </div>
        </div>

        <!-- Right: Details, Price Comparison Ladder or Single Seller Box, and Cart Actions -->
        <div>
          <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); text-transform:uppercase;">
            ${product.brand} &bull; ${product.form}
          </div>
          <h1 style="font-size:1.5rem; margin:4px 0 8px; color:var(--color-primary-900);">
            ${product.name}
          </h1>
          <div style="font-size:0.875rem; color:var(--color-primary-700); font-weight:600; margin-bottom:12px;">
            ${product.hindiName}
          </div>

          <!-- Potency Selector -->
          <div style="margin-bottom:16px;">
            <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900); margin-bottom:6px;">
              Select Potency:
            </div>
            <div class="potency-selector">
              ${product.availablePotencies.map((p) => `
                <button 
                  class="potency-pill ${selectedPotency === p ? "active" : ""}" 
                  data-action="pdp-change-potency" 
                  data-potency="${p}">
                  ${p}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- Fulfillment View: Multi-Seller Ladder vs Single-Seller Box -->
          ${isMultiSeller ? multiSellerLadderHtml : singleSellerDirectBoxHtml}

          <!-- Customer-Visible Seller Transparency Scorecard -->
          ${scorecard && isMultiSeller ? `
          <div class="seller-scorecard-modal">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900);">
                Seller Transparency Scorecard: ${scorecard.sellerName.split(" ")[0]}
              </div>
              <span style="font-size:0.6875rem; color:var(--color-text-muted);">DL: ${scorecard.licenseNo}</span>
            </div>
            <div class="score-grid">
              <div class="score-stat-box">
                <div class="score-stat-val">${scorecard.authenticityScore}%</div>
                <div class="score-stat-lbl">Authenticity Record</div>
              </div>
              <div class="score-stat-box">
                <div class="score-stat-val">${scorecard.onTimeDeliverySla}%</div>
                <div class="score-stat-lbl">On-Time SLA</div>
              </div>
              <div class="score-stat-box">
                <div class="score-stat-val">${scorecard.coldChainComplianceScore}%</div>
                <div class="score-stat-lbl">Cold-Chain Audited</div>
              </div>
            </div>
          </div>
          ` : ""}

          <!-- Add to Cart & Trust Callout -->
          <div style="margin-top:20px; display:flex; gap:12px;">
            <button class="btn-card-add" id="pdp-btn-add-cart" style="flex:1; padding:12px 20px; font-size:1rem; border-radius:var(--radius-md);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Add to Cart &bull; &#8377;${activeOffer.price}
            </button>
            <button class="btn-search-voice" id="pdp-btn-express-buy" title="1-Click Express Checkout" style="padding:12px 18px; border-radius:var(--radius-md); background:var(--color-secondary-600); color:#000; font-weight:700;">
              Instant Buy
            </button>
          </div>

          <div style="margin-top:14px; display:flex; align-items:center; gap:8px; font-size:0.75rem; color:var(--color-text-muted);">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            256-Bit SSL Encrypted &bull; Direct Manufacturer Sealed &bull; 7-Day Easy Replacement
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
  }

  // src/components/CartCheckoutDrawer.ts
  function renderCartCheckoutDrawer(items, isPrescriptionUploaded, currentPincode) {
    const subtotal = items.reduce((acc, item) => acc + item.selectedOffer.price * item.quantity, 0);
    const totalMrp = items.reduce((acc, item) => acc + item.product.mrp * item.quantity, 0);
    const totalDiscount = totalMrp - subtotal;
    const deliveryFee = subtotal > 500 ? 0 : 40;
    const finalTotal = subtotal + deliveryFee;
    const hasRxItem = items.some((item) => item.product.requiresPrescription);
    return `
  <div class="drawer-overlay active" id="cart-drawer-overlay">
    <div class="drawer-container">
      <!-- Drawer Header -->
      <div class="drawer-header">
        <div class="drawer-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Your Cart (${items.length} ${items.length === 1 ? "Item" : "Items"})
        </div>
        <button class="btn-modal-close" id="btn-close-cart" style="position:static;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <!-- Drawer Body -->
      <div class="drawer-body">
        ${items.length === 0 ? `
          <div style="text-align:center; padding:40px 20px;">
            <div style="width:64px; height:64px; border-radius:50%; background-color:var(--color-primary-50); color:var(--color-primary-600); display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </div>
            <h3 style="color:var(--color-primary-900); font-size:1.125rem; margin-bottom:6px;">Your cart is empty</h3>
            <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
              Search homeopathic dilutions, mother tinctures, or biochemic salts.
            </p>
            <button class="btn-search-submit" id="btn-cart-browse" style="padding:10px 24px;">Browse Remedies</button>
          </div>
        ` : `
          <!-- Shiprocket 3PL Multi-Carrier Real-Time Serviceability & SLA Badge -->
          <div style="background: linear-gradient(135deg, rgba(240, 253, 244, 0.9) 0%, rgba(230, 249, 238, 0.9) 100%); border: 1px solid #bbf7d0; border-radius: var(--radius-md); padding: 12px; margin-bottom: 14px; font-size: 0.78125rem; color: #166534;">
            <div style="display: flex; justify-content: space-between; align-items: center; font-weight: 700; margin-bottom: 4px;">
              <span style="display: flex; align-items: center; gap: 6px;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
                Shiprocket 3PL Logistics
              </span>
              <span style="background-color: #15803d; color: #ffffff; padding: 2px 7px; border-radius: 9999px; font-size: 0.6875rem; font-weight: 700;">
                Delhivery / BlueDart SLA: 24-48 Hrs
              </span>
            </div>
            <div style="color: #15803d; line-height: 1.35;">
              Delivering to Pincode <strong>${currentPincode}</strong> from nearest allocated seller hub with live AWB tracking & tamper-evident packaging.
            </div>
          </div>

          <!-- Cart Items List -->
          <div>
            ${items.map((item, idx) => `
              <div class="cart-item-card">
                <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" />
                <div class="cart-item-details">
                  <div>
                    <div class="cart-item-name">${item.product.name} (${item.selectedPotency})</div>
                    <div class="cart-item-seller">Seller: ${item.selectedOffer.sellerName.split(" ")[0]} &bull; Batch Exp: ${item.selectedOffer.batchExpiry}</div>
                  </div>

                  <div class="cart-qty-row">
                    <div style="font-weight:800; color:var(--color-primary-900);">
                      &#8377;${item.selectedOffer.price * item.quantity}
                      <span style="font-size:0.6875rem; font-weight:500; color:var(--color-text-muted); text-decoration:line-through;">
                        &#8377;${item.product.mrp * item.quantity}
                      </span>
                    </div>

                    <div class="qty-counter">
                      <button class="qty-btn" data-action="cart-decrease" data-index="${idx}">&minus;</button>
                      <span class="qty-val">${item.quantity}</span>
                      <button class="qty-btn" data-action="cart-increase" data-index="${idx}">&#43;</button>
                    </div>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>

          <!-- Inline Prescription Upload Module -->
          <div class="rx-upload-box">
            <div class="rx-upload-header">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
              ${isPrescriptionUploaded ? "Prescription Verified & Attached" : "Attach Prescription for Instant Verification"}
            </div>
            <div class="rx-upload-text">
              ${isPrescriptionUploaded ? "Your doctor prescription is digitally verified. Stored in your encrypted vault for future 1-tap reorders." : "Have a doctor prescription? Upload photo for 2-minute pharmacist sign-off, or consult a homeopath."}
            </div>
            <div class="rx-upload-btn-row">
              <button class="btn-upload-rx" id="btn-inline-upload-rx">
                ${isPrescriptionUploaded ? "&#10003; Re-Upload Photo" : "Upload Rx Photo"}
              </button>
              <button class="btn-consult-doctor-link" id="btn-cart-consult-doctor">
                Consult Doctor (&#8377;499)
              </button>
            </div>
          </div>

          <!-- Address Intelligence & 1-Click Saved Address Module (GoKwik-Style) -->
          <div style="background: white; border: 1px solid var(--color-border-medium); border-radius: var(--radius-md); padding: 12px; margin-top: 14px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <div style="font-size: 0.8125rem; font-weight: 700; color: var(--color-primary-900); display: flex; align-items: center; gap: 6px;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Delivery Address (Auto-Intelligence)
              </div>
              <span class="status-pill status-active" style="font-size: 0.6875rem;">1-CLICK READY</span>
            </div>
            <div style="font-size: 0.78125rem; color: var(--color-text-secondary); line-height: 1.4;">
              <strong style="color: var(--color-primary-900);">Abhishek Chaturvedi</strong> &bull; +91 9876543210<br/>
              Flat 402, Green Glen Heights, Connaught Place, New Delhi &bull; <strong>110001</strong>
            </div>
            <div style="display: flex; gap: 8px; margin-top: 8px;">
              <button style="padding: 4px 10px; font-size: 0.6875rem; border: 1px solid var(--color-border-medium); border-radius: var(--radius-sm); background: #f8fafc; cursor: pointer;">
                Change Address
              </button>
              <button style="padding: 4px 10px; font-size: 0.6875rem; border: 1px solid #bbf7d0; border-radius: var(--radius-sm); background: #f0fdf4; color: #166534; font-weight: 700; cursor: pointer;">
                &#10003; Primary Verified
              </button>
            </div>
          </div>

          <!-- Seller Coupon / Promotion Box -->
          <div style="margin-top: 14px; display: flex; gap: 8px;">
            <input type="text" id="input-cart-coupon" placeholder="Enter Promo / Seller Coupon (e.g. RECK15)" style="flex: 1; padding: 8px 12px; font-size: 0.78125rem; border: 1px solid var(--color-border-medium); border-radius: var(--radius-sm);" />
            <button class="btn-search-submit" style="padding: 8px 16px; font-size: 0.75rem; background: var(--color-primary-700);">Apply</button>
          </div>

          <!-- Payment Options (Razorpay India Gateway Integration + COD RTO Gating) -->
          <div style="margin-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <div style="font-size:0.8125rem; font-weight:700; color:var(--color-primary-900);">
                Select Payment Method:
              </div>
              <div style="display:flex; align-items:center; gap:4px; font-size:0.6875rem; color:#16a34a; font-weight:700;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                </svg>
                COD RTO Risk: LOW (0.0% RTO Risk)
              </div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">
              <label style="border:1.5px solid var(--color-primary-600); background-color:var(--color-primary-50); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:700; cursor:pointer;">
                <input type="radio" name="payment_mode" value="UPI" checked />
                <span>UPI (Instant 5% OFF)</span>
              </label>
              <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                <input type="radio" name="payment_mode" value="COD" />
                <span>Cash on Delivery (1-Tap)</span>
              </label>
              <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                <input type="radio" name="payment_mode" value="CARDS" />
                <span>Credit / Debit Cards</span>
              </label>
              <label style="border:1px solid var(--color-border-medium); border-radius:var(--radius-sm); padding:8px 10px; display:flex; align-items:center; gap:6px; font-size:0.75rem; font-weight:600; cursor:pointer;">
                <input type="radio" name="payment_mode" value="NETBANKING" />
                <span>NetBanking / Wallets</span>
              </label>
            </div>
          </div>
        `}
      </div>

      <!-- Drawer Footer with Idempotent Atomic Checkout -->
      ${items.length > 0 ? `
      <div class="drawer-footer">
        <div class="bill-summary-row">
          <span>Item Total (MRP)</span>
          <span>&#8377;${totalMrp}</span>
        </div>
        <div class="bill-summary-row">
          <span>Direct Pharmacy Savings</span>
          <span style="color:var(--color-success-emerald); font-weight:700;">-&#8377;${totalDiscount}</span>
        </div>
        <div class="bill-summary-row">
          <span>Cold-Chain Insulated Shipping</span>
          <span>${deliveryFee === 0 ? '<strong style="color:var(--color-success-emerald);">FREE</strong>' : `&#8377;${deliveryFee}`}</span>
        </div>
        <div class="bill-total-row">
          <span>To Pay</span>
          <span>&#8377;${finalTotal}</span>
        </div>

        <button class="btn-idempotent-checkout" id="btn-submit-idempotent-order">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
          Pay &bull; &#8377;${finalTotal} (Idempotent Atomic Checkout)
        </button>

        <div class="idempotency-lock-notice">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Protected by Idempotency Key: Zero double-charging, real-time inventory lock
        </div>
      </div>
      ` : ""}
    </div>
  </div>
  `;
  }

  // src/components/SearchModal.ts
  function renderSearchModal(query, isRecordingVoice, voiceTranscript, autocompleteData, searchResults) {
    return `
  <div class="modal-overlay active" id="search-modal-overlay">
    <div class="modal-container search-modal-container">
      <button class="btn-modal-close" id="btn-close-search-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <!-- Voice Waveform Recording State -->
        ${isRecordingVoice ? `
          <div class="voice-waveform-box">
            <div style="font-size:0.875rem; font-weight:700; color:#A7F3D0;">
              1goli Voice Commerce &bull; Listening in Hindi / Hinglish / English...
            </div>
            <div class="waveform-visualizer">
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
              <div class="waveform-bar"></div>
            </div>
            <div class="live-transcript-text">
              &ldquo;${voiceTranscript || "\u092C\u094B\u0932\u094B: \u092A\u0947\u091F \u0926\u0930\u094D\u0926 \u0915\u0940 \u0926\u0935\u093E, \u092F\u093E \u0906\u0930\u094D\u0928\u093F\u0915\u093E 200..."} &rdquo;
            </div>
            <button class="btn-search-submit" id="btn-stop-voice" style="background-color:#EF4444; border-radius:var(--radius-pill); font-size:0.8125rem; padding:6px 16px;">
              Done Speaking
            </button>
          </div>
        ` : ""}

        <!-- Interactive Search Input Inside Modal -->
        <div class="search-input-wrapper" style="margin-bottom:16px;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-600)" stroke-width="2.5" style="margin-right:6px;">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input 
            type="text" 
            class="search-input" 
            id="modal-search-input" 
            placeholder="Type symptom (e.g. 'pet dard', 'gala kharab'), potency, or medicine..." 
            value="${query}"
            autofocus
          />
          <button class="btn-search-voice" id="btn-modal-voice" title="Voice Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
          </button>
        </div>

        <!-- Curated Symptom Quick Chips -->
        <div style="margin-bottom:16px;">
          <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">
            QUICK SYMPTOM SEARCH (HINDI / HINGLISH NLU):
          </div>
          <div class="symptom-quick-chips">
            <span class="symptom-chip" data-search-term="pet dard">\u092A\u0947\u091F \u0926\u0930\u094D\u0926 \u0935 \u0917\u0948\u0938 (Acidity)</span>
            <span class="symptom-chip" data-search-term="chot dard">\u091A\u094B\u091F, \u092E\u094B\u091A \u0935 \u0938\u0942\u091C\u0928 (Arnica)</span>
            <span class="symptom-chip" data-search-term="gala kharab">\u0917\u0932\u093E \u0916\u0930\u093E\u092C \u0935 \u091F\u0949\u0928\u094D\u0938\u093F\u0932\u094D\u0938 (R1)</span>
            <span class="symptom-chip" data-search-term="chehre ke daag">\u0915\u0940\u0932 \u092E\u0941\u0902\u0939\u093E\u0938\u0947 \u0935 \u0928\u093F\u0916\u093E\u0930 (Berberis)</span>
            <span class="symptom-chip" data-search-term="kamzori">\u0925\u0915\u093E\u0928 \u0935 \u0915\u092E\u091C\u094B\u0930\u0940 (Five Phos)</span>
            <span class="symptom-chip" data-search-term="jod dard">\u091C\u094B\u095C\u094B\u0902 \u0915\u093E \u0926\u0930\u094D\u0926 \u0935 \u0905\u0915\u095C\u0928 (Rhus Tox)</span>
            <span class="symptom-chip" data-search-term="jalan">\u091C\u0932\u0928 \u0935 \u091B\u093E\u0932\u0947 (Cantharis)</span>
          </div>
        </div>

        <!-- Categorized Autocomplete Results or Search Results List -->
        ${query ? `
          <div>
            <div style="font-size:0.8125rem; font-weight:800; color:var(--color-primary-900); margin-bottom:8px; display:flex; justify-content:space-between;">
              <span>Semantic Search Results (${searchResults.length} Remedies Found)</span>
              <span style="font-size:0.6875rem; color:var(--color-success-emerald);">pgvector Hybrid Scored</span>
            </div>

            <div style="display:flex; flex-direction:column; gap:8px;">
              ${searchResults.map((res) => `
                <div class="seller-offer-row" data-action="open-pdp" data-product-id="${res.product.id}" style="cursor:pointer;">
                  <div style="display:flex; gap:10px; align-items:center;">
                    <img src="${res.product.image}" alt="${res.product.name}" style="width:44px; height:44px; object-fit:contain; border-radius:4px; background-color:var(--color-canvas);" />
                    <div>
                      <div style="font-weight:700; color:var(--color-primary-900); font-size:0.875rem;">
                        ${res.product.name}
                      </div>
                      <div style="font-size:0.6875rem; color:var(--color-primary-700);">
                        ${res.matchReason} ${res.highlightedPotency ? `&bull; Potency <strong>${res.highlightedPotency}</strong>` : ""}
                      </div>
                    </div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-weight:800; color:var(--color-primary-900);">&#8377;${res.product.bestPrice}</div>
                    <div style="font-size:0.6875rem; color:var(--color-text-muted);">${res.product.totalSellers} Sellers</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : `
          <!-- Default Autocomplete Suggestions Grid -->
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">
                POPULAR HOMEOPATHIC REMEDIES:
              </div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${autocompleteData.medicines.map((m) => `
                  <div style="padding:6px 8px; border-radius:var(--radius-sm); background-color:var(--color-surface-alt); font-size:0.8125rem; display:flex; justify-content:space-between; cursor:pointer;" data-action="open-pdp" data-product-id="${m.id}">
                    <span style="font-weight:600; color:var(--color-primary-900);">${m.name}</span>
                    <span style="font-weight:700; color:var(--color-primary-600);">&#8377;${m.price}</span>
                  </div>
                `).join("")}
              </div>
            </div>

            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--color-text-muted); margin-bottom:6px;">
                CERTIFIED HOMEOPATH DOCTORS:
              </div>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${autocompleteData.doctors.map((d) => `
                  <div style="padding:6px 8px; border-radius:var(--radius-sm); background-color:var(--color-trust-blue-light); font-size:0.8125rem; display:flex; justify-content:space-between; cursor:pointer;" id="btn-search-doctor-consult">
                    <div>
                      <div style="font-weight:700; color:var(--color-trust-blue);">${d.name}</div>
                      <div style="font-size:0.6875rem; color:var(--color-text-secondary);">${d.specialty}</div>
                    </div>
                    <span style="font-weight:700; color:var(--color-trust-blue);">&#8377;${d.fee}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}
      </div>
    </div>
  </div>
  `;
  }

  // src/components/DoctorConsultModal.ts
  function renderDoctorConsultModal(selectedDoctorId, activeSession) {
    const doctors = MOCK_DOCTORS;
    if (activeSession) {
      return renderActiveConsultationRoom(activeSession);
    }
    return `
  <div class="modal-overlay active" id="doctor-modal-overlay">
    <div class="modal-container" style="max-width:720px; z-index: 100000;">
      <button class="btn-modal-close" id="btn-close-doctor-modal" aria-label="Close">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-success-emerald);"></div>
          <span style="font-size:0.75rem; font-weight:700; color:var(--color-success-emerald); text-transform:uppercase; letter-spacing:0.05em;">
            Live Homeopath Tele-Clinic &bull; Instant Video Consult
          </span>
        </div>

        <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px; font-weight:800;">
          Consult Certified Homeopathic Doctors
        </h2>
        <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
          Instant HD video consultation flows directly into verified digital remedy prescriptions in your 1goli cart.
        </p>

        <!-- Doctors List -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${doctors.map((doc) => `
            <div class="doctor-card" style="background:#FFFFFF; border:1px solid #E2E8E5; border-radius:12px; padding:16px; display:flex; gap:16px; box-shadow:0 2px 8px rgba(12,45,39,0.04);">
              <img src="${doc.avatar}" alt="${doc.name}" class="doctor-avatar" style="width:68px; height:68px; border-radius:50%; object-fit:cover; border:2px solid #1A6B54; flex-shrink:0;" />
              <div class="doctor-info" style="flex:1;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                  <div>
                    <h3 class="doctor-name" style="font-size:15px; font-weight:800; color:#0C2D27; margin:0;">${doc.name}</h3>
                    <div class="doctor-degree" style="font-size:12px; color:#64748B; margin-top:2px;">${doc.degrees} &bull; ${doc.experienceYears} Years Exp</div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-size:1.125rem; font-weight:800; color:#0C2D27;">&#8377;${doc.fee}</div>
                    <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">${doc.rating} &#9733; (${doc.totalConsultations.toLocaleString()}+ consultations)</div>
                  </div>
                </div>

                <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:6px;">
                  <strong>Specialization:</strong> ${doc.specialty}
                </div>
                <div style="font-size:0.6875rem; color:var(--color-text-muted); margin-top:2px;">
                  Languages: ${doc.languages.join(", ")} &bull; Available: <span style="color:var(--color-success-emerald); font-weight:700;">Instant Video Slot Available Now</span>
                </div>

                <div class="doctor-slots-grid" style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
                  <button class="slot-btn active" data-action="book-slot" data-doc-id="${doc.id}" data-doc-name="${doc.name}" data-specialty="${doc.specialty}" data-fee="${doc.fee}" data-time="Now (Instant Video Call)" style="background:#1A6B54; color:#FFFFFF; border:none; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                    <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#4ADE80; animation:pulse 1.5s infinite;"></span>
                    Instant Video Call (Join Now)
                  </button>
                  <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-doc-name="${doc.name}" data-specialty="${doc.specialty}" data-fee="${doc.fee}" data-time="Today 4:30 PM" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;">
                    Today 4:30 PM
                  </button>
                  <button class="slot-btn" data-action="book-slot" data-doc-id="${doc.id}" data-doc-name="${doc.name}" data-specialty="${doc.specialty}" data-fee="${doc.fee}" data-time="Tomorrow 10:00 AM" style="background:#F1F5F9; color:#334155; border:1px solid #CBD5E1; padding:8px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer;">
                    Tomorrow 10 AM
                  </button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>

        <div style="background-color:var(--color-primary-50); border-radius:var(--radius-md); padding:12px 16px; margin-top:16px; font-size:0.75rem; color:var(--color-primary-900); display:flex; align-items:center; gap:8px;">
          <span style="font-size:16px;">\u{1F6E1}\uFE0F</span>
          <div>
            <strong>Strict Pharmacopoeia Safety Protocol:</strong> Post-consultation remedies are automatically validated against certified homeopathic pharmacopoeia standards and checked for active seller inventory before entering your cart.
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
  }
  function renderActiveConsultationRoom(session) {
    const rx = session.prescription;
    const minutes = Math.floor(session.duration_seconds / 60);
    const seconds = session.duration_seconds % 60;
    const timerStr = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    return `
  <div class="modal-overlay active" id="doctor-modal-overlay">
    <div class="modal-container" style="max-width:960px; background:#0F172A; color:#F8FAFC; border-radius:16px; border:1px solid #334155; overflow:hidden; z-index: 100000;">
      
      <!-- Video Room Header -->
      <div style="background:#1E293B; padding:16px 24px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155;">
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:38px; height:38px; border-radius:50%; background:#1A6B54; display:flex; align-items:center; justify-content:center; font-size:18px;">\u{1FA7A}</div>
          <div>
            <div style="font-size:16px; font-weight:800; color:#FFFFFF; display:flex; align-items:center; gap:8px;">
              ${session.doctor_name}
              <span style="background:#059669; color:#FFFFFF; font-size:10px; font-weight:700; padding:2px 6px; border-radius:10px;">LIVE VIDEO</span>
            </div>
            <div style="font-size:12px; color:#94A3B8;">${session.specialty} &bull; Room: <span style="font-family:monospace; color:#38BDF8;">${session.room_id}</span></div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:14px;">
          <div style="background:rgba(239,68,68,0.2); border:1px solid rgba(239,68,68,0.4); color:#F87171; font-weight:800; font-size:13px; padding:4px 12px; border-radius:20px; display:flex; align-items:center; gap:6px;">
            <span style="width:8px; height:8px; border-radius:50%; background:#EF4444; animation:pulse 1s infinite;"></span>
            ${timerStr}
          </div>
          <button class="modal-close-btn" id="btn-end-teleconsult" style="background:#EF4444; color:#FFFFFF;" title="End Consultation">\u2715</button>
        </div>
      </div>

      <!-- Main Video Grid & Digital Prescription Pad -->
      <div style="display:grid; grid-template-columns: 1.3fr 1fr; gap:0; min-height:480px;">
        
        <!-- Left: Video Feed Visualizer -->
        <div style="background:#020617; padding:20px; display:flex; flex-direction:column; justify-content:space-between; position:relative; border-right:1px solid #334155;">
          
          <!-- Doctor Video Stream Frame -->
          <div style="position:relative; width:100%; height:320px; background:#0B132B; border-radius:12px; overflow:hidden; border:1px solid #1E293B; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            
            <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300" alt="Doctor" style="width:120px; height:120px; border-radius:50%; object-fit:cover; border:3px solid #10B981; box-shadow:0 0 20px rgba(16,185,129,0.3);" />
            
            <div style="margin-top:14px; font-weight:800; font-size:15px; color:#FFFFFF;">${session.doctor_name}</div>
            <div style="font-size:12px; color:#38BDF8; margin-top:2px;">Speaking &bull; Listening to Patient History</div>
            
            <!-- Live Audio Frequency Waveform Simulation -->
            <div style="display:flex; align-items:center; gap:3px; margin-top:12px; height:20px;">
              <span style="width:3px; height:14px; background:#10B981; border-radius:2px; animation:wave 0.8s infinite ease-in-out;"></span>
              <span style="width:3px; height:22px; background:#10B981; border-radius:2px; animation:wave 0.6s infinite ease-in-out 0.2s;"></span>
              <span style="width:3px; height:10px; background:#10B981; border-radius:2px; animation:wave 0.9s infinite ease-in-out 0.1s;"></span>
              <span style="width:3px; height:18px; background:#10B981; border-radius:2px; animation:wave 0.7s infinite ease-in-out 0.3s;"></span>
              <span style="width:3px; height:24px; background:#10B981; border-radius:2px; animation:wave 0.5s infinite ease-in-out 0.15s;"></span>
            </div>

            <!-- Patient Picture-in-Picture Self Preview -->
            <div style="position:absolute; bottom:12px; right:12px; width:90px; height:70px; background:#1E293B; border-radius:8px; border:2px solid #38BDF8; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; font-size:10px; color:#94A3B8;">
              <span style="font-size:18px;">\u{1F464}</span>
              <span style="font-weight:700; color:#FFFFFF;">You</span>
            </div>
          </div>

          <!-- Video Call Controls Toolbar -->
          <div style="display:flex; justify-content:center; gap:14px; margin-top:16px;">
            <button style="width:42px; height:42px; border-radius:50%; background:#334155; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Mute Microphone">\u{1F3A4}</button>
            <button style="width:42px; height:42px; border-radius:50%; background:#334155; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Turn Camera Off">\u{1F4F9}</button>
            <button style="width:42px; height:42px; border-radius:50%; background:#334155; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer;" title="Share Screen">\u{1F5A5}\uFE0F</button>
            <button id="btn-end-call-red" style="width:42px; height:42px; border-radius:50%; background:#EF4444; border:none; color:#FFFFFF; display:flex; align-items:center; justify-content:center; cursor:pointer; font-weight:bold;" title="Disconnect Call">\u{1F4DE}</button>
          </div>

        </div>

        <!-- Right: Real-Time Digital Prescription Pad (1goli Certified) -->
        <div style="background:#0F172A; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
          
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:12px;">
              <div>
                <div style="font-size:11px; color:#38BDF8; font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">Certified Tele-Health Rx Pad</div>
                <div style="font-size:15px; font-weight:800; color:#FFFFFF; margin-top:2px;">Digital Homeopathic Prescription</div>
              </div>
              <span style="background:rgba(16,185,129,0.2); color:#34D399; font-size:10px; font-weight:800; padding:2px 8px; border-radius:20px; border:1px solid #059669;">
                DL-20B COMPLIANT
              </span>
            </div>

            <!-- Diagnosis Note -->
            <div style="margin-top:14px; background:#1E293B; border-radius:8px; padding:12px; border-left:3px solid #10B981;">
              <div style="font-size:11px; color:#94A3B8; font-weight:700;">DOCTOR'S CLINICAL DIAGNOSIS:</div>
              <div style="font-size:13px; color:#F1F5F9; font-weight:600; margin-top:2px;">
                ${rx?.diagnosis || "Acute Joint Strain & Musculoskeletal Inflammation with Bruising Tenderness"}
              </div>
            </div>

            <!-- Itemized Prescribed Remedies -->
            <div style="margin-top:16px;">
              <div style="font-size:11px; font-weight:700; color:#94A3B8; text-transform:uppercase; margin-bottom:8px;">
                Prescribed Remedies (${rx?.items ? rx.items.length : 2} Items):
              </div>
              
              <div style="display:flex; flex-direction:column; gap:8px;">
                ${(rx?.items || [
      { product_id: "prod-arnica", name: "Arnica Montana 200CH", brand: "Dr. Willmar Schwabe", potency: "200CH", dosage: "4 pills morning and night before meals", price: 108, mrp: 140 },
      { product_id: "prod-rhus-tox", name: "Rhus Toxicodendron 30CH", brand: "SBL Certified", potency: "30CH", dosage: "4 pills 3 times daily after food", price: 115, mrp: 150 }
    ]).map((it) => `
                  <div style="background:#1E293B; border:1px solid #334155; border-radius:8px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                      <div style="font-weight:800; font-size:13px; color:#FFFFFF;">${it.name}</div>
                      <div style="font-size:11px; color:#38BDF8; margin-top:2px;">${it.brand} &bull; Potency: <strong>${it.potency}</strong></div>
                      <div style="font-size:11px; color:#94A3B8; margin-top:2px; font-style:italic;">Dosage: ${it.dosage}</div>
                    </div>
                    <div style="text-align:right;">
                      <div style="font-weight:800; font-size:14px; color:#34D399;">\u20B9${it.price}</div>
                      <div style="font-size:10px; color:#64748B; text-decoration:line-through;">\u20B9${it.mrp}</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <!-- Bottom Conversion Action -->
          <div style="margin-top:20px; border-top:1px solid #334155; padding-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <span style="font-size:12px; color:#94A3B8;">Total Prescription Value:</span>
              <span style="font-size:18px; font-weight:800; color:#34D399;">\u20B9${rx?.total_inr || 223}</span>
            </div>

            <button 
              id="btn-teleconsult-add-rx-cart" 
              data-rx-id="${rx?.prescription_id || "rx-live-teleconsult"}" 
              style="width:100%; padding:14px; font-weight:800; font-size:14px; background:#10B981; color:#022C22; border:none; border-radius:8px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; box-shadow:0 4px 14px rgba(16,185,129,0.4); transition:all 0.2s ease;"
            >
              \u{1F6D2} Add Doctor's Digital Rx Directly to Cart (\u20B9${rx?.total_inr || 223})
            </button>
            
            <div style="text-align:center; font-size:10px; color:#64748B; margin-top:8px;">
              ${rx?.doctor_registration || "Digitally signed by Dr. A. K. Sharma (Reg #BHMS-8812) & Verified by Pharmacist DL-20B"}
            </div>
          </div>

        </div>

      </div>

    </div>
  </div>
  `;
  }

  // src/components/WhatsAppSimulator.ts
  function renderWhatsAppSimulator(chatMessages) {
    return `
  <div class="modal-overlay active" id="wa-modal-overlay">
    <div class="modal-container" style="max-width:540px; background-color:#F0F2F5;">
      <button class="btn-modal-close" id="btn-close-wa-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <!-- WhatsApp Header -->
      <div style="background-color:#075E54; color:#FFFFFF; padding:16px 20px; border-top-left-radius:var(--radius-xl); border-top-right-radius:var(--radius-xl); display:flex; align-items:center; gap:12px;">
        <div style="width:40px; height:40px; border-radius:50%; background-color:#128C7E; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.125rem;">
          1g
        </div>
        <div>
          <div style="font-weight:700; font-size:0.9375rem; display:flex; align-items:center; gap:4px;">
            1goli Official WhatsApp Pharmacy
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366"><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <div style="font-size:0.6875rem; color:#A7F3D0;">Verified Business &bull; Instant Voice & Text Ordering</div>
        </div>
      </div>

      <div style="padding:16px;">
        <!-- Chat Window -->
        <div class="wa-chat-window" id="wa-chat-scroll">
          ${chatMessages.map((msg) => `
            <div class="wa-msg ${msg.from === "user" ? "wa-msg-out" : "wa-msg-in"}">
              <div>${msg.text}</div>
              <div class="wa-msg-time">${msg.time} ${msg.from === "user" ? "&#10003;&#10003;" : ""}</div>
            </div>
          `).join("")}
        </div>

        <!-- Quick Interactive WhatsApp Triggers -->
        <div style="margin-top:12px; display:flex; gap:6px; flex-wrap:wrap;">
          <button class="symptom-chip" id="btn-wa-quick-reorder" style="background-color:#E2F7CB; color:#075E54; font-weight:700;">
            1. "Repeat last month Arnica 30"
          </button>
          <button class="symptom-chip" id="btn-wa-quick-symptom" style="background-color:#FFFFFF; color:#075E54;">
            2. "\u092A\u0947\u091F \u0926\u0930\u094D\u0926 \u0914\u0930 \u0917\u0948\u0938 \u0915\u0940 \u0926\u0935\u093E \u092D\u0947\u091C\u094B"
          </button>
          <button class="symptom-chip" id="btn-wa-quick-track" style="background-color:#FFFFFF; color:#075E54;">
            3. "Track my order #1GOLI-98421"
          </button>
        </div>

        <div style="margin-top:14px; display:flex; gap:8px;">
          <input 
            type="text" 
            id="wa-custom-input" 
            placeholder="Type message in Hindi / English / Hinglish..." 
            style="flex:1; padding:10px 14px; border-radius:20px; border:1px solid #CBD5E1; font-size:0.875rem; background:#FFFFFF; outline:none;"
          />
          <button class="btn-search-voice" id="btn-wa-send" style="background-color:#075E54; color:#FFFFFF; width:42px; height:42px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
  `;
  }

  // src/components/HealthProfileModal.ts
  function renderHealthProfileModal(profile) {
    return `
  <div class="modal-overlay active" id="profile-modal-overlay">
    <div class="modal-container" style="max-width:580px;">
      <button class="btn-modal-close" id="btn-close-profile-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
          <div style="width:10px; height:10px; border-radius:50%; background-color:var(--color-primary-600);"></div>
          <span style="font-size:0.75rem; font-weight:700; color:var(--color-primary-600); text-transform:uppercase;">
            Opt-in Encrypted Profile
          </span>
        </div>

        <h2 style="font-size:1.375rem; color:var(--color-primary-900); margin-bottom:6px;">
          Personal & Family Health Profile
        </h2>
        <p style="font-size:0.8125rem; color:var(--color-text-secondary); margin-bottom:20px;">
          Powers explainable refill reminders and relevant remedy suggestions without medical black-boxes.
        </p>

        <!-- Profile Details -->
        <div style="background-color:var(--color-surface-alt); border-radius:var(--radius-md); padding:14px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="font-weight:700; color:var(--color-primary-900); font-size:0.9375rem;">
              ${profile.name} (${profile.age} Yrs &bull; ${profile.gender})
            </div>
            <span style="font-size:0.75rem; font-weight:700; color:var(--color-success-emerald);">Encrypted</span>
          </div>

          <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:8px;">
            <strong>Tracked Chronic Care:</strong>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
            ${profile.chronicConditions.map((c) => `
              <span class="symptom-chip" style="background-color:#FFFFFF; border:1px solid var(--color-border-medium);">
                ${c}
              </span>
            `).join("")}
          </div>

          <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:8px;">
            <strong>Active 30-Day Courses:</strong>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${profile.activeRemedies.map((r) => `
              <span class="symptom-chip" style="background-color:var(--color-primary-50); color:var(--color-primary-800); border:1px solid var(--color-primary-200);">
                ${r}
              </span>
            `).join("")}
          </div>
        </div>

        <!-- Explainable AI Privacy Settings -->
        <div style="border:1px solid var(--color-border-light); border-radius:var(--radius-md); padding:14px;">
          <div style="font-size:0.875rem; font-weight:700; color:var(--color-primary-900); margin-bottom:4px;">
            Explainable AI Transparency
          </div>
          <p style="font-size:0.75rem; color:var(--color-text-secondary); margin-bottom:10px;">
            Every remedy recommendation must display a visible plain-language rationale.
          </p>

          <label style="display:flex; align-items:center; gap:8px; font-size:0.8125rem; color:var(--color-primary-900); font-weight:600; cursor:pointer;">
            <input type="checkbox" ${profile.allowExplainableAI ? "checked" : ""} id="toggle-explainable-ai" />
            <span>Enable transparent recommendation reasons on PDP and Search</span>
          </label>
        </div>

        <button class="btn-search-submit" id="btn-save-profile" style="width:100%; margin-top:20px; padding:12px; font-size:0.9375rem;">
          Update Health Profile
        </button>
      </div>
    </div>
  </div>
  `;
  }

  // src/components/OrderTrackingModal.ts
  function renderOrderTrackingModal(order) {
    return `
  <div class="modal-overlay active" id="orders-modal-overlay">
    <div class="modal-container" style="max-width:620px;">
      <button class="btn-modal-close" id="btn-close-orders-modal">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div style="padding:var(--space-xl);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div>
            <span style="font-size:0.6875rem; font-weight:800; background-color:var(--color-success-light); color:var(--color-success-emerald); padding:2px 8px; border-radius:var(--radius-pill); text-transform:uppercase;">
              ${order.status.replace(/_/g, " ")}
            </span>
            <h2 style="font-size:1.25rem; color:var(--color-primary-900); margin-top:4px;">
              Order #${order.orderId}
            </h2>
            <div style="font-size:0.75rem; color:var(--color-text-muted);">
              Placed on ${order.createdAt} &bull; Idempotent Key: <code style="font-family:var(--font-family-mono); font-size:0.6875rem;">${order.idempotencyKey.slice(0, 16)}...</code>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.25rem; font-weight:800; color:var(--color-primary-900);">&#8377;${order.finalTotal}</div>
            <div style="font-size:0.6875rem; color:var(--color-success-emerald); font-weight:700;">Paid via ${order.paymentMode}</div>
          </div>
        </div>

        <!-- Real Carrier SLA Box -->
        <div style="background-color:var(--color-primary-50); border:1px solid var(--color-primary-100); border-radius:var(--radius-md); padding:12px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.8125rem; color:var(--color-primary-900);">
            <span>Carrier SLA: ${order.carrierPartner}</span>
            <span style="color:var(--color-success-emerald);">${order.deliveryEstimate}</span>
          </div>
          <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:2px;">
            Delivering to: ${order.deliveryAddress.addressLine}, ${order.deliveryAddress.city} - ${order.deliveryAddress.pincode}
          </div>
        </div>

        <!-- Milestone Timeline Tracker -->
        <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:24px; position:relative; padding-left:24px; border-left:2px solid var(--color-primary-600);">
          ${order.milestones.map((m) => `
            <div style="position:relative;">
              <div style="position:absolute; left:-31px; top:0; width:12px; height:12px; border-radius:50%; background-color:${m.completed ? "var(--color-primary-600)" : "var(--color-border-medium)"}; border:2px solid #FFFFFF;"></div>
              <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.875rem; color:var(--color-primary-900);">
                <span>${m.title}</span>
                <span style="font-size:0.75rem; color:var(--color-text-muted);">${m.timestamp}</span>
              </div>
              <div style="font-size:0.75rem; color:var(--color-text-secondary); margin-top:2px;">
                ${m.description}
              </div>
            </div>
          `).join("")}
        </div>

        <!-- 1-Tap Voice & Order Reorder Button -->
        <div style="display:flex; gap:10px;">
          <button class="btn-card-add" id="btn-reorder-past-order" style="flex:1; justify-content:center; padding:12px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
              <path d="M21 3v5h-5"/>
            </svg>
            1-Tap Repeat This Order
          </button>
          <button class="btn-card-pdp" id="btn-order-support" style="flex:1; padding:12px;">
            Pharmacist Chat Support
          </button>
        </div>
      </div>
    </div>
  </div>
  `;
  }

  // src/components/AgenticAPIDrawer.ts
  function renderAgenticAPIDrawer() {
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

  // src/components/SellerCentralModal.ts
  function renderSellerCentralModal(isOpen, state, onClose, onSelectSeller, onSelectTab, onInspectReturn, onSubmitBulk) {
    if (!isOpen) return "";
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
      inventorySearchQuery = "",
      inventoryFilter = "ALL",
      ordersFilter = "ALL",
      expandedOrderId = null,
      dirtyInventory = {}
    } = state;
    return `
    <div class="modal-backdrop" id="seller-central-backdrop">
      <div class="modal-container" style="background: #FFFFFF; width: 100%; max-width: 1200px; max-height: 92vh; border-radius: 16px; box-shadow: 0 25px 60px rgba(0,0,0,0.35); display: flex; flex-direction: column; overflow: hidden; border: 1px solid #CBD5E1; animation: modalSlideUp 0.25s ease-out; z-index: 100000;">
        
        <!-- Header Strip -->
        <div style="background: #0C2D27; padding: 16px 24px; color: #FFFFFF; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1A6B54;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="background: #1A6B54; width: 42px; height: 42px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 4px 10px rgba(0,0,0,0.2);">\u{1F4E6}</div>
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
                <option value="seller-bareilly-dn" ${activeSellerId === "seller-bareilly-dn" ? "selected" : ""}>DN Homoeo Global Hub (Bareilly - UP)</option>
                <option value="seller-apex" ${activeSellerId === "seller-apex" ? "selected" : ""}>Apex Homoeo Central (Platform Depot)</option>
                <option value="seller-shanti-express" ${activeSellerId === "seller-shanti-express" ? "selected" : ""}>Shanti Medicos Express (Delhi)</option>
                <option value="seller-reckeweg-direct" ${activeSellerId === "seller-reckeweg-direct" ? "selected" : ""}>Dr. Reckeweg Official Brand Depot</option>
                <option value="seller-sbl-depot" ${activeSellerId === "seller-sbl-depot" ? "selected" : ""}>SBL Certified Distribution Hub</option>
              </select>
            </div>
            <button id="sc-close-btn" class="modal-close-btn" aria-label="Close">\u2715</button>
          </div>
        </div>

        <!-- Navigation Tabs Bar -->
        <div style="background: #F8FAFC; padding: 0 20px; border-bottom: 1px solid #E2E8F0; display: flex; gap: 4px; overflow-x: auto;">
          <button class="sc-tab-btn ${activeTab === "dashboard" ? "active" : ""}" data-tab="dashboard" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "dashboard" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "dashboard" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "dashboard" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "dashboard" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "dashboard" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F4CA} Dashboard
          </button>
          <button class="sc-tab-btn ${activeTab === "orders" ? "active" : ""}" data-tab="orders" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "orders" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "orders" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "orders" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "orders" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "orders" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F4E6} Received Orders
            <span style="background:#2563EB; color:#FFF; font-size:10px; padding:1px 6px; border-radius:10px; font-weight:800;">${ordersData.length}</span>
          </button>
          <button class="sc-tab-btn ${activeTab === "inventory" ? "active" : ""}" data-tab="inventory" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "inventory" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "inventory" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "inventory" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "inventory" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "inventory" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F4D1} Inventory (GUI)
            <span style="background:#0F8A5F; color:#FFF; font-size:10px; padding:1px 6px; border-radius:10px; font-weight:800;">${inventoryData.length}</span>
          </button>
          <button class="sc-tab-btn ${activeTab === "health" ? "active" : ""}" data-tab="health" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "health" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "health" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "health" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "health" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "health" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F6E1}\uFE0F Account Health
            ${healthData && healthData.needs_admin_review ? '<span style="background:#DC2626; color:#FFF; font-size:9px; padding:1px 4px; border-radius:10px;">REVIEW</span>' : ""}
          </button>
          <button class="sc-tab-btn ${activeTab === "returns" ? "active" : ""}" data-tab="returns" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "returns" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "returns" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "returns" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "returns" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "returns" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F504} Returns
            <span style="background:#E2E8F0; color:#475569; font-size:10px; padding:1px 6px; border-radius:10px; font-weight:700;">${returnsData.length}</span>
          </button>
          <button class="sc-tab-btn ${activeTab === "settlements" ? "active" : ""}" data-tab="settlements" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "settlements" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "settlements" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "settlements" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "settlements" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "settlements" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F4B0} Disbursements & Ledger
          </button>
          <button class="sc-tab-btn ${activeTab === "coupons" ? "active" : ""}" data-tab="coupons" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "coupons" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "coupons" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "coupons" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "coupons" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "coupons" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F3F7}\uFE0F Coupons
          </button>
          <button class="sc-tab-btn ${activeTab === "support" ? "active" : ""}" data-tab="support" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "support" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "support" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "support" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "support" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "support" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F3AB} Support Desk
          </button>
          <button class="sc-tab-btn ${activeTab === "university" ? "active" : ""}" data-tab="university" style="padding: 12px 14px; font-size: 12px; font-weight: 700; border: none; background: ${activeTab === "university" ? "#FFFFFF" : "transparent"}; color: ${activeTab === "university" ? "#0C2D27" : "#64748B"}; border-top: ${activeTab === "university" ? "3px solid #1A6B54" : "3px solid transparent"}; border-left: 1px solid ${activeTab === "university" ? "#E2E8F0" : "transparent"}; border-right: 1px solid ${activeTab === "university" ? "#E2E8F0" : "transparent"}; cursor: pointer; border-radius: 6px 6px 0 0; display: flex; align-items: center; gap: 6px; white-space: nowrap;">
            \u{1F393} University
          </button>
        </div>

        <!-- Tab Body Content -->
        <div style="padding: 24px; overflow-y: auto; flex: 1; background: #FAFBFB;">
          ${isLoading ? `
            <div style="text-align: center; padding: 60px 0; color: #5A756D;">
              <div style="font-size: 32px; animation: spin 1s linear infinite; display: inline-block;">\u23F3</div>
              <div style="margin-top: 14px; font-weight: 600; font-size: 15px;">Loading Seller Central telemetry...</div>
            </div>
          ` : ""}

          ${!isLoading && activeTab === "dashboard" ? renderDashboardTab(dashboardData) : ""}
          ${!isLoading && activeTab === "orders" ? renderOrdersTab(ordersData, ordersFilter, expandedOrderId) : ""}
          ${!isLoading && activeTab === "inventory" ? renderInventoryTab(inventoryData, dirtyInventory, inventorySearchQuery, inventoryFilter, bulkReport) : ""}
          ${!isLoading && activeTab === "health" ? renderHealthTab(healthData) : ""}
          ${!isLoading && activeTab === "returns" ? renderReturnsTab(returnsData) : ""}
          ${!isLoading && activeTab === "settlements" ? renderSettlementsTab(settlementsData) : ""}
          ${!isLoading && activeTab === "coupons" ? renderCouponsTab(couponsData, activeSellerId) : ""}
          ${!isLoading && activeTab === "support" ? renderSupportTab(supportData, activeSellerId) : ""}
          ${!isLoading && activeTab === "university" ? renderUniversityTab(universityData) : ""}
          ${!isLoading && activeTab === "bulk" ? renderInventoryTab(inventoryData, dirtyInventory, inventorySearchQuery, inventoryFilter, bulkReport) : ""}
        </div>

      </div>
    </div>
  `;
  }
  function renderDashboardTab(d) {
    if (!d) return `<div style="text-align:center; padding:40px; color:#5A756D;">No telemetry available for this seller.</div>`;
    return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Metric Highlights Cards (5 KPIs including Buy Box Win Rate) -->
      <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px;">
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #1A6B54;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Gross Revenue (30D)</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">\u20B9${(d.gross_revenue || 0).toLocaleString("en-IN")}</div>
          <div style="font-size: 11px; color: #0F8A5F; font-weight: 600; margin-top: 4px;">\u2191 +14.2% velocity</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #2563EB;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Total Orders</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.total_orders || 0}</div>
          <div style="font-size: 11px; color: #64748B; font-weight: 500; margin-top: 4px;">Units Sold: ${d.units_sold || 0}</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #D97706;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Pending Dispatch</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.pending_dispatch || 0} orders</div>
          <div style="font-size: 11px; color: #D97706; font-weight: 600; margin-top: 4px;">\u26A1 Cold-chain priority</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #059669;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Active Listings</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.active_listings || 0} SKUs</div>
          <div style="font-size: 11px; color: #64748B; font-weight: 500; margin-top: 4px;">Out of Stock: ${d.out_of_stock_listings || 0}</div>
        </div>

        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; border-left: 4px solid #7C3AED;">
          <div style="font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase;">Buy Box Win Rate</div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 6px;">${d.buy_box_win_rate || 0}%</div>
          <div style="font-size: 11px; color: #7C3AED; font-weight: 600; margin-top: 4px;">\u{1F451} ${d.buy_box_won_skus || 0}/${d.buy_box_total_skus || d.active_listings || 0} Featured Offers</div>
        </div>
      </div>

      <!-- Sales Velocity Trend & Top SKUs Grid -->
      <div style="display: grid; grid-template-columns: 3fr 2fr; gap: 20px;">
        
        <!-- Daily Trend Bar Representation -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
          <div style="font-size: 15px; font-weight: 700; color: #0C2D27; margin-bottom: 16px;">Daily Sales Velocity (Last 7 Days)</div>
          <div style="display: flex; align-items: flex-end; justify-content: space-between; height: 160px; padding: 0 10px; border-bottom: 1px solid #E2E8E5;">
            ${(d.sales_trend_daily || []).map((t) => `
              <div style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 12%;">
                <div style="font-size: 10px; color: #0C2D27; font-weight: 700;">\u20B9${t.sales_inr}</div>
                <div style="background: #1A6B54; width: 100%; height: ${Math.max(20, Math.min(120, t.sales_inr / 5e3 * 100))}px; border-radius: 4px 4px 0 0;"></div>
                <div style="font-size: 10px; color: #64748B; font-weight: 600;">${t.day}</div>
              </div>
            `).join("")}
          </div>
          <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 12px; color: #64748B;">
            <span>Avg Order Value: <strong>\u20B9${d.average_order_value || 0}</strong></span>
            <span>Total Impressions: <strong>${(d.traffic_views_total || 0).toLocaleString()}</strong></span>
          </div>
        </div>

        <!-- Top Velocity SKUs -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
          <div style="font-size: 15px; font-weight: 700; color: #0C2D27; margin-bottom: 14px;">Top Selling SKUs</div>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${(d.top_selling_skus || []).map((s) => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; background: #F8FAFC; border-radius: 6px; font-size: 12px;">
                <div>
                  <div style="font-weight: 700; color: #0C2D27;">${s.product_name}</div>
                  <div style="color: #64748B; font-size: 11px;">Remaining Stock: ${s.stock_remaining} units | Price: \u20B9${s.price}</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-weight: 800; color: #1A6B54;">\u20B9${s.revenue_generated}</div>
                  <div style="font-size: 10px; color: #64748B;">${s.units_sold_30d} sold</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

      </div>

    </div>
  `;
  }
  function renderInventoryTab(inventory = [], dirtyMap = {}, searchQuery = "", filter = "ALL", report = null) {
    const q = searchQuery.toLowerCase().trim();
    const filtered = inventory.filter((item) => {
      const matchesSearch = !q || item.product_name && item.product_name.toLowerCase().includes(q) || item.product_id && item.product_id.toLowerCase().includes(q) || item.brand && item.brand.toLowerCase().includes(q);
      if (!matchesSearch) return false;
      if (filter === "IN_STOCK") return item.stock > 0;
      if (filter === "LOW_STOCK") return item.stock > 0 && item.stock <= 15;
      if (filter === "OUT_OF_STOCK") return item.stock === 0;
      return true;
    });
    const dirtyCount = Object.keys(dirtyMap).length;
    const inStockCount = inventory.filter((i) => i.stock > 0).length;
    const outOfStockCount = inventory.filter((i) => i.stock === 0).length;
    const buyBoxWonCount = inventory.filter((i) => i.is_buy_box_winner).length;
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
          <div style="font-size:20px; font-weight:800; color:#D97706; margin-top:4px;">\u{1F451} ${buyBoxWonCount}</div>
        </div>
      </div>

      <!-- Unsaved Changes Banner -->
      ${dirtyCount > 0 ? `
        <div style="background: #FEF3C7; border: 1px solid #F59E0B; border-radius: 10px; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; animation: pulse 2s infinite;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 18px;">\u26A0\uFE0F</span>
            <div>
              <span style="font-weight: 800; color: #92400E; font-size: 13px;">You have ${dirtyCount} unsaved inventory modification${dirtyCount > 1 ? "s" : ""}!</span>
              <span style="color: #B45309; font-size: 12px; margin-left: 8px;">Changes are staged locally. Click 'Save All Changes' to commit atomically to the live marketplace.</span>
            </div>
          </div>
          <button id="sc-inv-save-all-btn" style="background: #D97706; color: #FFFFFF; border: none; padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 800; cursor: pointer; box-shadow: 0 2px 6px rgba(217,119,6,0.4);">
            \u{1F4BE} Save All ${dirtyCount} Modified SKUs
          </button>
        </div>
      ` : ""}

      <!-- Search, Filters and Toolbar -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 12px; flex: 1; min-width: 280px;">
          <div style="position: relative; width: 100%; max-width: 380px;">
            <input type="text" id="sc-inv-search-input" placeholder="Search by remedy name, brand or SKU..." value="${searchQuery}" style="width: 100%; padding: 8px 12px 8px 34px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 13px; outline: none;" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="2" style="position: absolute; left: 10px; top: 10px;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <div style="display: flex; gap: 6px;">
            <button class="sc-inv-filter-btn ${filter === "ALL" ? "active" : ""}" data-filter="ALL" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "ALL" ? "#1A6B54" : "#E2E8F0"}; background: ${filter === "ALL" ? "#1A6B54" : "#F8FAFC"}; color: ${filter === "ALL" ? "#FFF" : "#64748B"}; cursor: pointer;">All (${inventory.length})</button>
            <button class="sc-inv-filter-btn ${filter === "IN_STOCK" ? "active" : ""}" data-filter="IN_STOCK" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "IN_STOCK" ? "#0F8A5F" : "#E2E8F0"}; background: ${filter === "IN_STOCK" ? "#0F8A5F" : "#F8FAFC"}; color: ${filter === "IN_STOCK" ? "#FFF" : "#64748B"}; cursor: pointer;">In Stock (${inStockCount})</button>
            <button class="sc-inv-filter-btn ${filter === "LOW_STOCK" ? "active" : ""}" data-filter="LOW_STOCK" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "LOW_STOCK" ? "#D97706" : "#E2E8F0"}; background: ${filter === "LOW_STOCK" ? "#D97706" : "#F8FAFC"}; color: ${filter === "LOW_STOCK" ? "#FFF" : "#64748B"}; cursor: pointer;">Low Stock</button>
            <button class="sc-inv-filter-btn ${filter === "OUT_OF_STOCK" ? "active" : ""}" data-filter="OUT_OF_STOCK" style="padding: 6px 12px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "OUT_OF_STOCK" ? "#DC2626" : "#E2E8F0"}; background: ${filter === "OUT_OF_STOCK" ? "#DC2626" : "#F8FAFC"}; color: ${filter === "OUT_OF_STOCK" ? "#FFF" : "#64748B"}; cursor: pointer;">Out of Stock (${outOfStockCount})</button>
          </div>
        </div>

        <div style="display: flex; gap: 10px;">
          <button id="sc-toggle-bulk-json-btn" style="background: #F1F5F9; color: #334155; border: 1px solid #CBD5E1; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px;">
            \u{1F4C4} Batch JSON Import
          </button>
          <button id="sc-inv-save-all-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px;">
            \u{1F4BE} Save All Changes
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
              <th style="padding: 14px 16px;">Offer Price (\u20B9)</th>
              <th style="padding: 14px 16px;">MRP (\u20B9)</th>
              <th style="padding: 14px 16px;">Buy Box</th>
              <th style="padding: 14px 16px;">Status</th>
              <th style="padding: 14px 16px; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0 ? `
              <tr>
                <td colspan="8" style="text-align: center; padding: 50px 20px; color: #64748B;">
                  <div style="font-size: 24px; margin-bottom: 8px;">\u{1F50D}</div>
                  <div style="font-weight: 700; font-size: 14px;">No inventory items found matching "${searchQuery}"</div>
                  <div style="font-size: 12px; margin-top: 4px;">Try clearing filters or search term.</div>
                </td>
              </tr>
            ` : filtered.map((item) => {
      const dirtyItem = dirtyMap[item.product_id];
      const isDirty = Boolean(dirtyItem);
      const currentStock = isDirty ? dirtyItem.stock : item.stock;
      const currentPrice = isDirty ? dirtyItem.price : item.price;
      return `
                <tr style="border-bottom: 1px solid #F1F5F9; background: ${isDirty ? "#FFFBEB" : "#FFFFFF"}; transition: background 0.15s ease;">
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
                        style="width: 75px; padding: 6px 8px; border: 1px solid ${isDirty ? "#F59E0B" : "#CBD5E1"}; border-radius: 6px; font-weight: 700; font-size: 13px; color: #0C2D27; background: #FFFFFF;" 
                      />
                      <span style="font-size: 11px; color: #64748B;">units</span>
                    </div>
                  </td>
                  <td style="padding: 14px 16px;">
                    <div style="display: flex; align-items: center; gap: 4px;">
                      <span style="font-weight: 700; color: #64748B;">\u20B9</span>
                      <input 
                        type="number" 
                        min="1" 
                        step="0.5" 
                        class="sc-inv-price-input" 
                        data-sku="${item.product_id}" 
                        value="${currentPrice}" 
                        style="width: 85px; padding: 6px 8px; border: 1px solid ${isDirty ? "#F59E0B" : "#CBD5E1"}; border-radius: 6px; font-weight: 800; font-size: 13px; color: #0C2D27; background: #FFFFFF;" 
                      />
                    </div>
                  </td>
                  <td style="padding: 14px 16px;">
                    <div style="font-weight: 600; color: #64748B;">\u20B9${item.mrp}</div>
                    <div style="font-size: 10px; color: #0F8A5F; font-weight: 700;">${item.discount_percent}% OFF</div>
                  </td>
                  <td style="padding: 14px 16px;">
                    ${item.is_buy_box_winner ? `
                      <span style="background: #FEF3C7; color: #92400E; font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 12px; display: inline-flex; align-items: center; gap: 4px; border: 1px solid #FCD34D;">
                        \u{1F451} Buy Box Winner
                      </span>
                    ` : `
                      <span style="background: #F1F5F9; color: #64748B; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 12px;">
                        \u{1F948} Competing
                      </span>
                    `}
                  </td>
                  <td style="padding: 14px 16px;">
                    <span style="background: ${item.stock > 0 ? "#DCFCE7" : "#FEE2E2"}; color: ${item.stock > 0 ? "#166534" : "#991B1B"}; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 4px;">
                      ${item.stock > 0 ? "ACTIVE" : "OUT OF STOCK"}
                    </span>
                  </td>
                  <td style="padding: 14px 16px; text-align: right;">
                    <button 
                      class="sc-inv-save-row-btn" 
                      data-sku="${item.product_id}" 
                      style="background: ${isDirty ? "#D97706" : "#1A6B54"}; color: #FFFFFF; border: none; padding: 6px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.15s ease;"
                    >
                      ${isDirty ? "Save Staged *" : "Save"}
                    </button>
                  </td>
                </tr>
              `;
    }).join("")}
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
            \u26A1 Execute Atomic Batch Upload
          </button>
          <button id="sc-bulk-test-fail-btn" style="background: #FFF; color: #DC2626; border: 1px solid #DC2626; padding: 8px 14px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer;">
            Test Rollback Protection
          </button>
        </div>
      </div>

    </div>
  `;
  }
  function renderOrdersTab(orders = [], filter = "ALL", expandedOrderId = null) {
    const filtered = orders.filter((o) => {
      if (filter === "ALL") return true;
      return (o.status || "").toUpperCase() === filter.toUpperCase();
    });
    const confirmedCount = orders.filter((o) => o.status === "CONFIRMED").length;
    const processingCount = orders.filter((o) => o.status === "PROCESSING").length;
    const shippedCount = orders.filter((o) => o.status === "SHIPPED").length;
    const deliveredCount = orders.filter((o) => o.status === "DELIVERED").length;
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
          <button class="sc-orders-filter-btn ${filter === "ALL" ? "active" : ""}" data-filter="ALL" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "ALL" ? "#2563EB" : "#E2E8F0"}; background: ${filter === "ALL" ? "#2563EB" : "#F8FAFC"}; color: ${filter === "ALL" ? "#FFF" : "#64748B"}; cursor: pointer;">All Orders (${orders.length})</button>
          <button class="sc-orders-filter-btn ${filter === "CONFIRMED" ? "active" : ""}" data-filter="CONFIRMED" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "CONFIRMED" ? "#D97706" : "#E2E8F0"}; background: ${filter === "CONFIRMED" ? "#D97706" : "#F8FAFC"}; color: ${filter === "CONFIRMED" ? "#FFF" : "#64748B"}; cursor: pointer;">Confirmed (${confirmedCount})</button>
          <button class="sc-orders-filter-btn ${filter === "PROCESSING" ? "active" : ""}" data-filter="PROCESSING" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "PROCESSING" ? "#7C3AED" : "#E2E8F0"}; background: ${filter === "PROCESSING" ? "#7C3AED" : "#F8FAFC"}; color: ${filter === "PROCESSING" ? "#FFF" : "#64748B"}; cursor: pointer;">Processing (${processingCount})</button>
          <button class="sc-orders-filter-btn ${filter === "SHIPPED" ? "active" : ""}" data-filter="SHIPPED" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "SHIPPED" ? "#10B981" : "#E2E8F0"}; background: ${filter === "SHIPPED" ? "#10B981" : "#F8FAFC"}; color: ${filter === "SHIPPED" ? "#FFF" : "#64748B"}; cursor: pointer;">Shipped (${shippedCount})</button>
          <button class="sc-orders-filter-btn ${filter === "DELIVERED" ? "active" : ""}" data-filter="DELIVERED" style="padding: 6px 14px; font-size: 12px; font-weight: 700; border-radius: 20px; border: 1px solid ${filter === "DELIVERED" ? "#059669" : "#E2E8F0"}; background: ${filter === "DELIVERED" ? "#059669" : "#F8FAFC"}; color: ${filter === "DELIVERED" ? "#FFF" : "#64748B"}; cursor: pointer;">Delivered (${deliveredCount})</button>
        </div>
        <div style="font-size: 12px; color: #64748B;">Showing <strong>${filtered.length}</strong> orders</div>
      </div>

      <!-- Orders List / Table -->
      <div style="display: flex; flex-direction: column; gap: 14px;">
        ${filtered.length === 0 ? `
          <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; text-align: center; padding: 60px 20px; color: #64748B;">
            <div style="font-size: 28px; margin-bottom: 8px;">\u{1F4E6}</div>
            <div style="font-weight: 800; font-size: 15px; color: #0C2D27;">No orders found in category "${filter}"</div>
            <div style="font-size: 12px; margin-top: 4px;">New incoming orders placed by customers will appear here automatically.</div>
          </div>
        ` : filtered.map((order) => {
      const isExpanded = expandedOrderId === order.order_id;
      const statusBg = order.status === "DELIVERED" ? "#DCFCE7" : order.status === "SHIPPED" ? "#E0F2FE" : order.status === "PROCESSING" ? "#FEF3C7" : "#EFF6FF";
      const statusColor = order.status === "DELIVERED" ? "#166534" : order.status === "SHIPPED" ? "#0369A1" : order.status === "PROCESSING" ? "#92400E" : "#1D4ED8";
      return `
            <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.04);">
              
              <!-- Order Header Row -->
              <div style="padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; background: #FFFFFF; border-bottom: ${isExpanded ? "1px solid #E2E8F0" : "none"};">
                <div style="display: flex; align-items: center; gap: 16px;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-family: monospace; font-weight: 800; font-size: 14px; color: #0C2D27;">${order.order_id}</span>
                      <span style="background: ${statusBg}; color: ${statusColor}; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 12px;">${order.status}</span>
                      <span style="background: #F1F5F9; color: #0F8A5F; font-size: 11px; font-weight: 700; padding: 2px 6px; border-radius: 4px;">${order.payment_status || "PAID"} (${order.payment_mode})</span>
                    </div>
                    <div style="font-size: 12px; color: #64748B; margin-top: 4px;">
                      Customer: <strong>${order.customer_name}</strong> &bull; Ordered: ${order.created_at} &bull; Pincode: <strong>${order.delivery_pincode}</strong>
                    </div>
                  </div>
                </div>

                <div style="display: flex; align-items: center; gap: 20px;">
                  <div style="text-align: right;">
                    <div style="font-size: 16px; font-weight: 800; color: #0C2D27;">\u20B9${order.total_amount}</div>
                    <div style="font-size: 11px; color: #64748B;">${order.total_units || (order.items ? order.items.length : 1)} unit(s)</div>
                  </div>
                  <button class="sc-order-expand-btn" data-id="${order.order_id}" style="background: #F8FAFC; border: 1px solid #CBD5E1; color: #0C2D27; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px;">
                    ${isExpanded ? "Hide Details \u25B2" : "View Full Order \u25BC"}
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
                            ${(order.items || []).map((it) => `
                              <tr style="border-bottom: 1px solid #F1F5F9;">
                                <td style="padding: 10px 12px; font-weight: 700; color: #0C2D27;">
                                  ${it.name || it.product_id}
                                  <div style="font-size: 10px; color: #64748B; font-weight: 500;">Brand: ${it.brand || "Dr. Willmar Schwabe"}</div>
                                </td>
                                <td style="padding: 10px 12px; text-align: center; font-weight: 600; color: #1A6B54;">${it.potency || "30CH"}</td>
                                <td style="padding: 10px 12px; text-align: center; font-weight: 700;">${it.qty || 1}</td>
                                <td style="padding: 10px 12px; text-align: right; color: #64748B;">\u20B9${it.price}</td>
                                <td style="padding: 10px 12px; text-align: right; font-weight: 800; color: #0C2D27;">\u20B9${((it.price || 0) * (it.qty || 1)).toFixed(2)}</td>
                              </tr>
                            `).join("")}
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
                          ${order.prescription_status === "VERIFIED_BY_PHARMACIST" ? "\u2705 Rx Verified by Staff Pharmacist (DL-20B)" : "\u2139\uFE0F OTC Standard Clearance"}
                        </div>
                      </div>

                      <!-- Action Buttons -->
                      <div style="display: flex; gap: 8px;">
                        ${order.status !== "SHIPPED" && order.status !== "DELIVERED" ? `
                          <button class="sc-order-status-btn" data-id="${order.order_id}" data-status="SHIPPED" style="flex: 1; background: #1A6B54; color: #FFFFFF; border: none; padding: 8px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
                            \u{1F69A} Mark as Shipped
                          </button>
                        ` : ""}
                        ${order.status === "SHIPPED" ? `
                          <button class="sc-order-status-btn" data-id="${order.order_id}" data-status="DELIVERED" style="flex: 1; background: #059669; color: #FFFFFF; border: none; padding: 8px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
                            \u2713 Confirm Delivery
                          </button>
                        ` : ""}
                      </div>
                    </div>

                  </div>

                </div>
              ` : ""}

            </div>
          `;
    }).join("")}
      </div>

    </div>
  `;
  }
  function renderHealthTab(h) {
    if (!h) return `<div style="text-align:center; padding:40px; color:#5A756D;">No health metrics recorded.</div>`;
    const statusBg = h.health_status === "HEALTHY" ? "#DCFCE7" : h.health_status === "AT_RISK" ? "#FEF3C7" : "#FEE2E2";
    const statusColor = h.health_status === "HEALTHY" ? "#166534" : h.health_status === "AT_RISK" ? "#92400E" : "#991B1B";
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
            <span style="background: ${h.odr_status === "GOOD" ? "#DCFCE7" : "#FEE2E2"}; color: ${h.odr_status === "GOOD" ? "#166534" : "#991B1B"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.odr_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.order_defect_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Target: &lt; ${h.odr_target_max}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Includes damaged packages, customer authenticity disputes, and negative feedback.</div>
        </div>

        <!-- Late Shipment -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Late Shipment Rate (LSR)</span>
            <span style="background: ${h.lsr_status === "GOOD" ? "#DCFCE7" : "#FEE2E2"}; color: ${h.lsr_status === "GOOD" ? "#166534" : "#991B1B"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.lsr_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.late_shipment_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Target: &lt; ${h.lsr_target_max}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Orders dispatched after committed carrier pickup cutoff.</div>
        </div>

        <!-- Cancellation Rate -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Pre-Fulfillment Cancellation Rate</span>
            <span style="background: ${h.cr_status === "GOOD" ? "#DCFCE7" : "#FEE2E2"}; color: ${h.cr_status === "GOOD" ? "#166534" : "#991B1B"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.cr_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.cancellation_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Target: &lt; ${h.cr_target_max}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Seller-initiated order cancellations due to inventory mismatch.</div>
        </div>

        <!-- Rx Compliance -->
        <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 14px; font-weight: 700; color: #0C2D27;">Prescription Compliance Rate</span>
            <span style="background: ${h.rx_status === "GOOD" ? "#DCFCE7" : "#FEE2E2"}; color: ${h.rx_status === "GOOD" ? "#166534" : "#991B1B"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${h.rx_status}</span>
          </div>
          <div style="font-size: 22px; font-weight: 800; color: #0C2D27; margin-top: 8px;">${h.rx_compliance_rate}% <span style="font-size: 12px; font-weight: 500; color: #64748B;">(Strict Target: ${h.rx_target_min}%)</span></div>
          <div style="font-size: 11px; color: #64748B; margin-top: 4px;">Adherence to pharmacist review requirements on Schedule H/prescriptions.</div>
        </div>

      </div>

    </div>
  `;
  }
  function renderReturnsTab(returns) {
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
          ` : returns.map((r) => `
            <div style="border: 1px solid #E2E8E5; border-radius: 10px; padding: 16px; background: #FFFFFF; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <span style="font-weight: 700; font-size: 14px; color: #0C2D27;">Return #${r.return_id}</span>
                  <span style="background: ${r.status === "APPROVED_REFUNDED" ? "#DCFCE7" : "#FEF3C7"}; color: ${r.status === "APPROVED_REFUNDED" ? "#166534" : "#92400E"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px;">${r.status}</span>
                  <span style="font-size: 11px; color: #64748B;">Order: ${r.order_id}</span>
                </div>
                <div style="font-size: 13px; font-weight: 600; color: #1A6B54; margin-top: 4px;">${r.product_name} (Qty: ${r.quantity} | Refund Value: \u20B9${r.refund_amount})</div>
                <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Reason: <strong>${r.return_reason}</strong> | Restocked: ${r.is_restocked ? "\u2705 Yes" : "\u274C No"}</div>
              </div>

              ${r.status === "REQUESTED" ? `
                <div style="display: flex; gap: 8px;">
                  <button class="sc-approve-return-btn" data-id="${r.return_id}" data-action="APPROVE_AND_REFUND" data-condition="RESTOCKABLE_SEALED" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 8px 14px; font-size: 12px; font-weight: 700; border-radius: 6px; cursor: pointer;">
                    \u2713 Approve & Restock (Sealed)
                  </button>
                  <button class="sc-approve-return-btn" data-id="${r.return_id}" data-action="APPROVE_AND_REFUND" data-condition="DAMAGED_DISCARD" style="background: #D97706; color: #FFFFFF; border: none; padding: 8px 12px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer;">
                    Approve (Damaged / No Restock)
                  </button>
                  <button class="sc-reject-return-btn" data-id="${r.return_id}" data-action="REJECT_RETURN" style="background: #FFF; color: #DC2626; border: 1px solid #DC2626; padding: 8px 12px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer;">
                    \u2715 Reject
                  </button>
                </div>
              ` : `
                <div style="text-align: right; font-size: 11px; color: #0F8A5F; font-weight: 600;">
                  Inspection Settled (${r.inspection_condition || "COMPLETED"})
                </div>
              `}
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;
  }
  function renderSettlementsTab(settlements) {
    return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px;">
        <div style="font-size: 15px; font-weight: 700; color: #0C2D27;">Scheduled Disbursements & Central Settlement Ledger</div>
        <div style="font-size: 12px; color: #64748B; margin-top: 4px;">
          Weekly automated settlement statements detailing gross order volume, 1goli 8% platform fee, 18% GST deductions, and refund clawback reversals.
        </div>

        <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 14px;">
          ${settlements.map((s) => `
            <div style="border: 1px solid #CBD5E1; border-radius: 10px; padding: 18px; background: #F8FAFC;">
              <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8E5; padding-bottom: 12px;">
                <div>
                  <span style="font-weight: 800; font-size: 15px; color: #0C2D27;">Cycle ${s.cycle_code}</span>
                  <span style="font-size: 12px; color: #64748B; margin-left: 8px;">(${s.period_start} \u2013 ${s.period_end})</span>
                </div>
                <div>
                  <span style="background: #DCFCE7; color: #166534; font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px;">STATUS: ${s.payout_status}</span>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 14px;">
                <div>
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Gross GMV</div>
                  <div style="font-size: 16px; font-weight: 700; color: #0C2D27; margin-top: 2px;">\u20B9${(s.gross_gmv || 0).toLocaleString("en-IN")}</div>
                </div>
                <div>
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Platform Fee (8% + GST)</div>
                  <div style="font-size: 16px; font-weight: 700; color: #991B1B; margin-top: 2px;">-\u20B9${((s.commission_fee || 0) + (s.gst_on_commission || 0)).toFixed(2)}</div>
                </div>
                <div>
                  <div style="font-size: 11px; color: #64748B; font-weight: 600;">Refund Clawbacks</div>
                  <div style="font-size: 16px; font-weight: 700; color: #991B1B; margin-top: 2px;">-\u20B9${(s.total_clawbacks || 0).toFixed(2)}</div>
                </div>
                <div>
                  <div style="font-size: 11px; color: #166534; font-weight: 700;">Net Bank Disbursement</div>
                  <div style="font-size: 18px; font-weight: 800; color: #166534; margin-top: 2px;">\u20B9${(s.net_disbursement || 0).toLocaleString("en-IN")}</div>
                </div>
              </div>

              ${s.utr_reference ? `
                <div style="margin-top: 12px; font-size: 11px; color: #64748B; background: #FFFFFF; padding: 8px 12px; border-radius: 6px; border: 1px solid #E2E8E5; display: flex; justify-content: space-between;">
                  <span>NEFT / RTGS Reference: <strong>${s.utr_reference}</strong></span>
                  <span>Settled: <strong>${s.settled_at}</strong></span>
                </div>
              ` : ""}

              <!-- Adjustments Table if clawbacks exist -->
              ${s.adjustments && s.adjustments.length > 0 ? `
                <div style="margin-top: 12px; font-size: 11px;">
                  <div style="font-weight: 700; color: #991B1B; margin-bottom: 4px;">Cycle Adjustments & Return Deductions:</div>
                  ${s.adjustments.map((a) => `
                    <div style="display: flex; justify-content: space-between; color: #64748B; padding: 2px 0;">
                      <span>\u2022 ${a.reason}</span>
                      <strong style="color: #991B1B;">\u20B9${a.amount}</strong>
                    </div>
                  `).join("")}
                </div>
              ` : ""}

            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;
  }
  function renderCouponsTab(coupons = [], sellerId) {
    return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Top Action Bar -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 16px; font-weight: 800; color: #0C2D27;">Promotional Coupons & Campaigns</div>
          <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Fund self-serve discounts to boost Buy Box conversions within platform safety guardrails (Max 25% OFF, Max \u20B950,000 Budget).</div>
        </div>
        <button id="sc-create-coupon-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px;">
          \u2795 Create New Coupon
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
            <label style="font-size: 11px; font-weight: 700; color: #166534;">Min Order Amount (\u20B9)</label>
            <input type="number" id="coupon-input-min" value="250" style="width: 100%; padding: 8px 10px; border: 1px solid #CBD5E1; border-radius: 6px; margin-top: 4px;" />
          </div>
          <div>
            <label style="font-size: 11px; font-weight: 700; color: #166534;">Budget Cap (Max \u20B950,000)</label>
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
            ${coupons && coupons.length > 0 ? coupons.map((c) => `
              <tr style="border-bottom: 1px solid #F1F5F9;">
                <td style="padding: 12px 16px; font-weight: 800; color: #0C2D27;">
                  <span style="background: #F1F5F9; padding: 4px 8px; border-radius: 4px; border: 1px dashed #94A3B8;">${c.code}</span>
                </td>
                <td style="padding: 12px 16px; font-weight: 700; color: #166534;">
                  ${c.discount_type === "PERCENTAGE" ? `${c.discount_value}% OFF` : `\u20B9${c.discount_value}`}
                </td>
                <td style="padding: 12px 16px; color: #64748B;">\u20B9${c.min_order_amount}</td>
                <td style="padding: 12px 16px; font-weight: 600; color: #0C2D27;">\u20B9${(c.budget_cap || 0).toLocaleString("en-IN")}</td>
                <td style="padding: 12px 16px; color: #64748B;">\u20B9${(c.total_utilized || 0).toFixed(2)} (${((c.total_utilized || 0) / (c.budget_cap || 1) * 100).toFixed(1)}%)</td>
                <td style="padding: 12px 16px;">
                  <span style="background: ${c.is_active ? "#DCFCE7" : "#F1F5F9"}; color: ${c.is_active ? "#166534" : "#64748B"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px;">
                    ${c.is_active ? "ACTIVE" : "PAUSED"}
                  </span>
                </td>
                <td style="padding: 12px 16px; text-align: right;">
                  <button class="sc-toggle-coupon-btn" data-id="${c.id}" data-active="${c.is_active}" style="background: ${c.is_active ? "#FEE2E2" : "#E0F2FE"}; color: ${c.is_active ? "#991B1B" : "#0369A1"}; border: none; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    ${c.is_active ? "Pause" : "Activate"}
                  </button>
                </td>
              </tr>
            `).join("") : `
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
  function renderSupportTab(tickets = [], sellerId) {
    return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- Top Action Bar -->
      <div style="background: #FFFFFF; border: 1px solid #E2E8E5; border-radius: 12px; padding: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 16px; font-weight: 800; color: #0C2D27;">Seller Support & Escalations Helpdesk</div>
          <div style="font-size: 12px; color: #64748B; margin-top: 2px;">Direct ticketing desk with 1goli Partner Operations with guaranteed SLA resolution timers (4h Urgent, 24h Standard).</div>
        </div>
        <button id="sc-open-ticket-btn" style="background: #1A6B54; color: #FFFFFF; border: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 6px;">
          \u2795 Open Support Case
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
            ${tickets && tickets.length > 0 ? tickets.map((t) => `
              <tr style="border-bottom: 1px solid #F1F5F9;">
                <td style="padding: 12px 16px; font-family: monospace; font-weight: 700; color: #0C2D27;">${t.ticket_id}</td>
                <td style="padding: 12px 16px; font-weight: 600; color: #0F172A;">${t.subject}</td>
                <td style="padding: 12px 16px; color: #64748B;"><span style="background:#F1F5F9; padding:2px 6px; border-radius:4px; font-size:11px;">${t.category}</span></td>
                <td style="padding: 12px 16px;">
                  <span style="font-weight: 700; font-size: 11px; color: ${t.priority === "URGENT" ? "#DC2626" : t.priority === "HIGH" ? "#D97706" : "#2563EB"};">
                    ${t.priority}
                  </span>
                </td>
                <td style="padding: 12px 16px;">
                  <span style="font-weight: 700; font-size: 12px; color: ${t.is_breached ? "#DC2626" : t.status === "RESOLVED" ? "#166534" : "#2563EB"};">
                    \u23F1\uFE0F ${t.sla_timer_str || "24h SLA"}
                  </span>
                </td>
                <td style="padding: 12px 16px;">
                  <span style="background: ${t.status === "RESOLVED" ? "#DCFCE7" : t.status === "IN_PROGRESS" ? "#FEF3C7" : "#EFF6FF"}; color: ${t.status === "RESOLVED" ? "#166534" : t.status === "IN_PROGRESS" ? "#92400E" : "#1E40AF"}; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px;">
                    ${t.status}
                  </span>
                </td>
                <td style="padding: 12px 16px; text-align: right;">
                  <button class="sc-view-ticket-btn" data-id="${t.ticket_id}" style="background: #F1F5F9; border: 1px solid #CBD5E1; color: #334155; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    View Thread (${t.messages ? t.messages.length : 1})
                  </button>
                </td>
              </tr>
            `).join("") : `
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
  function renderUniversityTab(articles = []) {
    return `
    <div style="display: flex; flex-direction: column; gap: 20px;">
      
      <!-- University Header Strip -->
      <div style="background: linear-gradient(135deg, #0C2D27 0%, #164E41 100%); border-radius: 12px; padding: 24px; color: #FFFFFF;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <div style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em;">\u{1F393} 1goli Seller University & Compliance Hub</div>
            <div style="font-size: 13px; color: #A7F3D0; margin-top: 4px; max-width: 650px;">
              Master pharmacist licensing, batch FEFO rules, Schedule H dispensation protocols, and Buy Box optimization with verified policies.
            </div>
          </div>
          <button id="sc-admin-add-article-btn" style="background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); color: #FFFFFF; padding: 8px 14px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer;">
            \u2699\uFE0F Manage Articles (Admin CMS)
          </button>
        </div>
      </div>

      <!-- Article Grid -->
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
        ${articles && articles.length > 0 ? articles.map((a) => `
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
                Read Full Guide \u2192
              </button>
            </div>
          </div>
        `).join("") : `
          <div style="grid-column: span 2; text-align: center; padding: 40px; color: #94A3B8;">Loading Seller University guides...</div>
        `}
      </div>

    </div>
  `;
  }

  // src/components/SuperAdminModal.ts
  function renderSuperAdminModal(settings, sellers, documents, permissions, prescriptions, auditLogs, activeTab = "toggles") {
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
          <button class="admin-tab-btn ${activeTab === "toggles" ? "active" : ""}" onclick="window.switchAdminTab('toggles')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            Master Toggles
          </button>
          <button class="admin-tab-btn ${activeTab === "sellers" ? "active" : ""}" onclick="window.switchAdminTab('sellers')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            Seller Lifecycle (${sellers.length})
          </button>
          <button class="admin-tab-btn ${activeTab === "documents" ? "active" : ""}" onclick="window.switchAdminTab('documents')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Document Verification (${documents.length})
          </button>
          <button class="admin-tab-btn ${activeTab === "permissions" ? "active" : ""}" onclick="window.switchAdminTab('permissions')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Category Gating
          </button>
          <button class="admin-tab-btn ${activeTab === "prescriptions" ? "active" : ""}" onclick="window.switchAdminTab('prescriptions')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            Prescriptions (${prescriptions.length})
          </button>
          <button class="admin-tab-btn ${activeTab === "import" ? "active" : ""}" onclick="window.switchAdminTab('import')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Catalog Import (CSV/Excel)
          </button>
          <button class="admin-tab-btn ${activeTab === "images" ? "active" : ""}" onclick="window.switchAdminTab('images')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            Licensed Image Queue
          </button>
          <button class="admin-tab-btn ${activeTab === "integrations" ? "active" : ""}" onclick="window.switchAdminTab('integrations')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z"/><path d="M21 12h-3"/></svg>
            Integrations (API Keys)
          </button>
          <button class="admin-tab-btn ${activeTab === "audit" ? "active" : ""}" onclick="window.switchAdminTab('audit')">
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
  function renderTabContent(tab, settings, sellers, documents, permissions, prescriptions, auditLogs) {
    switch (tab) {
      case "toggles":
        return `
        <div class="admin-section-header">
          <h3>Platform Master Switches (Defaults to OFF / Restricted)</h3>
          <p class="admin-section-desc">Every toggle modification is recorded in the platform's immutable compliance audit log.</p>
        </div>

        <div class="admin-toggles-grid">
          <!-- B1: Multi-Seller Mode -->
          <div class="admin-toggle-card ${settings.multi_seller_mode_enabled ? "toggle-on" : "toggle-off"}">
            <div class="toggle-card-info">
              <div class="toggle-badge ${settings.multi_seller_mode_enabled ? "badge-on" : "badge-off"}">
                ${settings.multi_seller_mode_enabled ? "MULTI-SELLER ACTIVE" : "SINGLE-SELLER ONLY"}
              </div>
              <h4 class="toggle-card-title">Multi-Seller Mode (Master Toggle)</h4>
              <p class="toggle-card-desc">OFF: Customers see only platform direct inventory (Apex Depot). ON: Multi-seller price ladders and scorecards become visible.</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${settings.multi_seller_mode_enabled ? "checked" : ""} onchange="window.togglePlatformSetting('multi_seller_mode_enabled', this.checked)">
              <span class="slider round"></span>
            </label>
          </div>

          <!-- B4: Nearest-Seller Fulfillment -->
          <div class="admin-toggle-card ${settings.nearest_seller_routing_enabled ? "toggle-on" : "toggle-off"}">
            <div class="toggle-card-info">
              <div class="toggle-badge ${settings.nearest_seller_routing_enabled ? "badge-on" : "badge-off"}">
                ${settings.nearest_seller_routing_enabled ? "AUTO-ROUTING ON" : "MANUAL / SINGLE"}
              </div>
              <h4 class="toggle-card-title">Nearest-Seller Auto-Fulfillment</h4>
              <p class="toggle-card-desc">When ON: Auto-routes orders to the nearest verified seller with confirmed stock. Never routes without confirmed stock.</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${settings.nearest_seller_routing_enabled ? "checked" : ""} onchange="window.togglePlatformSetting('nearest_seller_routing_enabled', this.checked)">
              <span class="slider round"></span>
            </label>
          </div>

          <!-- B7: Pharmacist-Only Rx Review -->
          <div class="admin-toggle-card ${settings.pharmacist_only_rx_review ? "toggle-on" : "toggle-off"}">
            <div class="toggle-card-info">
              <div class="toggle-badge ${settings.pharmacist_only_rx_review ? "badge-on" : "badge-off"}">
                ${settings.pharmacist_only_rx_review ? "PHARMACIST ONLY" : "GENERAL ADMIN PERMITTED"}
              </div>
              <h4 class="toggle-card-title">Pharmacist-Only Prescription Review (RBAC)</h4>
              <p class="toggle-card-desc">When ON: Only registered users with role 'pharmacist' can approve Schedule H/H1 restricted prescriptions.</p>
            </div>
            <label class="switch">
              <input type="checkbox" ${settings.pharmacist_only_rx_review ? "checked" : ""} onchange="window.togglePlatformSetting('pharmacist_only_rx_review', this.checked)">
              <span class="slider round"></span>
            </label>
          </div>
        </div>

        <div class="admin-section-header" style="margin-top: 24px;">
          <h3>Medicine System Platform Category Toggles (B5)</h3>
          <p class="admin-section-desc">Controls what the platform actively lists. Disabled categories are completely hidden from customer search, PDPs, and category rails.</p>
        </div>

        <div class="admin-categories-toggles-grid">
          ${renderCategoryToggle("homeopathy_enabled", "Homeopathic Medicine", settings.homeopathy_enabled, "Default Platform Core (Dilutions, Mother Tinctures, Biochemics)")}
          ${renderCategoryToggle("ayurvedic_enabled", "Ayurvedic Medicine", settings.ayurvedic_enabled, "Classical Asavas, Arishtas, Bhasmas, Rasayanas")}
          ${renderCategoryToggle("allopathic_enabled", "Allopathic (Schedule H/H1)", settings.allopathic_enabled, "Requires verified retail drug license & pharmacist gating")}
          ${renderCategoryToggle("unani_enabled", "Unani Medicine", settings.unani_enabled, "Kushta, Majun, Sharbat classical formulations")}
          ${renderCategoryToggle("siddha_enabled", "Siddha Medicine", settings.siddha_enabled, "Parpam, Chendooram classical preparations")}
          ${renderCategoryToggle("devices_enabled", "Medical Devices & Diagnostics", settings.devices_enabled, "Vaporizers, BP Monitors, Blood Glucose meters")}
          ${renderCategoryToggle("otc_general_enabled", "General Health & Wellness OTC", settings.otc_general_enabled, "Personal care, organic herbal juices, immunity boosters")}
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
              ${sellers.map((s) => `
                <tr>
                  <td>
                    <strong>${s.seller_name}</strong>
                    <div class="table-subtext">${s.seller_id} &bull; ${s.license_no}</div>
                  </td>
                  <td>${s.city}, ${s.state} (${s.pincode})</td>
                  <td>
                    <span class="status-pill status-${s.status.toLowerCase()}">${s.status}</span>
                    ${s.suspended_reason ? `<div class="table-warning-note">${s.suspended_reason}</div>` : ""}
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
                      ${s.status === "ACTIVE" ? `
                        <button class="admin-btn btn-sm btn-warn" onclick="window.promptSellerTransition('${s.seller_id}', 'HIDDEN')">Hide</button>
                        <button class="admin-btn btn-sm btn-danger" onclick="window.promptSellerTransition('${s.seller_id}', 'SUSPENDED')">Suspend</button>
                        <button class="admin-btn btn-sm btn-secondary" onclick="window.promptSellerTransition('${s.seller_id}', 'ARCHIVED')">Archive</button>
                      ` : ""}
                      ${s.status === "HIDDEN" ? `
                        <button class="admin-btn btn-sm btn-success" onclick="window.promptSellerTransition('${s.seller_id}', 'ACTIVE')">Activate</button>
                        <button class="admin-btn btn-sm btn-danger" onclick="window.promptSellerTransition('${s.seller_id}', 'SUSPENDED')">Suspend</button>
                        <button class="admin-btn btn-sm btn-secondary" onclick="window.promptSellerTransition('${s.seller_id}', 'ARCHIVED')">Archive</button>
                      ` : ""}
                      ${s.status === "SUSPENDED" ? `
                        <button class="admin-btn btn-sm btn-success" onclick="window.promptSellerTransition('${s.seller_id}', 'ACTIVE')">Reinstate</button>
                        <button class="admin-btn btn-sm btn-secondary" onclick="window.promptSellerTransition('${s.seller_id}', 'ARCHIVED')">Archive</button>
                      ` : ""}
                      ${s.status === "ARCHIVED" ? `
                        <button class="admin-btn btn-sm btn-success" onclick="window.promptSellerTransition('${s.seller_id}', 'ACTIVE')">Reactivate</button>
                        <button class="admin-btn btn-sm btn-danger" onclick="window.promptSellerTransition('${s.seller_id}', 'DELETED')">Delete</button>
                      ` : ""}
                      ${s.status === "DELETED" ? `
                        <span class="status-pill status-deleted">FROZEN (AUDIT RETAINED)</span>
                      ` : ""}
                    </div>
                  </td>
                </tr>
              `).join("")}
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
              ${documents.map((d) => `
                <tr>
                  <td>
                    <strong>${d.doc_type.replace(/_/g, " ")}</strong>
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
              `).join("")}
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
              ${permissions.map((p) => `
                <tr>
                  <td><strong>${p.seller_id}</strong></td>
                  <td><span class="category-tag">${p.category.toUpperCase()}</span></td>
                  <td>${p.requires_drug_license_verification ? '<span class="status-pill status-danger">YES (SCHEDULE H)</span>' : '<span class="status-pill status-neutral">NO</span>'}</td>
                  <td><span class="status-pill status-${p.status.toLowerCase()}">${p.status}</span></td>
                  <td>${p.granted_by || "System"}</td>
                  <td>
                    <div class="action-buttons-group">
                      <button class="admin-btn btn-sm btn-success" onclick="window.updateCategoryPermission('${p.seller_id}', '${p.category}', 'APPROVED')">Approve</button>
                      <button class="admin-btn btn-sm btn-danger" onclick="window.updateCategoryPermission('${p.seller_id}', '${p.category}', 'REVOKED')">Revoke</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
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
              ` : prescriptions.map((r) => `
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
              `).join("")}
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
              ${auditLogs.map((l) => `
                <tr>
                  <td>${l.timestamp.replace("T", " ").slice(0, 19)}</td>
                  <td>
                    <strong>${l.actor_id}</strong>
                    <div class="table-subtext">${l.actor_role}</div>
                  </td>
                  <td><span class="status-pill status-neutral">${l.action_type}</span></td>
                  <td><code>${l.entity_id}</code></td>
                  <td>${l.old_value || "null"} &rarr; <strong>${l.new_value}</strong></td>
                  <td>${l.reason || "-"}</td>
                </tr>
              `).join("")}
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
              Key ID: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">rzp_test_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u202258ff</code><br/>
              Webhook: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">whsec_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u20222026</code>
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
              Token: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">sr_test_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u20222026</code>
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
              API Key: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">AIzaSy\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022gine</code>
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
              API Key: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">livekit_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022ideo</code>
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
  function renderCategoryToggle(key, label, isChecked, desc) {
    return `
    <div class="admin-toggle-card ${isChecked ? "toggle-on" : "toggle-off"}">
      <div class="toggle-card-info">
        <div class="toggle-badge ${isChecked ? "badge-on" : "badge-off"}">
          ${isChecked ? "ENABLED" : "DISABLED"}
        </div>
        <h4 class="toggle-card-title">${label}</h4>
        <p class="toggle-card-desc">${desc}</p>
      </div>
      <label class="switch">
        <input type="checkbox" ${isChecked ? "checked" : ""} onchange="window.togglePlatformSetting('${key}', this.checked)">
        <span class="slider round"></span>
      </label>
    </div>
  `;
  }

  // src/app.ts
  var OneGoliApp = class {
    products = MOCK_PRODUCTS;
    searchEngine = new SemanticSearchEngine(MOCK_PRODUCTS);
    healthProfile = INITIAL_HEALTH_PROFILE;
    orders = INITIAL_ORDERS;
    liveReorderItems = [];
    // Active UI States
    activeCategory = "all";
    selectedPotencyMap = {};
    cart = [];
    searchQuery = "";
    currentLang = "en";
    currentPincode = "110001";
    isPrescriptionUploaded = true;
    // Modals & Drawers
    isSearchModalOpen = false;
    isPdpModalOpen = false;
    selectedPdpProduct = null;
    selectedPdpPotency = "30CH";
    selectedPdpOfferId = "";
    isCartOpen = false;
    isDoctorModalOpen = false;
    isWaModalOpen = false;
    isProfileModalOpen = false;
    isOrdersModalOpen = false;
    isAgentApiOpen = false;
    isSellerCentralOpen = false;
    isSuperAdminOpen = false;
    activeTeleconsultSession = null;
    teleconsultTimerInterval = null;
    sellerCentralState = {
      activeSellerId: "seller-bareilly-dn",
      activeTab: "dashboard",
      dashboardData: null,
      healthData: null,
      ordersData: [],
      inventoryData: [],
      returnsData: [],
      settlementsData: [],
      couponsData: [],
      supportData: [],
      universityData: [],
      bulkInputText: "",
      bulkReport: null,
      inventorySearchQuery: "",
      inventoryFilter: "ALL",
      ordersFilter: "ALL",
      expandedOrderId: null,
      dirtyInventory: {},
      isLoading: false,
      errorMessage: null
    };
    superAdminState = {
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
      activeTab: "toggles",
      isLoading: false,
      errorMessage: null
    };
    // Voice Search Simulation State
    isRecordingVoice = false;
    voiceTranscript = "";
    // WhatsApp Messages
    waMessages = [
      {
        from: "bot",
        text: "Namaste Abhishek ji! 1goli WhatsApp Pharmacy mein aapka swagat hai. Aap voice note bhej kar ya text likh kar homeopathic dawai mangwa sakte hain.",
        time: "1:10 PM"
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
    async fetchLiveReorderHistory() {
      try {
        const res = await fetch("/api/v1/orders/reorder-history/cust-abhishek");
        if (res.ok) {
          this.liveReorderItems = await res.json();
          this.render();
        }
      } catch (e) {
        console.warn("Could not load live reorder history, using fallback", e);
      }
    }
    async fetchSellerCentralData(sellerId) {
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
        console.error("Error fetching Seller Central telemetry:", e);
        this.sellerCentralState.errorMessage = "Could not load seller telemetry";
      } finally {
        this.sellerCentralState.isLoading = false;
        this.render();
      }
    }
    async updateSingleInventorySku(productId, stock, price) {
      try {
        const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/inventory/${productId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stock, price })
        });
        const data = await res.json();
        if (res.ok) {
          if (this.sellerCentralState.dirtyInventory) {
            delete this.sellerCentralState.dirtyInventory[productId];
          }
          this.showToast(`\u2705 Updated SKU ${productId}: Stock=${stock}, Price=\u20B9${price}`);
          this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
        } else {
          this.showToast(`Failed to update SKU: ${data.detail || "Validation error"}`);
        }
      } catch (e) {
        this.showToast("Error updating inventory item");
      }
    }
    async commitAllDirtyInventory() {
      const dirty = this.sellerCentralState.dirtyInventory || {};
      const skuIds = Object.keys(dirty);
      if (skuIds.length === 0) {
        this.showToast("No staged inventory changes to commit.");
        return;
      }
      this.showToast(`Saving ${skuIds.length} modified SKUs to marketplace...`);
      try {
        for (const sku of skuIds) {
          const item = dirty[sku];
          await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/inventory/${sku}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ stock: item.stock, price: item.price })
          });
        }
        this.sellerCentralState.dirtyInventory = {};
        this.showToast(`\u2705 Successfully committed all ${skuIds.length} inventory updates!`);
        this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
      } catch (e) {
        this.showToast("Error committing batch inventory updates");
      }
    }
    async updateSellerOrderStatus(orderId, status) {
      try {
        const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/orders/${orderId}/status`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status })
        });
        const data = await res.json();
        if (res.ok) {
          this.showToast(`Order ${orderId} status transitioned to ${status}`);
          this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
        } else {
          this.showToast(`Status update failed: ${data.detail || "Error"}`);
        }
      } catch (e) {
        this.showToast("Failed to update order status");
      }
    }
    async executeBulkInventoryUpload(items) {
      try {
        const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/inventory/bulk`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ seller_id: this.sellerCentralState.activeSellerId, items })
        });
        const report = await res.json();
        this.sellerCentralState.bulkReport = report;
        if (report.transaction_status === "COMMITTED") {
          this.showToast(`Batch inventory upload committed: ${report.successful_updates} SKUs updated!`);
        } else {
          this.showToast(`Batch upload rolled back: ${report.failed_rows} errors detected.`);
        }
        this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
      } catch (e) {
        this.showToast("Failed to execute bulk inventory upload");
      }
    }
    async executeReturnInspection(returnId, action, condition) {
      try {
        const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/returns/${returnId}/inspect`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action,
            condition,
            inspector_id: "inspector-web-portal",
            inspection_notes: `Processed via Seller Central portal (${condition})`
          })
        });
        const data = await res.json();
        if (res.ok) {
          this.showToast(`Return ${returnId} settled. Restocked: ${data.is_restocked ? "YES" : "NO"}, Payout: Adjusted`);
          this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
        }
      } catch (e) {
        this.showToast("Error processing return inspection");
      }
    }
    async fetchSuperAdminSettings() {
      try {
        const res = await fetch("/api/v1/admin/settings");
        if (res.ok) {
          const data = await res.json();
          this.superAdminState.settings = { ...this.superAdminState.settings, ...data };
          this.render();
        }
      } catch (e) {
        console.warn("Could not load live admin settings", e);
      }
    }
    async fetchSuperAdminData() {
      this.superAdminState.isLoading = true;
      this.render();
      try {
        const [settingsRes, sellersRes, docsRes, permsRes, rxRes, auditRes] = await Promise.all([
          fetch("/api/v1/admin/settings"),
          fetch("/api/v1/admin/sellers"),
          fetch("/api/v1/admin/documents"),
          fetch("/api/v1/admin/permissions"),
          fetch("/api/v1/admin/prescriptions"),
          fetch("/api/v1/admin/audit-logs")
        ]);
        if (settingsRes.ok) this.superAdminState.settings = await settingsRes.json();
        if (sellersRes.ok) this.superAdminState.sellers = await sellersRes.json();
        if (docsRes.ok) this.superAdminState.documents = await docsRes.json();
        if (permsRes.ok) this.superAdminState.permissions = await permsRes.json();
        if (rxRes.ok) this.superAdminState.prescriptions = await rxRes.json();
        if (auditRes.ok) this.superAdminState.auditLogs = await auditRes.json();
      } catch (e) {
        console.error("Error loading Super Admin telemetry:", e);
        this.superAdminState.errorMessage = "Could not load admin telemetry";
      } finally {
        this.superAdminState.isLoading = false;
        this.render();
      }
    }
    bindSuperAdminGlobals() {
      const win = window;
      win.closeSuperAdminModal = () => {
        this.isSuperAdminOpen = false;
        this.render();
      };
      win.switchAdminTab = (tab) => {
        this.superAdminState.activeTab = tab;
        this.render();
      };
      win.togglePlatformSetting = async (key, value) => {
        try {
          const res = await fetch("/api/v1/admin/settings", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key, value })
          });
          if (res.ok) {
            this.superAdminState.settings[key] = value;
            this.showToast(`Updated '${key}' to ${value ? "ON" : "OFF"}`);
            this.fetchSuperAdminData();
          } else {
            this.showToast(`Failed to update '${key}'`);
          }
        } catch (e) {
          this.showToast(`Error updating '${key}'`);
        }
      };
      win.promptSellerTransition = async (sellerId, toStatus) => {
        const reason = prompt(`Enter justification for transitioning ${sellerId} to ${toStatus}:`, `Admin lifecycle transition to ${toStatus}`);
        if (!reason) return;
        try {
          const res = await fetch(`/api/v1/admin/sellers/${sellerId}/lifecycle`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              target_status: toStatus,
              reason,
              actor_id: "superadmin@1goli.com",
              actor_role: "SUPER_ADMIN"
            })
          });
          if (res.ok) {
            this.showToast(`Seller ${sellerId} transitioned to ${toStatus}`);
            this.fetchSuperAdminData();
          } else {
            const err = await res.json();
            this.showToast(`Transition failed: ${err.detail || "State violation"}`);
          }
        } catch (e) {
          this.showToast(`Error transitioning seller`);
        }
      };
      win.verifySellerDoc = async (docId, status) => {
        const notes = prompt(`Verification notes for doc ${docId}:`, `Verified via admin portal (${status})`);
        if (notes === null) return;
        try {
          const res = await fetch("/api/v1/admin/documents/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              document_id: docId,
              status,
              verifier_id: "superadmin@1goli.com",
              verifier_role: "COMPLIANCE_OFFICER",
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
      win.updateCategoryPermission = async (sellerId, category, status) => {
        try {
          const res = await fetch("/api/v1/admin/permissions/grant", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              seller_id: sellerId,
              category,
              action: status === "APPROVED" ? "GRANT" : "REVOKE",
              actor_id: "superadmin@1goli.com",
              actor_role: "SUPER_ADMIN"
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
      win.reviewRx = async (rxId, status) => {
        const notes = prompt(`Review notes for Rx ${rxId}:`, `Reviewed as Registered Pharmacist (${status})`);
        if (notes === null) return;
        try {
          const res = await fetch("/api/v1/admin/prescriptions/review", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prescription_id: rxId,
              action: status,
              reviewer_id: "pharmacist-priya@1goli.com",
              reviewer_role: "pharmacist",
              pharmacist_reg_no: "UP-PHARM-2024-8842",
              review_notes: notes
            })
          });
          if (res.ok) {
            this.showToast(`Prescription ${rxId} ${status}`);
            this.fetchSuperAdminData();
          } else {
            const err = await res.json();
            this.showToast(`Rx review failed: ${err.detail || "RBAC rejected"}`);
          }
        } catch (e) {
          this.showToast(`Error reviewing prescription`);
        }
      };
      win.testIntegrationConnection = async (integrationId) => {
        this.showToast(`Testing connection for ${integrationId}...`);
        try {
          const res = await fetch(`/api/v1/admin/integrations/${integrationId}/test-connection`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ integration_id: integrationId })
          });
          const data = await res.json();
          if (data.status === "SUCCESS") {
            this.showToast(`\u2705 ${data.provider_name}: SUCCESS (${data.latency_ms}ms)`);
          } else {
            this.showToast(`\u274C ${data.provider_name}: ${data.status} - ${data.error || "Check credentials"}`);
          }
        } catch (e) {
          this.showToast(`Error testing ${integrationId}`);
        }
      };
    }
    initDefaultPotencies() {
      for (const p of this.products) {
        if (!this.selectedPotencyMap[p.id]) {
          this.selectedPotencyMap[p.id] = p.defaultPotency;
        }
      }
    }
    loadState() {
      try {
        const savedCart = localStorage.getItem("1goli_cart");
        if (savedCart) {
          this.cart = JSON.parse(savedCart);
        } else {
          this.cart = [
            {
              product: this.products[0],
              // Arnica
              selectedPotency: "30CH",
              selectedOffer: this.products[0].sellerOffers[0],
              quantity: 1
            }
          ];
        }
      } catch (e) {
        console.warn("Could not load cart from storage", e);
      }
    }
    saveCart() {
      try {
        localStorage.setItem("1goli_cart", JSON.stringify(this.cart));
      } catch (e) {
        console.warn("Could not save cart", e);
      }
    }
    showToast(msg) {
      const container = document.getElementById("toast-container");
      if (!container) return;
      const toast = document.createElement("div");
      toast.className = "toast-message";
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
    render() {
      const root = document.getElementById("app");
      if (!root) return;
      const filteredProducts = this.activeCategory === "all" ? this.products : this.products.filter((p) => p.category === this.activeCategory);
      const reorderProducts = this.products.filter((p) => p.daysSinceLastPurchase !== void 0);
      const searchResults = this.searchEngine.search(this.searchQuery);
      const autocompleteData = this.searchEngine.getAutocompleteSuggestions(this.searchQuery);
      let html = "";
      html += renderHeader(this.cart.length, this.currentLang, this.currentPincode);
      html += renderTrustStrip();
      html += `<main class="container" style="flex:1;">`;
      html += renderReorderRail(reorderProducts, this.liveReorderItems);
      html += renderCategoryRail(this.activeCategory);
      html += `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <div>
          <h2 style="font-size:1.375rem; font-weight:800; color:var(--color-primary-900);">
            ${this.activeCategory === "all" ? "Verified Homeopathic Medicines & Formulations" : `${this.activeCategory.toUpperCase()} Catalog`}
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
        ${filteredProducts.map((p) => renderProductCard(p, this.selectedPotencyMap, Boolean(this.superAdminState.settings.multi_seller_mode_enabled))).join("")}
      </div>
    `;
      html += `</main>`;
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
        html += renderDoctorConsultModal(void 0, this.activeTeleconsultSession);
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
          () => {
            this.isSellerCentralOpen = false;
            this.render();
          },
          (sellerId) => {
            this.fetchSellerCentralData(sellerId);
          },
          (tab) => {
            this.sellerCentralState.activeTab = tab;
            this.render();
          },
          (returnId, action, condition) => {
            this.executeReturnInspection(returnId, action, condition);
          },
          (items) => {
            this.executeBulkInventoryUpload(items);
          }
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
      html += `<div class="toast-container" id="toast-container"></div>`;
      root.innerHTML = html;
      this.attachEvents();
    }
    attachEvents() {
      document.getElementById("main-search-bar-trigger")?.addEventListener("click", () => {
        this.isSearchModalOpen = true;
        this.render();
      });
      document.getElementById("header-search-input")?.addEventListener("click", () => {
        this.isSearchModalOpen = true;
        this.render();
      });
      document.getElementById("btn-trigger-voice")?.addEventListener("click", (e) => {
        e.stopPropagation();
        this.isSearchModalOpen = true;
        this.startVoiceSimulation();
      });
      document.getElementById("btn-trigger-visual")?.addEventListener("click", (e) => {
        e.stopPropagation();
        this.showToast("Prescription camera opened. Scanning homeopathic bottle label...");
        setTimeout(() => {
          this.searchQuery = "Arnica 30";
          this.isSearchModalOpen = true;
          this.render();
        }, 900);
      });
      document.getElementById("btn-close-search-modal")?.addEventListener("click", () => {
        this.isSearchModalOpen = false;
        this.isRecordingVoice = false;
        this.render();
      });
      const modalInput = document.getElementById("modal-search-input");
      if (modalInput) {
        modalInput.addEventListener("input", (e) => {
          this.searchQuery = e.target.value;
          this.render();
          const updatedInput = document.getElementById("modal-search-input");
          if (updatedInput) {
            updatedInput.focus();
            updatedInput.setSelectionRange(this.searchQuery.length, this.searchQuery.length);
          }
        });
      }
      document.querySelectorAll(".symptom-chip").forEach((chip) => {
        chip.addEventListener("click", (e) => {
          const term = e.currentTarget.getAttribute("data-search-term");
          if (term) {
            this.searchQuery = term;
            this.render();
          }
        });
      });
      document.getElementById("btn-modal-voice")?.addEventListener("click", () => {
        this.startVoiceSimulation();
      });
      document.getElementById("btn-stop-voice")?.addEventListener("click", () => {
        this.isRecordingVoice = false;
        this.searchQuery = "pet dard ki dawa";
        this.render();
      });
      document.querySelectorAll(".category-pill").forEach((pill) => {
        pill.addEventListener("click", (e) => {
          const cat = e.currentTarget.getAttribute("data-category-id") || "all";
          this.activeCategory = cat;
          this.render();
        });
      });
      document.querySelectorAll('[data-action="select-potency"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const prodId = e.currentTarget.getAttribute("data-product-id");
          const pot = e.currentTarget.getAttribute("data-potency");
          if (prodId && pot) {
            this.selectedPotencyMap[prodId] = pot;
            this.render();
          }
        });
      });
      document.querySelectorAll('[data-action="open-pdp"]').forEach((el) => {
        el.addEventListener("click", (e) => {
          const prodId = e.currentTarget.getAttribute("data-product-id");
          if (prodId) {
            const product = this.products.find((p) => p.id === prodId);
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
      document.getElementById("btn-close-pdp")?.addEventListener("click", () => {
        this.isPdpModalOpen = false;
        this.render();
      });
      document.querySelectorAll('[data-action="pdp-change-potency"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const pot = e.currentTarget.getAttribute("data-potency");
          if (pot && this.selectedPdpProduct) {
            this.selectedPdpPotency = pot;
            this.selectedPotencyMap[this.selectedPdpProduct.id] = pot;
            this.render();
          }
        });
      });
      document.querySelectorAll('[data-action="select-seller-offer"]').forEach((row) => {
        row.addEventListener("click", (e) => {
          const offerId = e.currentTarget.getAttribute("data-offer-id");
          if (offerId) {
            this.selectedPdpOfferId = offerId;
            this.render();
          }
        });
      });
      document.querySelectorAll('[data-action="quick-add"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const prodId = e.currentTarget.getAttribute("data-product-id");
          if (prodId) {
            const product = this.products.find((p) => p.id === prodId);
            if (product) {
              const pot = this.selectedPotencyMap[product.id] || product.defaultPotency;
              const offer = product.sellerOffers[0];
              this.addToCart(product, pot, offer);
            }
          }
        });
      });
      document.getElementById("btn-pdp-add-to-cart")?.addEventListener("click", () => {
        if (this.selectedPdpProduct) {
          const offer = this.selectedPdpProduct.sellerOffers.find((o) => o.id === this.selectedPdpOfferId) || this.selectedPdpProduct.sellerOffers[0];
          this.addToCart(this.selectedPdpProduct, this.selectedPdpPotency, offer);
          this.isPdpModalOpen = false;
          this.isCartOpen = true;
          this.render();
        }
      });
      document.querySelectorAll("[data-reorder-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const prodId = e.currentTarget.getAttribute("data-reorder-id");
          const prod = this.products.find((p) => p.id === prodId);
          if (prod) {
            this.addToCart(prod, prod.defaultPotency, prod.sellerOffers[0]);
            this.showToast(`1-Tap Refill added: ${prod.name}`);
          }
        });
      });
      document.getElementById("btn-open-cart")?.addEventListener("click", () => {
        this.isCartOpen = true;
        this.render();
      });
      document.getElementById("btn-close-cart")?.addEventListener("click", () => {
        this.isCartOpen = false;
        this.render();
      });
      document.getElementById("btn-cart-browse")?.addEventListener("click", () => {
        this.isCartOpen = false;
        this.render();
      });
      document.querySelectorAll('[data-action="cart-increase"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const idx = parseInt(e.currentTarget.getAttribute("data-index") || "0", 10);
          if (this.cart[idx]) {
            this.cart[idx].quantity += 1;
            this.saveCart();
            this.render();
          }
        });
      });
      document.querySelectorAll('[data-action="cart-decrease"]').forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const idx = parseInt(e.currentTarget.getAttribute("data-index") || "0", 10);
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
      document.getElementById("btn-inline-upload-rx")?.addEventListener("click", () => {
        this.isPrescriptionUploaded = true;
        this.showToast("Prescription verified by Pharmacist on duty (Lic DL-20B). Attached to order.");
        this.render();
      });
      document.getElementById("btn-submit-idempotent-order")?.addEventListener("click", () => {
        const idemKey = `idem-key-${Date.now()}`;
        this.showToast(`Locking stock with Idempotency Key: ${idemKey.slice(0, 16)}...`);
        setTimeout(() => {
          const subtotal = this.cart.reduce((a, b) => a + b.selectedOffer.price * b.quantity, 0);
          const newOrder = {
            orderId: `1GOLI-${Math.floor(1e4 + Math.random() * 9e4)}`,
            idempotencyKey: idemKey,
            createdAt: "Just now",
            items: [...this.cart],
            totalMrp: this.cart.reduce((a, b) => a + b.product.mrp * b.quantity, 0),
            totalDiscount: 60,
            subtotal,
            deliveryFee: 0,
            finalTotal: subtotal,
            deliveryAddress: {
              name: this.healthProfile.name,
              phone: "+91 98765 43210",
              pincode: this.currentPincode,
              addressLine: "Flat 4B, Green Park Towers",
              city: "New Delhi",
              state: "Delhi"
            },
            deliveryEstimate: "Today in 2 Hours",
            carrierPartner: "Hyperlocal 1goli Courier",
            paymentMode: "UPI_AUTO",
            status: "PLACED",
            isPrescriptionVerified: this.isPrescriptionUploaded,
            milestones: [
              { title: "Order Placed (Atomic Idempotent Lock)", timestamp: "Just now", completed: true, description: "Zero race-condition, verified inventory locked." },
              { title: "Registered Homeopath Batch Check", timestamp: "Pending", completed: false, description: "Pharmacist reviewing bottle seals." }
            ]
          };
          this.orders.unshift(newOrder);
          this.cart = [];
          this.saveCart();
          this.isCartOpen = false;
          this.isOrdersModalOpen = true;
          this.showToast("Payment successful! Order confirmed with zero double-charge guarantee.");
          this.render();
        }, 1e3);
      });
      document.getElementById("btn-open-doctor-consult")?.addEventListener("click", () => {
        this.isDoctorModalOpen = true;
        this.render();
      });
      document.getElementById("btn-cart-consult-doctor")?.addEventListener("click", () => {
        this.isDoctorModalOpen = true;
        this.render();
      });
      document.getElementById("btn-close-doctor-modal")?.addEventListener("click", () => {
        this.isDoctorModalOpen = false;
        this.render();
      });
      document.querySelectorAll('[data-action="book-slot"]').forEach((btn) => {
        btn.addEventListener("click", async (e) => {
          const target = e.currentTarget;
          const docId = target.getAttribute("data-doc-id") || "doc-sharma-bhms";
          const docName = target.getAttribute("data-doc-name") || "Dr. A. K. Sharma (MD Homeopathy)";
          const specialty = target.getAttribute("data-specialty") || "Classical Homeopathy & Chronic Care";
          const time = target.getAttribute("data-time") || "Now";
          this.showToast(`Connecting live encrypted WebRTC video room with ${docName}...`);
          try {
            const bookRes = await fetch("/api/v1/teleconsult/book", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                doctor_id: docId,
                doctor_name: docName,
                consultation_type: "VIDEO",
                patient_name: this.healthProfile.name || "Abhishek Chaturvedi"
              })
            });
            const bookData = await bookRes.json();
            const bookingId = bookData.booking_id || `book-${Date.now()}`;
            const roomId = bookData.room_id || `1goli-room-${Math.floor(1e3 + Math.random() * 9e3)}`;
            this.activeTeleconsultSession = {
              room_id: roomId,
              booking_id: bookingId,
              doctor_id: docId,
              doctor_name: docName,
              specialty,
              patient_name: this.healthProfile.name || "Abhishek Chaturvedi",
              call_status: "LIVE",
              duration_seconds: 14,
              prescription: {
                prescription_id: `rx-${Date.now().toString().slice(-6)}`,
                diagnosis: "Acute Joint Strain & Musculoskeletal Inflammation with Tenderness",
                items: [
                  { product_id: "prod-arnica", name: "Arnica Montana 200CH", brand: "Dr. Willmar Schwabe", potency: "200CH", dosage: "4 pills morning and night before meals", price: 108, mrp: 140 },
                  { product_id: "prod-rhus-tox", name: "Rhus Toxicodendron 30CH", brand: "SBL Certified", potency: "30CH", dosage: "4 pills 3 times daily after food", price: 115, mrp: 150 }
                ],
                total_inr: 223,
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
                  timerEl.innerHTML = `<span style="width:8px; height:8px; border-radius:50%; background:#EF4444; animation:pulse 1s infinite;"></span> ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
                }
              }
            }, 1e3);
            this.render();
          } catch (err) {
            this.showToast("Could not initialize teleconsult video channel.");
          }
        });
      });
      document.getElementById("btn-end-teleconsult")?.addEventListener("click", () => {
        if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
        this.activeTeleconsultSession = null;
        this.isDoctorModalOpen = false;
        this.showToast("Teleconsultation concluded.");
        this.render();
      });
      document.getElementById("btn-end-call-red")?.addEventListener("click", () => {
        if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
        this.activeTeleconsultSession = null;
        this.isDoctorModalOpen = false;
        this.showToast("Call ended.");
        this.render();
      });
      document.getElementById("btn-teleconsult-add-rx-cart")?.addEventListener("click", async () => {
        if (this.activeTeleconsultSession?.prescription) {
          const rx = this.activeTeleconsultSession.prescription;
          for (const it of rx.items) {
            let prod = this.products.find((p) => p.id === it.product_id);
            if (!prod) {
              prod = {
                id: it.product_id,
                name: it.name,
                brand: it.brand,
                category: "dilutions",
                description: "Prescribed homeopathic remedy",
                availablePotencies: [it.potency],
                defaultPotency: it.potency,
                mrp: it.mrp,
                bestPrice: it.price,
                image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300",
                requiresPrescription: false,
                indications: ["Prescribed by Doctor"],
                sellerOffers: [{
                  id: `offer-${it.product_id}`,
                  sellerId: "seller-bareilly-dn",
                  sellerName: "DN Homoeo Global Hub",
                  sellerRating: 4.9,
                  price: it.price,
                  stock: 50,
                  deliverySpeed: "Express 24h",
                  batchExpiry: "06/2029",
                  isDefaultWin: true
                }]
              };
            }
            const offer = prod.sellerOffers[0] || {
              id: `offer-${it.product_id}`,
              sellerId: "seller-bareilly-dn",
              sellerName: "DN Homoeo Global Hub",
              sellerRating: 4.9,
              price: it.price,
              stock: 50,
              deliverySpeed: "Express 24h",
              batchExpiry: "06/2029",
              isDefaultWin: true
            };
            this.addToCart(prod, it.potency, offer);
          }
          this.isPrescriptionUploaded = true;
          if (this.teleconsultTimerInterval) clearInterval(this.teleconsultTimerInterval);
          this.activeTeleconsultSession = null;
          this.isDoctorModalOpen = false;
          this.isCartOpen = true;
          this.showToast("\u2705 Certified remedies added to cart! Prescription attached with DL-20B pharmacist seal.");
          this.render();
        }
      });
      document.getElementById("btn-open-wa")?.addEventListener("click", () => {
        this.isWaModalOpen = true;
        this.render();
      });
      document.getElementById("footer-btn-wa")?.addEventListener("click", (e) => {
        e.preventDefault();
        this.isWaModalOpen = true;
        this.render();
      });
      document.getElementById("btn-close-wa-modal")?.addEventListener("click", () => {
        this.isWaModalOpen = false;
        this.render();
      });
      document.getElementById("btn-wa-quick-reorder")?.addEventListener("click", async () => {
        const userText = "Repeat last month Arnica 30 bottle";
        this.waMessages.push({ from: "user", text: userText, time: "Just now" });
        this.render();
        try {
          const res = await fetch("/api/v1/whatsapp/webhook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              object: "whatsapp_business_account",
              entry: [{
                changes: [{
                  value: {
                    messages: [{
                      from: "919876543210",
                      id: `wamid.HBgM${Date.now()}`,
                      text: { body: userText },
                      type: "text"
                    }],
                    contacts: [{ profile: { name: "Abhishek Chaturvedi" }, wa_id: "919876543210" }]
                  }
                }]
              }]
            })
          });
          const data = await res.json();
          const reply = data.events?.[0]?.response_text || "Order confirmed via 1goli WhatsApp Gateway!";
          this.waMessages.push({ from: "bot", text: reply, time: "Just now" });
        } catch (e) {
          this.waMessages.push({ from: "bot", text: "\u2705 Arnica Montana 30CH (Schwabe 30ml) order confirm ho gaya hai! Delivery address: Flat 4B, Green Park. Total: \u20B9108. UPI Link: 1goli@icici", time: "Just now" });
        }
        this.render();
      });
      document.getElementById("btn-wa-quick-symptom")?.addEventListener("click", async () => {
        const userText = "\u092A\u0947\u091F \u0926\u0930\u094D\u0926 \u0914\u0930 \u0917\u0948\u0938 \u0915\u0940 \u0926\u0935\u093E \u092D\u0947\u091C\u094B";
        this.waMessages.push({ from: "user", text: userText, time: "Just now" });
        this.render();
        try {
          const res = await fetch("/api/v1/whatsapp/webhook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              object: "whatsapp_business_account",
              entry: [{
                changes: [{
                  value: {
                    messages: [{
                      from: "919876543210",
                      id: `wamid.HBgM${Date.now()}`,
                      text: { body: userText },
                      type: "text"
                    }],
                    contacts: [{ profile: { name: "Abhishek Chaturvedi" }, wa_id: "919876543210" }]
                  }
                }]
              }]
            })
          });
          const data = await res.json();
          const reply = data.events?.[0]?.response_text || "\u{1FA7A} Nux Vomica 200CH sabse upyogi hai.";
          this.waMessages.push({ from: "bot", text: reply, time: "Just now" });
        } catch (e) {
          this.waMessages.push({ from: "bot", text: "\u{1FA7A} Nux Vomica 200CH (Dr. Reckeweg) sabse upyogi hai. Price: \u20B9155 (18% off). Kya 2-ghante mein deliver karein?", time: "Just now" });
        }
        this.render();
      });
      document.getElementById("btn-wa-send")?.addEventListener("click", async () => {
        const input = document.getElementById("wa-custom-input");
        if (input && input.value.trim()) {
          const userText = input.value.trim();
          this.waMessages.push({ from: "user", text: userText, time: "Just now" });
          input.value = "";
          this.render();
          try {
            const res = await fetch("/api/v1/whatsapp/webhook", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                object: "whatsapp_business_account",
                entry: [{
                  changes: [{
                    value: {
                      messages: [{
                        from: "919876543210",
                        id: `wamid.HBgM${Date.now()}`,
                        text: { body: userText },
                        type: "text"
                      }],
                      contacts: [{ profile: { name: "Abhishek Chaturvedi" }, wa_id: "919876543210" }]
                    }
                  }]
                }]
              })
            });
            const data = await res.json();
            const reply = data.events?.[0]?.response_text || "Welcome to 1goli WhatsApp Pharmacy.";
            this.waMessages.push({ from: "bot", text: reply, time: "Just now" });
          } catch (e) {
            this.waMessages.push({ from: "bot", text: `Message "${userText}" received. Searching matching authentic formulations...`, time: "Just now" });
          }
          this.render();
        }
      });
      document.getElementById("btn-open-health-profile")?.addEventListener("click", () => {
        this.isProfileModalOpen = true;
        this.render();
      });
      document.getElementById("btn-close-profile-modal")?.addEventListener("click", () => {
        this.isProfileModalOpen = false;
        this.render();
      });
      document.getElementById("btn-save-profile")?.addEventListener("click", () => {
        this.showToast("Health profile & explainable AI preferences updated.");
        this.isProfileModalOpen = false;
        this.render();
      });
      document.getElementById("btn-open-orders")?.addEventListener("click", () => {
        this.isOrdersModalOpen = true;
        this.render();
      });
      document.getElementById("btn-close-orders-modal")?.addEventListener("click", () => {
        this.isOrdersModalOpen = false;
        this.render();
      });
      document.getElementById("btn-reorder-past-order")?.addEventListener("click", () => {
        if (this.orders.length > 0) {
          for (const it of this.orders[0].items) {
            this.addToCart(it.product, it.selectedPotency, it.selectedOffer);
          }
          this.isOrdersModalOpen = false;
          this.isCartOpen = true;
          this.showToast("Past order items loaded into cart with 1-tap.");
          this.render();
        }
      });
      document.getElementById("btn-open-agent-api")?.addEventListener("click", () => {
        this.isAgentApiOpen = true;
        this.render();
      });
      document.getElementById("footer-btn-agent")?.addEventListener("click", (e) => {
        e.preventDefault();
        this.isAgentApiOpen = true;
        this.render();
      });
      document.getElementById("btn-close-agent-api")?.addEventListener("click", () => {
        this.isAgentApiOpen = false;
        this.render();
      });
      document.querySelectorAll(".btn-one-tap-reorder").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const prodId = e.currentTarget.getAttribute("data-reorder-id");
          const prod = this.products.find((p) => p.id === prodId);
          if (prod) {
            const offer = prod.sellerOffers[0];
            this.addToCart(prod, prod.defaultPotency, offer);
            this.isCartOpen = true;
            this.showToast(`1-Tap Refill loaded into cart: ${prod.name}`);
            this.render();
          }
        });
      });
      document.getElementById("btn-open-seller-central")?.addEventListener("click", () => {
        this.isSellerCentralOpen = true;
        this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
      });
      document.getElementById("sc-close-btn")?.addEventListener("click", () => {
        this.isSellerCentralOpen = false;
        this.render();
      });
      document.getElementById("sc-seller-select")?.addEventListener("change", (e) => {
        const newSellerId = e.target.value;
        this.fetchSellerCentralData(newSellerId);
      });
      document.querySelectorAll(".sc-tab-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const tab = e.currentTarget.getAttribute("data-tab");
          if (tab) {
            this.sellerCentralState.activeTab = tab;
            this.render();
          }
        });
      });
      document.getElementById("sc-inv-search-input")?.addEventListener("input", (e) => {
        this.sellerCentralState.inventorySearchQuery = e.target.value;
        this.render();
        const newInput = document.getElementById("sc-inv-search-input");
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(newInput.value.length, newInput.value.length);
        }
      });
      document.querySelectorAll(".sc-inv-filter-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const f = e.currentTarget.getAttribute("data-filter");
          if (f) {
            this.sellerCentralState.inventoryFilter = f;
            this.render();
          }
        });
      });
      document.querySelectorAll(".sc-inv-stock-input").forEach((input) => {
        input.addEventListener("change", (e) => {
          const target = e.target;
          const sku = target.getAttribute("data-sku");
          const newStock = parseInt(target.value, 10);
          if (sku && !isNaN(newStock)) {
            if (!this.sellerCentralState.dirtyInventory) this.sellerCentralState.dirtyInventory = {};
            const existing = this.sellerCentralState.dirtyInventory[sku] || {
              stock: newStock,
              price: this.sellerCentralState.inventoryData.find((i) => i.product_id === sku)?.price || 100
            };
            existing.stock = newStock;
            this.sellerCentralState.dirtyInventory[sku] = existing;
            this.render();
          }
        });
      });
      document.querySelectorAll(".sc-inv-price-input").forEach((input) => {
        input.addEventListener("change", (e) => {
          const target = e.target;
          const sku = target.getAttribute("data-sku");
          const newPrice = parseFloat(target.value);
          if (sku && !isNaN(newPrice)) {
            if (!this.sellerCentralState.dirtyInventory) this.sellerCentralState.dirtyInventory = {};
            const existing = this.sellerCentralState.dirtyInventory[sku] || {
              stock: this.sellerCentralState.inventoryData.find((i) => i.product_id === sku)?.stock || 10,
              price: newPrice
            };
            existing.price = newPrice;
            this.sellerCentralState.dirtyInventory[sku] = existing;
            this.render();
          }
        });
      });
      document.querySelectorAll(".sc-inv-save-row-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const sku = e.currentTarget.getAttribute("data-sku");
          if (sku) {
            const dirty = this.sellerCentralState.dirtyInventory?.[sku];
            const cur = this.sellerCentralState.inventoryData.find((i) => i.product_id === sku);
            const stock = dirty ? dirty.stock : cur ? cur.stock : 10;
            const price = dirty ? dirty.price : cur ? cur.price : 100;
            this.updateSingleInventorySku(sku, stock, price);
          }
        });
      });
      document.querySelectorAll("#sc-inv-save-all-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.commitAllDirtyInventory();
        });
      });
      document.getElementById("sc-toggle-bulk-json-btn")?.addEventListener("click", () => {
        const container = document.getElementById("sc-bulk-json-container");
        if (container) {
          container.style.display = container.style.display === "none" ? "block" : "none";
        }
      });
      document.querySelectorAll(".sc-orders-filter-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const f = e.currentTarget.getAttribute("data-filter");
          if (f) {
            this.sellerCentralState.ordersFilter = f;
            this.render();
          }
        });
      });
      document.querySelectorAll(".sc-order-expand-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const orderId = e.currentTarget.getAttribute("data-id");
          if (orderId) {
            this.sellerCentralState.expandedOrderId = this.sellerCentralState.expandedOrderId === orderId ? null : orderId;
            this.render();
          }
        });
      });
      document.querySelectorAll(".sc-order-status-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const orderId = e.currentTarget.getAttribute("data-id");
          const status = e.currentTarget.getAttribute("data-status");
          if (orderId && status) {
            this.updateSellerOrderStatus(orderId, status);
          }
        });
      });
      document.getElementById("sc-create-coupon-btn")?.addEventListener("click", () => {
        const formBox = document.getElementById("sc-coupon-form-box");
        if (formBox) formBox.style.display = formBox.style.display === "none" ? "block" : "none";
      });
      document.getElementById("sc-cancel-coupon-btn")?.addEventListener("click", () => {
        const formBox = document.getElementById("sc-coupon-form-box");
        if (formBox) formBox.style.display = "none";
      });
      document.getElementById("sc-submit-coupon-btn")?.addEventListener("click", async () => {
        const codeInput = document.getElementById("coupon-input-code");
        const discountInput = document.getElementById("coupon-input-discount");
        const minInput = document.getElementById("coupon-input-min");
        const budgetInput = document.getElementById("coupon-input-budget");
        if (!codeInput || !codeInput.value.trim()) {
          this.showToast("Please enter a valid coupon code");
          return;
        }
        try {
          const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/coupons`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              code: codeInput.value.trim(),
              discount_type: "PERCENTAGE",
              discount_value: parseFloat(discountInput.value || "10"),
              min_order_amount: parseFloat(minInput.value || "200"),
              budget_cap: parseFloat(budgetInput.value || "5000")
            })
          });
          const data = await res.json();
          if (res.ok) {
            this.showToast(`Coupon '${data.code}' published successfully!`);
            this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
          } else {
            this.showToast(`Error: ${data.detail || "Failed to create coupon"}`);
          }
        } catch (e) {
          this.showToast("Failed to connect to coupon service");
        }
      });
      document.querySelectorAll(".sc-toggle-coupon-btn").forEach((btn) => {
        btn.addEventListener("click", async (e) => {
          const cid = e.currentTarget.getAttribute("data-id");
          const isActive = e.currentTarget.getAttribute("data-active") === "true";
          if (cid) {
            try {
              await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/coupons/${cid}/toggle`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ is_active: !isActive })
              });
              this.showToast(`Coupon status updated to ${!isActive ? "ACTIVE" : "PAUSED"}`);
              this.fetchSellerCentralData(this.sellerCentralState.activeSellerId);
            } catch (e2) {
              this.showToast("Failed to toggle coupon status");
            }
          }
        });
      });
      document.getElementById("sc-open-ticket-btn")?.addEventListener("click", () => {
        const box = document.getElementById("sc-ticket-form-box");
        if (box) box.style.display = box.style.display === "none" ? "block" : "none";
      });
      document.getElementById("sc-cancel-ticket-btn")?.addEventListener("click", () => {
        const box = document.getElementById("sc-ticket-form-box");
        if (box) box.style.display = "none";
      });
      document.getElementById("sc-submit-ticket-btn")?.addEventListener("click", async () => {
        const subjectInput = document.getElementById("ticket-input-subject");
        const catInput = document.getElementById("ticket-input-category");
        const priInput = document.getElementById("ticket-input-priority");
        const msgInput = document.getElementById("ticket-input-msg");
        if (!subjectInput || !subjectInput.value.trim()) {
          this.showToast("Please enter a case subject");
          return;
        }
        try {
          const res = await fetch(`/api/v1/seller/${this.sellerCentralState.activeSellerId}/support/tickets`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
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
          this.showToast("Failed to open support case");
        }
      });
      document.querySelectorAll(".sc-read-article-btn").forEach((btn) => {
        btn.addEventListener("click", async (e) => {
          const slug = e.currentTarget.getAttribute("data-slug");
          if (slug) {
            try {
              const res = await fetch(`/api/v1/seller/university/articles/${slug}`);
              const art = await res.json();
              alert(`\u{1F4D6} ${art.title}

Category: ${art.category}
Author: ${art.created_by}

${art.content_markdown}`);
            } catch (err) {
              this.showToast("Failed to load article");
            }
          }
        });
      });
      document.getElementById("sc-bulk-submit-btn")?.addEventListener("click", () => {
        const textarea = document.getElementById("sc-bulk-json-input");
        if (textarea) {
          try {
            const items = JSON.parse(textarea.value);
            this.executeBulkInventoryUpload(items);
          } catch (e) {
            this.showToast("Invalid JSON format in bulk upload textarea");
          }
        }
      });
      document.getElementById("sc-bulk-test-fail-btn")?.addEventListener("click", () => {
        const testFailureBatch = [
          { product_id: "prod-arnica", stock: 50, price: 104, mrp: 140 },
          { product_id: "prod-INVALID-SYNTHETIC-SKU", stock: 20, price: 80, mrp: 100 }
        ];
        this.executeBulkInventoryUpload(testFailureBatch);
      });
      document.querySelectorAll(".sc-approve-return-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const returnId = e.currentTarget.getAttribute("data-id");
          const action = e.currentTarget.getAttribute("data-action");
          const condition = e.currentTarget.getAttribute("data-condition");
          if (returnId && action && condition) {
            this.executeReturnInspection(returnId, action, condition);
          }
        });
      });
      document.querySelectorAll(".sc-reject-return-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const returnId = e.currentTarget.getAttribute("data-id");
          const action = e.currentTarget.getAttribute("data-action");
          if (returnId && action) {
            this.executeReturnInspection(returnId, action, "TAMPERED");
          }
        });
      });
      document.getElementById("btn-open-super-admin")?.addEventListener("click", () => {
        this.isSuperAdminOpen = true;
        this.fetchSuperAdminData();
      });
      document.getElementById("btn-close-super-admin")?.addEventListener("click", () => {
        this.isSuperAdminOpen = false;
        this.render();
      });
      document.getElementById("select-language")?.addEventListener("change", (e) => {
        this.currentLang = e.target.value;
        this.showToast(`Language switched to ${e.target.selectedOptions[0].text}`);
        this.render();
      });
      document.getElementById("btn-pincode-picker")?.addEventListener("click", () => {
        const pin = prompt("Enter your 6-digit delivery pincode:", this.currentPincode);
        if (pin && pin.length === 6) {
          this.currentPincode = pin;
          this.showToast(`Delivery SLA recalculated for Pincode ${pin}`);
          this.render();
        }
      });
      document.getElementById("btn-brand-home")?.addEventListener("click", (e) => {
        e.preventDefault();
        this.activeCategory = "all";
        this.searchQuery = "";
        this.render();
      });
    }
    addToCart(product, potency, offer) {
      const existing = this.cart.find(
        (c) => c.product.id === product.id && c.selectedPotency === potency && c.selectedOffer.id === offer.id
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
      this.showToast(`Added ${product.name} (${potency}) from ${offer.sellerName.split(" ")[0]}`);
      this.render();
    }
    startVoiceSimulation() {
      this.isRecordingVoice = true;
      this.voiceTranscript = "Listening... \u092C\u094B\u0932\u094B (\u092A\u0947\u091F \u0926\u0930\u094D\u0926, \u0906\u0930\u094D\u0928\u093F\u0915\u093E 200, \u092F\u093E \u0917\u0932\u093E \u0916\u0930\u093E\u092C)...";
      this.render();
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        try {
          const recognition = new SpeechRec();
          recognition.lang = "hi-IN";
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;
          recognition.onresult = async (event) => {
            const speechResult = event.results[0][0].transcript;
            this.voiceTranscript = `Recognized: "${speechResult}"`;
            this.render();
            try {
              const res = await fetch("/api/v1/search/voice", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ transcript_text: speechResult, language_code: "hi-IN" })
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
        }
      }
      this._fallbackVoiceSearch();
    }
    async _fallbackVoiceSearch() {
      setTimeout(async () => {
        if (this.isRecordingVoice) {
          try {
            const res = await fetch("/api/v1/search/voice", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ transcript_text: "\u092A\u0947\u091F \u0926\u0930\u094D\u0926 \u0914\u0930 \u0917\u0948\u0938 \u0915\u0940 \u0926\u0935\u093E", language_code: "hi-IN" })
            });
            const data = await res.json();
            this.voiceTranscript = `Recognized: "${data.transcription}" (Symptoms: ${data.extracted_symptoms?.join(", ")})`;
            this.render();
            setTimeout(() => {
              this.isRecordingVoice = false;
              this.searchQuery = "\u092A\u0947\u091F \u0926\u0930\u094D\u0926 \u0914\u0930 \u0917\u0948\u0938 \u0915\u0940 \u0926\u0935\u093E";
              this.render();
            }, 1e3);
          } catch (e) {
            this.isRecordingVoice = false;
            this.searchQuery = "pet dard";
            this.render();
          }
        }
      }, 1200);
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      const app = new OneGoliApp();
      app.render();
    });
  } else {
    const app = new OneGoliApp();
    app.render();
  }
})();
