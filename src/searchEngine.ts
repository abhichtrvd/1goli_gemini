import { Product, MOCK_PRODUCTS } from './mockData';

export interface SearchResult {
  product: Product;
  relevanceScore: number;
  matchReason: string;
  highlightedPotency?: string;
}

export interface AutocompleteGroup {
  medicines: { id: string; name: string; brand: string; price: number; form: string }[];
  symptoms: { query: string; matchedCount: number; hindiMeaning: string }[];
  brands: { name: string; count: number; origin: string }[];
  doctors: { name: string; specialty: string; fee: number }[];
}

const SYMPTOM_DICTIONARY: Record<string, { remedies: string[]; hindiLabel: string; englishDescription: string }> = {
  'pet dard': {
    remedies: ['prod-nux-vomica', 'prod-r1-drops'],
    hindiLabel: 'पेट दर्द, गैस और बदहजमी',
    englishDescription: 'Stomach Ache, Gastric Spasm & Acid Indigestion'
  },
  'gas': {
    remedies: ['prod-nux-vomica'],
    hindiLabel: 'गैस और एसिडिटी',
    englishDescription: 'Acidity, Heartburn & Flatulence'
  },
  'acidity': {
    remedies: ['prod-nux-vomica'],
    hindiLabel: 'खट्टी डकार और सीने में जलन',
    englishDescription: 'Hyperacidity & Sour Eructations'
  },
  'chot': {
    remedies: ['prod-arnica', 'prod-cantharis'],
    hindiLabel: 'चोट, मोच और अंदरूनी दर्द',
    englishDescription: 'Blunt Injury, Bruises & Muscular Shock'
  },
  'dard': {
    remedies: ['prod-arnica', 'prod-rhus-tox'],
    hindiLabel: 'मांसपेशियों और जोड़ों का दर्द',
    englishDescription: 'Body Ache, Soreness & Joint Stiffness'
  },
  'moch': {
    remedies: ['prod-arnica', 'prod-rhus-tox'],
    hindiLabel: 'पैर में मोच और खिंचाव',
    englishDescription: 'Sprains, Strains & Ligament Soreness'
  },
  'gala kharab': {
    remedies: ['prod-r1-drops'],
    hindiLabel: 'गला खराब, टॉन्सिल और दर्द',
    englishDescription: 'Sore Throat, Swollen Tonsils & Pharyngitis'
  },
  'tonsils': {
    remedies: ['prod-r1-drops'],
    hindiLabel: 'टॉन्सिल्स में सूजन और निगलने में दर्द',
    englishDescription: 'Tonsillitis & Glandular Tender Neck'
  },
  'chehre ke daag': {
    remedies: ['prod-berberis-aquifolium'],
    hindiLabel: 'कील मुंहासे और चेहरे के काले दाग',
    englishDescription: 'Acne, Pimples, Blemishes & Clear Glow'
  },
  'pimples': {
    remedies: ['prod-berberis-aquifolium'],
    hindiLabel: 'मुंहासे और तैलीय त्वचा',
    englishDescription: 'Facial Acne Vulgaris & Rough Skin'
  },
  'kamzori': {
    remedies: ['prod-five-phos'],
    hindiLabel: 'शारीरिक और मानसिक कमजोरी',
    englishDescription: 'Physical Exhaustion, Fatigue & Vitality Loss'
  },
  'thakan': {
    remedies: ['prod-five-phos'],
    hindiLabel: 'दिनभर की थकान और तनाव',
    englishDescription: 'Chronic Fatigue & Brain Fog'
  },
  'jod dard': {
    remedies: ['prod-rhus-tox', 'prod-arnica'],
    hindiLabel: 'गठिया और घुटनों का दर्द',
    englishDescription: 'Rheumatic Joint Stiffness & Arthritis'
  },
  'gathiya': {
    remedies: ['prod-rhus-tox'],
    hindiLabel: 'गठिया और मौसम से बढ़ता दर्द',
    englishDescription: 'Arthritis Aggravated by Cold/Rain'
  },
  'jalan': {
    remedies: ['prod-cantharis'],
    hindiLabel: 'जलन, आग से छाले और पेशाब में जलन',
    englishDescription: 'Burns, Scalds & Burning Micturition'
  },
  'massa': {
    remedies: ['prod-thuja'],
    hindiLabel: 'मस्से और मस्सों की रोकथाम',
    englishDescription: 'Warts, Polyps & Skin Overgrowths'
  }
};

export class SemanticSearchEngine {
  private products: Product[];

  constructor(products: Product[] = MOCK_PRODUCTS) {
    this.products = products;
  }

  public search(rawQuery: string): SearchResult[] {
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      return this.products.map(p => ({
        product: p,
        relevanceScore: 1.0,
        matchReason: 'Featured remedy in your health profile'
      }));
    }

    // 1. Potency extractor (e.g. "arnica 200" or "nux vomica 30")
    let extractedPotency: string | undefined = undefined;
    const potencyMatch = q.match(/\b(q|3x|6x|12x|30|30ch|200|200ch|1m|10m)\b/i);
    let cleanedQuery = q;
    if (potencyMatch) {
      const pFound = potencyMatch[1].toUpperCase();
      extractedPotency = pFound.endsWith('CH') || pFound === 'Q' || pFound.endsWith('X') || pFound.endsWith('M')
        ? pFound 
        : `${pFound}CH`;
      cleanedQuery = q.replace(potencyMatch[0], '').trim();
    }

    const results: SearchResult[] = [];

    // 2. Check symptom dictionary match
    let matchedSymptomRemedyIds: string[] = [];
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

      // Exact name match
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

      // Symptom dictionary bonus
      if (matchedSymptomRemedyIds.includes(product.id)) {
        score += 90;
        reason = symptomReason || 'High-confidence symptom resolution';
      }

      // Typo tolerance / fuzzy matching
      if (score === 0) {
        const words = cleanedQuery.split(/\s+/);
        for (const w of words) {
          if (w.length > 2 && (nameLower.includes(w) || usesLower.includes(w) || hindiSymptoms.includes(w))) {
            score += 30;
            reason = `Fuzzy phonetic match for "${w}"`;
          }
        }
      }

      // Potency match bonus
      if (extractedPotency && product.availablePotencies.includes(extractedPotency as any)) {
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

    // Sort by relevance score descending
    results.sort((a, b) => b.relevanceScore - a.relevanceScore);
    return results;
  }

  public getAutocompleteSuggestions(query: string): AutocompleteGroup {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        medicines: this.products.slice(0, 4).map(p => ({
          id: p.id,
          name: p.name,
          brand: p.brand,
          price: p.bestPrice,
          form: p.form
        })),
        symptoms: [
          { query: 'pet dard ki dawa', matchedCount: 2, hindiMeaning: 'गैस और पेट में दर्द' },
          { query: 'chot dard & neel', matchedCount: 2, hindiMeaning: 'चोट, मोच और सूजन' },
          { query: 'gala kharab & tonsils', matchedCount: 1, hindiMeaning: 'गले में दर्द और खराश' },
          { query: 'chehre ke pimples', matchedCount: 1, hindiMeaning: 'साफ त्वचा और मुंहासे' }
        ],
        brands: [
          { name: 'Dr. Willmar Schwabe', count: 3, origin: 'Germany' },
          { name: 'Dr. Reckeweg & Co', count: 3, origin: 'Germany' },
          { name: 'SBL Sharda Boiron', count: 2, origin: 'India' }
        ],
        doctors: [
          { name: 'Dr. Ananya Sharma', specialty: 'Pediatrics & Allergies', fee: 499 },
          { name: 'Dr. Rajeshwar Banerjee', specialty: 'Arthritis & Gastric', fee: 599 }
        ]
      };
    }

    const matchedMeds = this.products
      .filter(p => p.name.toLowerCase().includes(q) || p.symptomsHindi.some(s => s.includes(q)) || p.indicativeUses.some(u => u.toLowerCase().includes(q)))
      .slice(0, 4)
      .map(p => ({
        id: p.id,
        name: p.name,
        brand: p.brand,
        price: p.bestPrice,
        form: p.form
      }));

    const matchedSymptoms: { query: string; matchedCount: number; hindiMeaning: string }[] = [];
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
        { name: 'Dr. Willmar Schwabe', count: 3, origin: 'Germany' },
        { name: 'Dr. Reckeweg & Co', count: 3, origin: 'Germany' },
        { name: 'SBL Sharda Boiron', count: 2, origin: 'India' }
      ].filter(b => b.name.toLowerCase().includes(q)),
      doctors: [
        { name: 'Dr. Ananya Sharma', specialty: 'Pediatrics & Allergies', fee: 499 },
        { name: 'Dr. Rajeshwar Banerjee', specialty: 'Arthritis & Gastric', fee: 599 }
      ].filter(d => d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q))
    };
  }
}
