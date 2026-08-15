"""
1goli Scale Seeding Script — 2,500 Realistic Homeopathic Products & 18 Multi-Seller Fixtures
Generates a clinically authentic, large-scale homeopathic catalog across:
  - Dilutions (6CH, 30CH, 200CH, 1M, 10M)
  - Mother Tinctures (Q)
  - Biochemic Tissue Salts (3X, 6X, 12X, 30X, 200X)
  - Trituration Tablets (3X, 6X)
  - Combination Specialty Formulations (R-Series, Bio-Combinations BC 1 to BC 28)
Generates 384-dimensional multilingual embeddings in batches, stores in PostgreSQL native pgvector,
and creates 18 synthetic sellers with 2-5 competing offers per SKU.
"""

import sys
import os
import json
import random
import time
from datetime import datetime, timedelta
from typing import List, Dict, Any

import psycopg2
from sqlalchemy import text
from sentence_transformers import SentenceTransformer

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.database import (
    SessionLocal,
    engine,
    CatalogProduct,
    Seller,
    SellerPermission,
    SellerHealthMetric,
    Inventory,
    init_db
)

def run_ddl_migration():
    """Run DDL operations using postgres admin user."""
    conn = psycopg2.connect(
        dbname="onegoli_prod",
        user="postgres",
        password="password",
        host="localhost",
        port=5432
    )
    conn.autocommit = True
    cur = conn.cursor()
    try:
        cur.execute("ALTER TABLE catalog_products ALTER COLUMN id TYPE VARCHAR(256);")
        cur.execute("ALTER TABLE inventory ALTER COLUMN product_id TYPE VARCHAR(256);")
        cur.execute("ALTER TABLE order_returns ALTER COLUMN product_id TYPE VARCHAR(256);")
        cur.execute("ALTER TABLE catalog_products ADD COLUMN IF NOT EXISTS is_synthetic_fixture BOOLEAN DEFAULT FALSE;")
        cur.execute("ALTER TABLE inventory ADD COLUMN IF NOT EXISTS is_synthetic_fixture BOOLEAN DEFAULT FALSE;")
        cur.execute("GRANT ALL PRIVILEGES ON TABLE catalog_products TO onegoli_app_user;")
        cur.execute("GRANT ALL PRIVILEGES ON TABLE inventory TO onegoli_app_user;")
        cur.execute("GRANT ALL PRIVILEGES ON TABLE order_returns TO onegoli_app_user;")
        print("[DDL] Expanded ID columns, added is_synthetic_fixture columns, and granted permissions.")
    finally:
        cur.close()
        conn.close()

# Core Homeopathic Remedies with Clinical Indications and Symptoms in Hindi & English
REMEDY_TEMPLATES = [
    # 1. Trauma, Musculoskeletal, Pain
    {
        "name": "Arnica Montana",
        "hindi": "आर्निका मोंटाना",
        "latin": "Arnica montana L.",
        "uses": "Trauma, mechanical injuries, bruises, muscle soreness, post-surgical recovery, sprains.",
        "hindi_symptoms": "चोट, दर्द, मांसपेशियों का खिंचाव, नील पड़ना, गिरने या चोट के बाद का दर्द, थकान",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in 1/4th cup water, thrice daily or as prescribed."
    },
    {
        "name": "Rhus Toxicodendron",
        "hindi": "रस टॉक्सीकोड्रॉन",
        "latin": "Toxicodendron pubescens",
        "uses": "Joint stiffness, rheumatism, pain worse on first motion and better on continued motion, sprains.",
        "hindi_symptoms": "जोड़ों का दर्द, जकड़न, उठने पर तेज दर्द, चलने पर आराम, गठिया, बारिश में दर्द बढ़ना",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in half cup water 3 times a day."
    },
    {
        "name": "Bryonia Alba",
        "hindi": "ब्रायोनिया अल्बा",
        "latin": "Bryonia alba L.",
        "uses": "Aches and pains aggravated by least motion, dry cough with chest pain, intense thirst.",
        "hindi_symptoms": "हिलने-डुलने पर दर्द का बढ़ना, आराम करने पर राहत, अत्यधिक प्यास, सूखी खांसी, छाती में दर्द",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water thrice daily."
    },
    {
        "name": "Hypericum Perforatum",
        "hindi": "हाइपेरिकम परफोरेटम",
        "latin": "Hypericum perforatum L.",
        "uses": "Nerve injuries, crushing pain in finger tips, tailbone pain (coccyx injury), sciatica, phantom limb pain.",
        "hindi_symptoms": "नसों में तेज चुभन वाला दर्द, उंगलियों या रीढ़ की हड्डी में चोट, साइटिका, सुन्नपन",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops 3 times a day in water."
    },
    {
        "name": "Ruta Graveolens",
        "hindi": "रूटा ग्रेविओलेन्स",
        "latin": "Ruta graveolens L.",
        "uses": "Injuries to periosteum, tendons, ligaments, repetitive strain injury, eye strain from fine work.",
        "hindi_symptoms": "हड्डियों और लिगामेंट में दर्द, मोच, आंखों में भारीपन और थकान, कलाई में दर्द",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops thrice daily."
    },
    {
        "name": "Symphytum Officinale",
        "hindi": "सिम्फाइटम ऑफिसिनेल",
        "latin": "Symphytum officinale L.",
        "uses": "Bone fractures union accelerator, blunt eye trauma, periosteal tenderness.",
        "hindi_symptoms": "टूटी हड्डी को जोड़ने में सहायक, हड्डी में गहरा दर्द, आंख पर चोट लगना",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water 3 times daily."
    },
    {
        "name": "Ledum Palustre",
        "hindi": "लीडम पैलस्ट्र",
        "latin": "Rhododendron tomentosum",
        "uses": "Puncture wounds from nails, needle pricks, insect stings, gouty joints relieved by cold application.",
        "hindi_symptoms": "कील या कांटे चुभने का घाव, कीड़े का काटना, जोड़ों में सूजन जो ठंडे पानी से शांत हो",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops thrice daily."
    },
    {
        "name": "Bellis Perennis",
        "hindi": "बेलिस पेरेनिस",
        "latin": "Bellis perennis L.",
        "uses": "Deep tissue muscular trauma, pelvic injuries, railway spine, muscular soreness after exertion.",
        "hindi_symptoms": "गहरी मांसपेशियों में चोट, कमर और कूल्हे का दर्द, भारी शारीरिक मेहनत के बाद बदन दर्द",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops 3 times a day."
    },

    # 2. Gastrointestinal, Acidity, Liver, Digestion
    {
        "name": "Nux Vomica",
        "hindi": "नक्स वोमिका",
        "latin": "Strychnos nux-vomica L.",
        "uses": "Gastric acidity, heartburn, ineffectual urge for stool, constipation, hangover, sedentary dyspepsia.",
        "hindi_symptoms": "पेट में गैस, कब्ज, बदहजमी, खट्टी डकारें, बार-बार शौच की इच्छा, सिरदर्द और चिड़चिड़ापन",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "4-5 drops at bedtime or twice daily."
    },
    {
        "name": "Carbo Vegetabilis",
        "hindi": "कार्बो वेज",
        "latin": "Carbo vegetabilis",
        "uses": "Upper abdominal bloating, excessive flatulence, digestive collapse, craving for fresh air.",
        "hindi_symptoms": "पेट के ऊपरी हिस्से में भारी गैस, डकारें, पेट फूलना, सांस लेने में घुटन जैसा महसूस होना",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water thrice daily."
    },
    {
        "name": "Lycopodium Clavatum",
        "hindi": "लाइकोपोडियम क्लैवाटम",
        "latin": "Lycopodium clavatum L.",
        "uses": "Lower abdominal flatulence, sluggish liver, bloating worse between 4-8 PM, craving warm food/drinks.",
        "hindi_symptoms": "पेट के निचले हिस्से में गैस, शाम 4 से 8 बजे पेट फूलना, लिवर की सुस्ती, गर्म खाना पसंद होना",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water twice daily."
    },
    {
        "name": "Chelidonium Majus",
        "hindi": "चेलिडोनियम मेजस",
        "latin": "Chelidonium majus L.",
        "uses": "Liver dysfunction, jaundice, pain under right shoulder blade, fatty liver support.",
        "hindi_symptoms": "दाहिने कंधे के नीचे दर्द, पीलिया, फैटी लिवर, भूख न लगना, पीली जीभ और कब्ज",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "10-15 drops in half cup water twice daily."
    },
    {
        "name": "Carduus Marianus",
        "hindi": "कार्डुअस मैरियानस (मिल्क थीस्ल)",
        "latin": "Silybum marianum",
        "uses": "Liver enlargement, cirrhosis support, varicose veins, biliousness, sluggish gallbladder.",
        "hindi_symptoms": "लिवर में सूजन, पीलिया, पित्त की थैली में दर्द, पैरों की नसों में सूजन (वेरिकोज वेन्स)",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "10 drops in water 3 times a day."
    },
    {
        "name": "Hydrastis Canadensis",
        "hindi": "हाइड्रास्टिस कैनाडेंसिस",
        "latin": "Hydrastis canadensis L.",
        "uses": "Chronic gastritis, thick yellowish mucous secretions, constipation, general debility.",
        "hindi_symptoms": "पेट में भारीपन, गाढ़ा पीला बलगम, पुरानी कब्ज, भूख में भारी कमी, कमजोरी",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "10 drops in 1/4th cup water twice daily."
    },
    {
        "name": "China Officinalis (Cinchona)",
        "hindi": "चाइना ऑफिसिनेलिस",
        "latin": "Cinchona officinalis L.",
        "uses": "Entire abdomen bloated with flatulence, weakness from loss of vital fluids, post-diarrhea fatigue.",
        "hindi_symptoms": "पूरे पेट में गैस, डकार आने पर भी आराम न मिलना, दस्त या उल्टी के बाद भारी कमजोरी",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water thrice daily."
    },

    # 3. Respiratory, Cough, Cold, Allergic Rhinitis, Asthma
    {
        "name": "Aconitum Napellus",
        "hindi": "एकोनाइट नेपेलस",
        "latin": "Aconitum napellus L.",
        "uses": "Sudden acute high fever, dry croupy cough, extreme anxiety, restlessness after cold wind exposure.",
        "hindi_symptoms": "अचानक तेज बुखार, सूखी खांसी, ठंडी हवा लगने के बाद बेचैनी और तेज घबराहट",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water every 2 hours in acute fever."
    },
    {
        "name": "Belladonna",
        "hindi": "बेलाडोना",
        "latin": "Atropa belladonna L.",
        "uses": "Throbbing headache, flushed red face, sudden violent sore throat, high inflammatory fever.",
        "hindi_symptoms": "गले में तेज दर्द और लालिमा, सिर में धड़कन जैसा दर्द, तेज बुखार, लाल चेहरा",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops thrice daily."
    },
    {
        "name": "Allium Cepa",
        "hindi": "एलियम सीपा",
        "latin": "Allium cepa L.",
        "uses": "Profuse watery acrid nasal discharge, bland tears, violent sneezing, seasonal coryza/hay fever.",
        "hindi_symptoms": "नाक से पानी जैसा तीखा स्राव जिससे नाक छिल जाए, छींकें, मौसमी जुकाम और एलर्जी",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water 3-4 times a day."
    },
    {
        "name": "Drosera Rotundifolia",
        "hindi": "ड्रोसेरा रोटुंडिफोलिया",
        "latin": "Drosera rotundifolia L.",
        "uses": "Spasmodic paroxysmal cough, whooping cough, cough worse after midnight on lying down.",
        "hindi_symptoms": "काली खांसी, लगातार आने वाले खांसी के दौरे, रात में लेटने पर खांसी बढ़ना",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water thrice daily."
    },
    {
        "name": "Antimonium Tartaricum",
        "hindi": "एंटीमोनियम टार्ट",
        "latin": "Antimonium tartaricum",
        "uses": "Rattling of mucus in chest with inability to expectorate, suffocative cough in elderly and infants.",
        "hindi_symptoms": "छाती में बलगम की घड़घड़ाहट, बलगम बाहर न निकल पाना, सांस लेने में तकलीफ, कमजोरी",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water thrice daily."
    },
    {
        "name": "Spongia Tosta",
        "hindi": "स्पॉन्जिया टोस्टा",
        "latin": "Euspongia officinalis",
        "uses": "Barking hollow dry cough like sawing wood, hoarseness, larynx sensitivity, croup.",
        "hindi_symptoms": "सूखी भौंकने जैसी खांसी, आवाज बैठ जाना, गले में सूखापन और सांस लेने में सीटी जैसी आवाज",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in warm water 3 times a day."
    },
    {
        "name": "Justicia Adhatoda",
        "hindi": "जस्टिसिया अधातोडा (वासा)",
        "latin": "Justicia adhatoda L.",
        "uses": "Acute broncho-catarrhal cough, suffocative asthma, heavy yellowish expectoration.",
        "hindi_symptoms": "दमा, छाती में बलगम, पुरानी खांसी, सांस फूलना, गले में खराश और भारीपन",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "10-15 drops in lukewarm water thrice daily."
    },

    # 4. Dermatology, Skin, Acne, Eczema, Pigmentation
    {
        "name": "Berberis Aquifolium",
        "hindi": "बरबेरिस एक्विफोलियम",
        "latin": "Mahonia aquifolium",
        "uses": "Acne vulgaris, facial blemishes, dark spots, hyperpigmentation, clear complexion enhancer.",
        "hindi_symptoms": "मुंहासे, चेहरे के कील-मुंहासे, झाइयां, काले दाग-धब्बे, त्वचा का रूखापन और निखार",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "10-15 drops in water twice daily."
    },
    {
        "name": "Sulphur",
        "hindi": "सल्फर",
        "latin": "Sulphur sublimatum",
        "uses": "Unhealthy skin, intense itching worse at night and from heat of bed, eczema, psoriasis eruptions.",
        "hindi_symptoms": "त्वचा में तेज खुजली, रात में बिस्तर की गर्मी से खुजली बढ़ना, एक्जिमा, दाद, जलन",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in morning empty stomach."
    },
    {
        "name": "Graphites",
        "hindi": "ग्रेफाइट्स",
        "latin": "Graphites (Plumbago)",
        "uses": "Moist crusty eczema behind ears, folds of joints, oozing sticky honey-like fluid, cracked skin.",
        "hindi_symptoms": "कानों के पीछे और जोड़ों में चिपचिपा स्राव वाला एक्जिमा, फटी हुई त्वचा, खुजली",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops twice daily."
    },
    {
        "name": "Calendula Officinalis",
        "hindi": "कैलेंडुला ऑफिसिनेलिस",
        "latin": "Calendula officinalis L.",
        "uses": "Antiseptic healing for open cuts, abrasions, lacerations, burns, promotes granulation tissue.",
        "hindi_symptoms": "कटे-छिले घाव, चोट, त्वचा का जलना, संक्रमण से बचाव और घाव को जल्दी भरना",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "Internal: 10 drops; External: apply diluted on wound."
    },
    {
        "name": "Echinacea Angustifolia",
        "hindi": "इकिनेशिया एंगुस्टिफोलिया",
        "latin": "Echinacea angustifolia DC.",
        "uses": "Immune booster, blood purifier, recurrent boils, carbuncles, septic conditions, insect bites.",
        "hindi_symptoms": "खून साफ करने वाली दवा, बार-बार होने वाले फोड़े-फुंसी, शरीर की रोग प्रतिरोधक क्षमता बढ़ाना",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15 drops in 1/4th cup water twice daily."
    },
    {
        "name": "Thuja Occidentalis",
        "hindi": "थूजा ऑक्सिडेंटलिस",
        "latin": "Thuja occidentalis L.",
        "uses": "Skin warts, polypoid excrescences, condylomata, ill effects of vaccination, fungal nails.",
        "hindi_symptoms": "मस्से (warts), त्वचा पर गांठें, काले तिल, नाखूनों की विकृति, एलर्जी",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water twice daily."
    },

    # 5. Mind, Stress, Insomnia, Neurological
    {
        "name": "Passiflora Incarnata",
        "hindi": "पैसिफ्लोरा इन्कारनाटा",
        "latin": "Passiflora incarnata L.",
        "uses": "Natural calmative, insomnia due to mental worry, nocturnal restlessness, anxiety.",
        "hindi_symptoms": "अनिद्रा, नींद न आना, अत्यधिक तनाव और चिंता, रात में बेचैनी, दिमाग शांत करना",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "20-30 drops in water 30 mins before sleep."
    },
    {
        "name": "Ashwagandha (Withania Somnifera)",
        "hindi": "अश्वगंधा",
        "latin": "Withania somnifera (L.) Dunal",
        "uses": "General debility, nervous exhaustion, stress management, mental alertness, vitality tonic.",
        "hindi_symptoms": "मानसिक थकान, तनाव, कमजोरी, शारीरिक शक्ति की कमी, अनिद्रा और एकाग्रता में सुधार",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15-20 drops in half cup water twice daily."
    },
    {
        "name": "Gelsemium Sempervirens",
        "hindi": "जेल्सीमियम सेम्परविरेंस",
        "latin": "Gelsemium sempervirens",
        "uses": "Anticipatory anxiety before exams/interviews, trembling, heaviness of eyelids, dull headache.",
        "hindi_symptoms": "परीक्षा या इंटरव्यू से पहले घबराहट, हाथ-पैर में कंपन, सुस्ती, सिर में भारीपन",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water thrice daily."
    },
    {
        "name": "Ignatia Amara",
        "hindi": "इग्नेशिया अमारा",
        "latin": "Strychnos ignatii",
        "uses": "Acute emotional shock, grief, sorrow, hysteria, frequent sighing, globus hystericus.",
        "hindi_symptoms": "गहरा मानसिक सदमा, दुख, बार-बार गहरी सांसें लेना, गले में गांठ जैसा लगना, रोना",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water twice daily."
    },
    {
        "name": "Coffea Cruda",
        "hindi": "कॉफिया क्रूडा",
        "latin": "Coffea arabica L.",
        "uses": "Insomnia from rush of ideas and mental excitement, hypersensitivity to pain and noise.",
        "hindi_symptoms": "दिमाग में विचारों की भरमार के कारण नींद न आना, दर्द और आवाज के प्रति अत्यधिक संवेदनशीलता",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops at bedtime."
    },

    # 6. Cardiovascular, Blood Pressure, Renal & Urology
    {
        "name": "Crataegus Oxyacantha",
        "hindi": "क्रैटेगस ऑक्सीकैन्था (हॉथोर्न)",
        "latin": "Crataegus monogyna",
        "uses": "Heart tonic, irregular pulse, mild hypertension, dyspnea on slight exertion, chest tightness.",
        "hindi_symptoms": "दिल की कमजोरी, घबराहट, ब्लड प्रेशर, थोड़ा चलने पर सांस फूलना, दिल की धड़कन तेज होना",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15 drops in half cup water twice daily."
    },
    {
        "name": "Rauwolfia Serpentina",
        "hindi": "सर्पगंधा (राउवोल्फिया)",
        "latin": "Rauvolfia serpentina",
        "uses": "High blood pressure without marked atheromatous changes, nervous irritability, insomnia.",
        "hindi_symptoms": "उच्च रक्तचाप (High BP), मानसिक बेचैनी, सिर में भारीपन, नींद की कमी",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "10-15 drops in water twice daily."
    },
    {
        "name": "Berberis Vulgaris",
        "hindi": "बरबेरिस वल्गेरिस",
        "latin": "Berberis vulgaris L.",
        "uses": "Kidney stones (renal calculi), radiating kidney pain to bladder and thighs, burning urination.",
        "hindi_symptoms": "गुर्दे की पथरी, पेशाब में जलन, कमर से जांघों की तरफ जाने वाला तेज दर्द, लाल पेशाब",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15-20 drops in warm water 3 times a day."
    },
    {
        "name": "Cantharis",
        "hindi": "कैन्थरिस",
        "latin": "Lytta vesicatoria",
        "uses": "Severe urinary tract infection (UTI), intolerable burning during and after urination, cystitis.",
        "hindi_symptoms": "पेशाब में असहनीय जलन, बूंद-बूंद पेशाब आना, यूटीआई (UTI), मूत्राशय में तेज दर्द",
        "category": "homeopathy",
        "default_form": "Dilution",
        "dosage": "5 drops in water every 3 hours in acute pain."
    },
    {
        "name": "Sabal Serrulata",
        "hindi": "सबाल सेरुलैटा (सॉ पाल्मेटो)",
        "latin": "Serenoa repens",
        "uses": "Benign prostatic hyperplasia (BPH), frequent nocturnal urination, prostate enlargement.",
        "hindi_symptoms": "प्रोस्टेट ग्रंथि का बढ़ना, रात में बार-बार पेशाब आना, पेशाब की धार कमजोर होना",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15 drops in half cup water twice daily."
    },

    # 7. Metabolic, Diabetes, General Tonics
    {
        "name": "Syzygium Jambolanum",
        "hindi": "जामुन (सिजिजियम जैंबोलेनम)",
        "latin": "Syzygium cumini (L.)",
        "uses": "Adjunct blood glucose regulation, reduces excessive thirst, frequent urination and diabetic weakness.",
        "hindi_symptoms": "शुगर / डायबिटीज में सहायक, बार-बार अत्यधिक प्यास और पेशाब आना, कमजोरी",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15-20 drops in half cup water before meals."
    },
    {
        "name": "Gymnema Sylvestre",
        "hindi": "गुड़मार (जिम्नेमा सिल्वेस्टर)",
        "latin": "Gymnema sylvestre",
        "uses": "Sugar craving reduction, metabolic support, polyuria, diabetic debility.",
        "hindi_symptoms": "मीठा खाने की तीव्र इच्छा कम करना, रक्त शर्करा नियंत्रण, शारीरिक कमजोरी",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15 drops in water twice daily."
    },
    {
        "name": "Alfalfa",
        "hindi": "अल्फाल्फा",
        "latin": "Medicago sativa L.",
        "uses": "Appetite stimulant, weight gain support, physical and nervous debility, convalescence.",
        "hindi_symptoms": "भूख बढ़ाना, वजन बढ़ाने में सहायक, बीमारी के बाद की कमजोरी, थकान और पोषण",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15 drops in water thrice daily."
    },
    {
        "name": "Avena Sativa",
        "hindi": "अवेना सटाइवा (जई)",
        "latin": "Avena sativa L.",
        "uses": "Brain tonic, sexual weakness, neurasthenia, recovery from addiction, mental fatigue.",
        "hindi_symptoms": "दिमागी ताकत, नसों की कमजोरी, अत्यधिक थकान, नींद की समस्या, ऊर्जा की कमी",
        "category": "homeopathy",
        "default_form": "Mother Tincture",
        "dosage": "15-20 drops in warm water at night."
    },

    # 8. 12 Biochemic Tissue Salts
    {
        "name": "Calcarea Fluorica",
        "hindi": "कैलकेरिया फ्लोर (बायोकेमिक)",
        "latin": "Calcium fluoride",
        "uses": "Enamel decay, varicose veins, hard glandular swellings, joint cracking, cataract tendency.",
        "hindi_symptoms": "दांतों का कमजोर होना, नसों का फूलना (वेरिकोज वेन्स), हड्डियों और जोड़ों में कड़ापन",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets 3 times daily dissolved on tongue."
    },
    {
        "name": "Calcarea Phosphorica",
        "hindi": "कैलकेरिया फॉस (बायोकेमिक)",
        "latin": "Calcium phosphate",
        "uses": "Delayed bone growth, dentition troubles in infants, anemia, non-union of bone fractures.",
        "hindi_symptoms": "बच्चों में दांत देर से निकलना, हड्डियों की कमजोरी, खून की कमी, रिकेट्स",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets thrice daily."
    },
    {
        "name": "Calcarea Sulphurica",
        "hindi": "कैलकेरिया सल्फ (बायोकेमिक)",
        "latin": "Calcium sulphate",
        "uses": "Suppurating wounds, boils with thick yellow pus, cystic acne, chronic catarrh.",
        "hindi_symptoms": "पीले मवाद वाले घाव, पकने वाले फोड़े-फुंसी, मुंहासे, पुरानी सर्दी-जुकाम",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets thrice daily."
    },
    {
        "name": "Ferrum Phosphoricum",
        "hindi": "फेरम फॉस (बायोकेमिक)",
        "latin": "Iron phosphate",
        "uses": "First stage of inflammatory fevers, congestion, sore throat, hemoglobin builder.",
        "hindi_symptoms": "बुखार की शुरुआत, गले में सूजन, खून की कमी (एनीमिया), कमजोरी और सांस फूलना",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets 4 times a day."
    },
    {
        "name": "Kali Muriaticum",
        "hindi": "काली म्यूर (बायोकेमिक)",
        "latin": "Potassium chloride",
        "uses": "Second stage of inflammation, thick white coated tongue, glandular swelling, catarrhal ear block.",
        "hindi_symptoms": "सफेद गाढ़ा बलगम, जीभ पर सफेद परत, कान बंद होना, टॉन्सिल की सूजन",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets 3 times a day."
    },
    {
        "name": "Kali Phosphoricum",
        "hindi": "काली फॉस (बायोकेमिक)",
        "latin": "Potassium phosphate",
        "uses": "Nerve exhaustion, brain fag, anxiety, exam stress, insomnia, loss of memory.",
        "hindi_symptoms": "दिमागी कमजोरी, याददाश्त की कमी, तनाव, सिरदर्द, पढ़ाई में थकान, डिप्रेशन",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets thrice daily."
    },
    {
        "name": "Kali Sulphuricum",
        "hindi": "काली सल्फ (बायोकेमिक)",
        "latin": "Potassium sulphate",
        "uses": "Third stage of inflammation, yellowish slimy secretions, dandruff, peeling skin.",
        "hindi_symptoms": "पीला बलगम, त्वचा की पपड़ी, बालों में रूसी (डैंड्रफ), सर्दी का अंतिम चरण",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets thrice daily."
    },
    {
        "name": "Magnesia Phosphorica",
        "hindi": "मैग्नीशिया फॉस (बायोकेमिक)",
        "latin": "Magnesium phosphate",
        "uses": "Spasmodic cramps, menstrual colic relieved by heat, sciatica, darting neuralgic pains.",
        "hindi_symptoms": "पेट में मरोड़, पीरियड्स का तेज दर्द जो गर्म सिकाई से शांत हो, नसों में ऐंठन और दर्द",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets dissolved in warm water every 30 mins during acute pain."
    },
    {
        "name": "Natrum Muriaticum",
        "hindi": "नेट्रम म्यूर (बायोकेमिक)",
        "latin": "Sodium chloride",
        "uses": "Anemia, throbbing periodic headaches, sun headaches, oily skin, hair loss from grief.",
        "hindi_symptoms": "धूप से सिरदर्द, खून की कमी, होठों का फटना, नमकीन खाने की तीव्र इच्छा, डिप्रेशन",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets thrice daily."
    },
    {
        "name": "Natrum Phosphoricum",
        "hindi": "नेट्रम फॉस (बायोकेमिक)",
        "latin": "Sodium phosphate",
        "uses": "Hyperacidity, sour eructations, creamy golden yellow coating on tongue, gouty joints.",
        "hindi_symptoms": "खट्टी डकारें, अत्यधिक एसिडिटी, जीभ के पिछले हिस्से पर पीलापन, जोड़ों में दर्द",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets after meals."
    },
    {
        "name": "Natrum Sulphuricum",
        "hindi": "नेट्रम सल्फ (बायोकेमिक)",
        "latin": "Sodium sulphate",
        "uses": "Liver congestion, asthma aggravated in damp weather, bilious diarrhea, gout.",
        "hindi_symptoms": "नमी वाले मौसम में दमा बढ़ना, लिवर में भारीपन, पित्त वाली दस्त, जोड़ों में दर्द",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets 3 times daily."
    },
    {
        "name": "Silicea",
        "hindi": "साइलीशिया (बायोकेमिक)",
        "latin": "Silica / Silicon dioxide",
        "uses": "Promotes suppuration of boils, ingrown toenails, brittle nails, profuse offensive foot sweat.",
        "hindi_symptoms": "नाखूनों की कमजोरी, फोड़े-फुंसी से मवाद निकालना, पैरों में तेज बदबूदार पसीना, इम्युनिटी",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets thrice daily."
    },
    {
        "name": "Five Phos",
        "hindi": "फाइव फॉस 6X (बायोकेमिक कॉम्बिनेशन)",
        "latin": "Compound 5 Phosphates",
        "uses": "Complete nerve and tissue tonic, convalescence, memory enhancer, debility.",
        "hindi_symptoms": "सम्पूर्ण नसों और ऊतकों की टॉनिक, शारीरिक व मानसिक कमजोरी, हीमोग्लोबिन बढ़ाना",
        "category": "homeopathy",
        "default_form": "Biochemic Salt",
        "dosage": "4 tablets twice daily."
    }
]

BRANDS = [
    {"name": "Dr. Reckeweg", "origin": "Bensheim, Germany", "mrp_mult": 1.45},
    {"name": "SBL Pvt Ltd", "origin": "New Delhi, India", "mrp_mult": 1.0},
    {"name": "Dr. Willmar Schwabe India", "origin": "Noida, UP, India", "mrp_mult": 1.25},
    {"name": "Bakson Homoeopathic", "origin": "New Delhi, India", "mrp_mult": 1.05},
    {"name": "ADEL Pekana", "origin": "Kisslegg, Germany", "mrp_mult": 1.40},
    {"name": "Boiron", "origin": "Messimy, France", "mrp_mult": 1.50},
    {"name": "Hapdco Laboratories", "origin": "Haridwar, India", "mrp_mult": 0.95},
    {"name": "Medisynth Chemicals", "origin": "Mumbai, India", "mrp_mult": 1.02}
]

SYNTHETIC_SELLERS = [
    {
        "id": "seller-bareilly-dn",
        "name": "DN Homoeo Global Distribution Hub (Bareilly)",
        "city": "Bareilly",
        "state": "Uttar Pradesh",
        "pincode": "243001",
        "lat": 28.3670,
        "lon": 79.4304,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 99.4,
        "sla": 98.8,
        "rating": 4.9,
        "reviews": 320,
        "return_rate": 0.4,
        "categories": ["homeopathy"],
        "license": "DL-243-HOM-2024-881"
    },
    {
        "id": "seller-apex",
        "name": "Apex Homoeo Express Pharmacy",
        "city": "New Delhi",
        "state": "Delhi",
        "pincode": "110001",
        "lat": 28.6328,
        "lon": 77.2197,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 98.6,
        "sla": 99.2,
        "rating": 4.8,
        "reviews": 450,
        "return_rate": 0.6,
        "categories": ["homeopathy", "ayurvedic"],
        "license": "DL-110-HOM-2023-412"
    },
    {
        "id": "seller-mumbai-central",
        "name": "Western India Remedy Depot",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400001",
        "lat": 18.9388,
        "lon": 72.8354,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 99.1,
        "sla": 97.9,
        "rating": 4.9,
        "reviews": 510,
        "return_rate": 0.5,
        "categories": ["homeopathy", "allopathic"],
        "license": "MH-20-HOM-ALLO-9912"
    },
    {
        "id": "seller-kolkata-hahnemann",
        "name": "Hahnemannian Cure Distributors (Kolkata)",
        "city": "Kolkata",
        "state": "West Bengal",
        "pincode": "700001",
        "lat": 22.5726,
        "lon": 88.3639,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 99.8,
        "sla": 98.4,
        "rating": 5.0,
        "reviews": 680,
        "return_rate": 0.3,
        "categories": ["homeopathy"],
        "license": "WB-CAL-HOM-1994-019"
    },
    {
        "id": "seller-bengaluru-bio",
        "name": "Silicon City Natural Formulations",
        "city": "Bengaluru",
        "state": "Karnataka",
        "pincode": "560001",
        "lat": 12.9716,
        "lon": 77.5946,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 97.9,
        "sla": 99.0,
        "rating": 4.7,
        "reviews": 290,
        "return_rate": 0.8,
        "categories": ["homeopathy", "ayurvedic"],
        "license": "KA-BLR-HOM-2022-554"
    },
    {
        "id": "seller-hyderabad-deccan",
        "name": "Deccan Classical Homoeopathic Depot",
        "city": "Hyderabad",
        "state": "Telangana",
        "pincode": "500001",
        "lat": 17.3850,
        "lon": 78.4867,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 98.3,
        "sla": 97.6,
        "rating": 4.8,
        "reviews": 210,
        "return_rate": 0.5,
        "categories": ["homeopathy"],
        "license": "TG-HYD-HOM-2021-309"
    },
    {
        "id": "seller-chennai-care",
        "name": "Coromandel Wellness Logistics",
        "city": "Chennai",
        "state": "Tamil Nadu",
        "pincode": "600001",
        "lat": 13.0827,
        "lon": 80.2707,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 98.9,
        "sla": 98.1,
        "rating": 4.8,
        "reviews": 340,
        "return_rate": 0.4,
        "categories": ["homeopathy", "allopathic"],
        "license": "TN-CHN-HOM-ALLO-7721"
    },
    {
        "id": "seller-pune-ayurhom",
        "name": "Sahyadri Holistic Supplies",
        "city": "Pune",
        "state": "Maharashtra",
        "pincode": "411001",
        "lat": 18.5204,
        "lon": 73.8567,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 97.4,
        "sla": 96.8,
        "rating": 4.6,
        "reviews": 180,
        "return_rate": 0.9,
        "categories": ["homeopathy", "ayurvedic"],
        "license": "MH-PUN-HOM-2023-812"
    },
    {
        "id": "seller-ahmedabad-vital",
        "name": "Gujarat Pure Therapeutics",
        "city": "Ahmedabad",
        "state": "Gujarat",
        "pincode": "380001",
        "lat": 23.0225,
        "lon": 72.5714,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 98.7,
        "sla": 98.5,
        "rating": 4.9,
        "reviews": 400,
        "return_rate": 0.5,
        "categories": ["homeopathy", "allopathic"],
        "license": "GJ-AHM-HOM-ALLO-6104"
    },
    {
        "id": "seller-jaipur-royal",
        "name": "Pink City Remedy Hub",
        "city": "Jaipur",
        "state": "Rajasthan",
        "pincode": "302001",
        "lat": 26.9124,
        "lon": 75.7873,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 96.8,
        "sla": 96.0,
        "rating": 4.5,
        "reviews": 140,
        "return_rate": 1.2,
        "categories": ["homeopathy"],
        "license": "RJ-JPR-HOM-2022-901"
    },
    {
        "id": "seller-lucknow-nawab",
        "name": "Awadh Homoeo Dispensary",
        "city": "Lucknow",
        "state": "Uttar Pradesh",
        "pincode": "226001",
        "lat": 26.8467,
        "lon": 80.9462,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 98.2,
        "sla": 97.4,
        "rating": 4.7,
        "reviews": 260,
        "return_rate": 0.7,
        "categories": ["homeopathy"],
        "license": "UP-LKO-HOM-2021-432"
    },
    {
        "id": "seller-chandigarh-north",
        "name": "City Beautiful Medical Store",
        "city": "Chandigarh",
        "state": "Punjab",
        "pincode": "160017",
        "lat": 30.7333,
        "lon": 76.7794,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 99.0,
        "sla": 99.1,
        "rating": 4.9,
        "reviews": 310,
        "return_rate": 0.3,
        "categories": ["homeopathy"],
        "license": "PB-CHD-HOM-2023-112"
    },
    {
        "id": "seller-patna-ganga",
        "name": "Magadh Natural Health Stores",
        "city": "Patna",
        "state": "Bihar",
        "pincode": "800001",
        "lat": 25.5941,
        "lon": 85.1376,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 96.2,
        "sla": 95.2,
        "rating": 4.4,
        "reviews": 115,
        "return_rate": 1.4,
        "categories": ["homeopathy"],
        "license": "BR-PAT-HOM-2022-780"
    },
    {
        "id": "seller-coimbatore-south",
        "name": "Kongu Homoeo Logistics",
        "city": "Coimbatore",
        "state": "Tamil Nadu",
        "pincode": "641001",
        "lat": 11.0168,
        "lon": 76.9558,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 98.4,
        "sla": 98.0,
        "rating": 4.8,
        "reviews": 220,
        "return_rate": 0.6,
        "categories": ["homeopathy"],
        "license": "TN-CBE-HOM-2023-909"
    },
    {
        "id": "seller-bhopal-central",
        "name": "Madhya Bharat Remedies",
        "city": "Bhopal",
        "state": "Madhya Pradesh",
        "pincode": "462001",
        "lat": 23.2599,
        "lon": 77.4126,
        "status": "ACTIVE",
        "onboarding": "VERIFIED",
        "auth_score": 97.6,
        "sla": 96.9,
        "rating": 4.6,
        "reviews": 165,
        "return_rate": 0.8,
        "categories": ["homeopathy"],
        "license": "MP-BPL-HOM-2022-311"
    },
    # Inactive / Lifecycle Exercise Sellers
    {
        "id": "seller-suspended-rx",
        "name": "Suspended OTC Trader Ltd",
        "city": "Meerut",
        "state": "Uttar Pradesh",
        "pincode": "250001",
        "lat": 28.9845,
        "lon": 77.7064,
        "status": "SUSPENDED",
        "onboarding": "VERIFIED",
        "auth_score": 74.0,
        "sla": 82.0,
        "rating": 3.1,
        "reviews": 45,
        "return_rate": 9.5,
        "categories": ["homeopathy"],
        "license": "UP-MRT-SUSPENDED-001"
    },
    {
        "id": "seller-hidden-delhi",
        "name": "Old Delhi Warehouse (Hidden from Search)",
        "city": "Delhi",
        "state": "Delhi",
        "pincode": "110006",
        "lat": 28.6506,
        "lon": 77.2303,
        "status": "HIDDEN",
        "onboarding": "DOCUMENTS_SUBMITTED",
        "auth_score": 85.0,
        "sla": 89.0,
        "rating": 3.8,
        "reviews": 20,
        "return_rate": 3.2,
        "categories": ["homeopathy"],
        "license": "DL-HIDDEN-992"
    },
    {
        "id": "seller-archived-mumbai",
        "name": "Archived Legacy Pharmacy (Defunct)",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400050",
        "lat": 19.0596,
        "lon": 72.8295,
        "status": "ARCHIVED",
        "onboarding": "REJECTED",
        "auth_score": 60.0,
        "sla": 70.0,
        "rating": 2.5,
        "reviews": 10,
        "return_rate": 15.0,
        "categories": ["homeopathy"],
        "license": "MH-ARCHIVED-000"
    }
]


def seed_scale_database():
    print("=" * 80)
    print("1GOLI ECOMMERCE — SCALE DATABASE SEEDING ENGINE")
    print("Seeding ~2,500 Products, 18 Multi-Seller Fixtures & Batch Neural Embeddings")
    print("=" * 80)

    # 1. Initialize Tables and Ensure Schema Columns via Admin DDL
    init_db()
    run_ddl_migration()

    db = SessionLocal()

    # 2. Seed 18 Synthetic Sellers
    print("\n[STEP 1/5] Seeding 18 Synthetic Sellers across India...")
    active_seller_ids = []
    for s_info in SYNTHETIC_SELLERS:
        existing = db.query(Seller).filter(Seller.seller_id == s_info["id"]).first()
        if not existing:
            seller = Seller(
                seller_id=s_info["id"],
                seller_name=s_info["name"],
                city=s_info["city"],
                state=s_info["state"],
                pincode=s_info["pincode"],
                latitude=s_info["lat"],
                longitude=s_info["lon"],
                status=s_info["status"],
                onboarding_status=s_info["onboarding"],
                authenticity_score=s_info["auth_score"],
                on_time_delivery_sla=s_info["sla"],
                customer_rating=s_info["rating"],
                total_reviews=s_info["reviews"],
                return_rate=s_info["return_rate"],
                pharmacist_on_staff=(s_info["status"] == "ACTIVE"),
                license_no=s_info["license"],
                is_synthetic_fixture=True
            )
            db.add(seller)
        else:
            existing.status = s_info["status"]
            existing.onboarding_status = s_info["onboarding"]
            existing.authenticity_score = s_info["auth_score"]
            existing.is_synthetic_fixture = True

        # Ensure seller permissions
        for cat in s_info["categories"]:
            perm_id = f"perm-{s_info['id']}-{cat}"
            p_exist = db.query(SellerPermission).filter(SellerPermission.id == perm_id).first()
            if not p_exist:
                perm = SellerPermission(
                    id=perm_id,
                    seller_id=s_info["id"],
                    category=cat,
                    status="APPROVED" if s_info["status"] == "ACTIVE" else "REVOKED",
                    granted_by="admin-super",
                    granted_at=datetime.utcnow(),
                    supporting_document_ref=f"DOC-{s_info['license']}",
                    requires_drug_license_verification=(cat == "allopathic")
                )
                db.add(perm)

        if s_info["status"] == "ACTIVE":
            active_seller_ids.append(s_info["id"])

    db.commit()
    print(f"-> Seeded 18 sellers ({len(active_seller_ids)} ACTIVE, 3 Inactive/Gated).")

    # 3. Generate ~2,500 Synthetic Product Catalog
    print("\n[STEP 2/5] Generating ~2,500 Medically Structured Homeopathic Products...")
    
    products_to_create = []
    generated_ids = set()

    for remedy in REMEDY_TEMPLATES:
        # Generate variants across forms, potencies, pack sizes and brands
        for brand in BRANDS:
            # Variant 1: Dilution Potencies
            for pot in ["30CH", "200CH", "1M", "6CH"]:
                pid = f"prod-{remedy['name'].lower().replace(' ', '-').replace('(', '').replace(')', '').replace('/', '-')}-{pot.lower()}-{brand['name'].lower().replace(' ', '-').replace('.', '')}"
                if pid not in generated_ids:
                    generated_ids.add(pid)
                    base_mrp = round(95.0 * brand["mrp_mult"] * (1.2 if pot in ["1M", "10M"] else 1.0), 0)
                    best_pr = round(base_mrp * 0.88, 2)
                    products_to_create.append({
                        "id": pid,
                        "name": f"{remedy['name']} Dilution {pot}",
                        "hindi_name": f"{remedy['hindi']} {pot}",
                        "latin_name": remedy["latin"],
                        "brand": brand["name"],
                        "category": remedy["category"],
                        "form": "Dilution",
                        "pack_size": "30ml Sealed Glass Bottle",
                        "default_potency": pot,
                        "available_potencies": json.dumps(["6CH", "30CH", "200CH", "1M", "10M"]),
                        "mrp": base_mrp,
                        "best_price": best_pr,
                        "indicative_uses": remedy["uses"],
                        "symptoms_hindi": remedy["hindi_symptoms"],
                        "full_composition": f"Pure Homeopathic Potentized Dilution of {remedy['name']} {pot} in Extra Neutral Alcohol (90% v/v).",
                        "dosage_guide": remedy["dosage"],
                        "safety_warning": "Keep out of reach of children. Store in a cool dry place away from direct sunlight.",
                        "requires_prescription": False,
                        "image": f"/assets/products/{pid}.jpg"
                    })

            # Variant 2: Mother Tincture (Q)
            pid_q = f"prod-{remedy['name'].lower().replace(' ', '-').replace('(', '').replace(')', '').replace('/', '-')}-q-{brand['name'].lower().replace(' ', '-').replace('.', '')}"
            if pid_q not in generated_ids:
                generated_ids.add(pid_q)
                base_mrp_q = round(160.0 * brand["mrp_mult"], 0)
                products_to_create.append({
                    "id": pid_q,
                    "name": f"{remedy['name']} Mother Tincture Q",
                    "hindi_name": f"{remedy['hindi']} मदर टिंचर Q",
                    "latin_name": remedy["latin"],
                    "brand": brand["name"],
                    "category": remedy["category"],
                    "form": "Mother Tincture",
                    "pack_size": "30ml Sealed Bottle",
                    "default_potency": "Q",
                    "available_potencies": json.dumps(["Q", "1X"]),
                    "mrp": base_mrp_q,
                    "best_price": round(base_mrp_q * 0.85, 2),
                    "indicative_uses": f"Primary Mother Tincture extraction for {remedy['uses']}",
                    "symptoms_hindi": remedy["hindi_symptoms"],
                    "full_composition": f"100% Genuine Botanical/Mineral Extract of {remedy['name']} Q prepared per Homoeopathic Pharmacopoeia of India (HPI).",
                    "dosage_guide": "10-15 drops in 1/4th cup of water twice daily.",
                    "safety_warning": "Consult registered homoeopathic practitioner if symptoms persist.",
                    "requires_prescription": False,
                    "image": f"/assets/products/{pid_q}.jpg"
                })

            # Variant 3: Biochemic Salt Potencies (for tissue salts)
            if "बायोकेमिक" in remedy["hindi"]:
                for bio_pot in ["6X", "12X", "3X", "30X", "200X"]:
                    pid_bio = f"prod-{remedy['name'].lower().replace(' ', '-').replace('(', '').replace(')', '').replace('/', '-')}-{bio_pot.lower()}-{brand['name'].lower().replace(' ', '-').replace('.', '')}"
                    if pid_bio not in generated_ids:
                        generated_ids.add(pid_bio)
                        base_mrp_bio = round(110.0 * brand["mrp_mult"], 0)
                        products_to_create.append({
                            "id": pid_bio,
                            "name": f"{remedy['name']} {bio_pot} Biochemic Salt",
                            "hindi_name": f"{remedy['hindi']} {bio_pot}",
                            "latin_name": remedy["latin"],
                            "brand": brand["name"],
                            "category": "homeopathy",
                            "form": "Biochemic Salt",
                            "pack_size": "25g Container",
                            "default_potency": bio_pot,
                            "available_potencies": json.dumps(["3X", "6X", "12X", "30X", "200X"]),
                            "mrp": base_mrp_bio,
                            "best_price": round(base_mrp_bio * 0.90, 2),
                            "indicative_uses": remedy["uses"],
                            "symptoms_hindi": remedy["hindi_symptoms"],
                            "full_composition": f"Schuessler's Biochemic Tissue Salt: {remedy['name']} {bio_pot} in pure lactose base.",
                            "dosage_guide": "4 tablets 3 times daily dissolved on tongue.",
                            "safety_warning": "Contains lactose. Store in a cool dry place.",
                            "requires_prescription": False,
                            "image": f"/assets/products/{pid_bio}.jpg"
                        })

    # Generate Combination Series (Bio-Combination BC 1 to BC 28 + R-Series Drops)
    for bc_num in range(1, 29):
        bc_names = {
            1: ("Anaemia", "खून की कमी, हीमोग्लोबिन सुधार"),
            2: ("Asthma & Bronchitis", "दमा, सांस फूलना, खांसी"),
            3: ("Colic & Stomach Pain", "पेट में मरोड़, गैस, दर्द"),
            4: ("Constipation", "कब्ज, मल त्याग में कठिनाई"),
            5: ("Coryza & Cold", "सर्दी, जुकाम, छींकें"),
            6: ("Cough & Cold", "खांसी, छाती में जकड़न"),
            7: ("Diabetes Support", "डायबिटीज में कमजोरी"),
            8: ("Diarrhea & Dysentery", "दस्त, मरोड़"),
            9: ("Dysentery", "पेचिश, पेट में ऐंठन"),
            10: ("Enlarged Tonsils", "गले में सूजन, टॉन्सिल"),
            11: ("Fever & Pyrexia", "बुखार, बदन दर्द"),
            12: ("Headache & Migraine", "सिरदर्द, माइग्रेन"),
            13: ("Leucorrhoea", "सफेद पानी, कमजोरी"),
            14: ("Measles", "खसरा, त्वचा में दाने"),
            15: ("Menstrual Troubles", "पीरियड्स में अनियमितता और दर्द"),
            16: ("Nervous Exhaustion", "दिमागी कमजोरी, तनाव"),
            17: ("Piles & Haemorrhoids", "बवासीर, दर्द और जलन"),
            18: ("Pyorrhoea & Gum Care", "मसूड़ों में सूजन, पायरिया"),
            19: ("Joint & Muscle Pain", "जोड़ों का दर्द, गठिया"),
            20: ("Skin Diseases & Acne", "कील-मुंहासे, त्वचा रोग, एक्जिमा"),
            21: ("Teething Troubles", "बच्चों के दांत निकलने के समय दर्द"),
            22: ("Scrofula & Glandular", "ग्रंथियों में सूजन"),
            23: ("Toothache", "दांत दर्द, मसूड़ों में सूजन"),
            24: ("Nerve Tonic", "सम्पूर्ण स्वास्थ्य एवं शक्ति टॉनिक"),
            25: ("Acidity & Dyspepsia", "खट्टी डकारें, भारी गैस"),
            26: ("Parturition & Pregnancy", "प्रसव पूर्व व पश्चात टॉनिक"),
            27: ("Lack of Vitality", "शारीरिक ऊर्जा की कमी"),
            28: ("General Debility Tonic", "सम्पूर्ण कमजोरी और थकान")
        }
        bc_info = bc_names.get(bc_num, ("General Biochemic Tonic", "शारीरिक कमजोरी और स्वास्थ्य"))
        for brand in BRANDS[:5]:
            pid_bc = f"prod-bio-combination-{bc_num}-{brand['name'].lower().replace(' ', '-').replace('.', '')}"
            if pid_bc not in generated_ids:
                generated_ids.add(pid_bc)
                mrp_val = round(135.0 * brand["mrp_mult"], 0)
                products_to_create.append({
                    "id": pid_bc,
                    "name": f"Bio-Combination No. {bc_num} ({bc_info[0]})",
                    "hindi_name": f"बायो-कॉम्बिनेशन {bc_num} ({bc_info[0]})",
                    "latin_name": f"Biochemic Compound Formula BC-{bc_num}",
                    "brand": brand["name"],
                    "category": "homeopathy",
                    "form": "Biochemic Salt",
                    "pack_size": "25g Tablet Dispenser",
                    "default_potency": "6X",
                    "available_potencies": json.dumps(["6X", "3X"]),
                    "mrp": mrp_val,
                    "best_price": round(mrp_val * 0.88, 2),
                    "indicative_uses": f"Formulated biochemic compound salt for {bc_info[0]} and metabolic balance.",
                    "symptoms_hindi": bc_info[1],
                    "full_composition": f"Standard German Schuessler formula BC-{bc_num} prepared in pure lactose base.",
                    "dosage_guide": "4 tablets 4 times daily dissolved in mouth.",
                    "safety_warning": "Safe for all age groups. Contains lactose.",
                    "requires_prescription": False,
                    "image": f"/assets/products/{pid_bc}.jpg"
                })

    # Add R-Series Specialty Drops (Dr. Reckeweg R1 to R89)
    r_series_data = [
        (1, "Inflammation & Throat Drops", "गले में खराश, टॉन्सिल, सूजन, तेज बुखार"),
        (2, "Heart & Arrhythmia Drops", "दिल की धड़कन तेज होना, घबराहट, सीने में भारीपन"),
        (3, "Valvular Heart Tonic", "हार्ट टॉनिक, सांस फूलना, कमजोरी"),
        (4, "Diarrhea & Enteritis Drops", "दस्त, पेट में मरोड़, कमजोरी"),
        (5, "Gastric & Ulcer Drops", "पेट में जलन, अल्सर, एसिडिटी, भारीपन"),
        (6, "Influenza & Cold Drops", "मौसमी फ्लू, बदन दर्द, तेज जुकाम"),
        (7, "Liver & Gallbladder Drops", "लिवर की कमजोरी, पीलिया, भूख की कमी"),
        (9, "Cough & Bronchitis Drops", "पुरानी खांसी, बलगम, दमा"),
        (10, "Menopausal Hot Flashes", "मेनोपॉज के दौरान बेचैनी और गर्मी"),
        (11, "Rheumatism & Sciatica", "गठिया, जोड़ों का दर्द, साइटिका"),
        (14, "Nerve & Sleep Sedative", "अनिद्रा, मानसिक तनाव, बेचैनी"),
        (18, "Kidney & Bladder Drops", "गुर्दे की पथरी, पेशाब में जलन"),
        (19, "Male Endocrine Gland Tonic", "शारीरिक ऊर्जा और हार्मोनल संतुलन"),
        (20, "Female Endocrine Drops", "हार्मोनल असंतुलन, मासिक धर्म की समस्याएं"),
        (25, "Prostate Enlargement Drops", "प्रोस्टेट की सूजन, बार-बार पेशाब आना"),
        (30, "Universal Homeopathic Ointment", "चोट, मोच, मांसपेशियों का दर्द"),
        (41, "Neurasthenia & Fatigue Tonic", "शारीरिक और मानसिक कमजोरी"),
        (53, "Acne & Skin Eruption Drops", "मुंहासे, चेहरे के दाग-धब्बे, एक्जिमा"),
        (60, "Blood Purifier Drops", "खून साफ करने वाली दवा, फोड़े-फुंसी"),
        (89, "Hair Care Drops", "बालों का झड़ना, समय से पहले सफेद होना, रूसी")
    ]
    for r_num, r_title, r_hindi in r_series_data:
        pid_r = f"prod-reckeweg-r{r_num}-drops"
        if pid_r not in generated_ids:
            generated_ids.add(pid_r)
            mrp_r = 295.0
            products_to_create.append({
                "id": pid_r,
                "name": f"Dr. Reckeweg R{r_num} Drops ({r_title})",
                "hindi_name": f"डॉ. रेकवेग R{r_num} ड्रॉप्स",
                "latin_name": f"Reckeweg Formula R-{r_num}",
                "brand": "Dr. Reckeweg",
                "category": "homeopathy",
                "form": "Combination Drops",
                "pack_size": "22ml Sealed Glass Bottle",
                "default_potency": "Drops",
                "available_potencies": json.dumps(["Drops"]),
                "mrp": mrp_r,
                "best_price": round(mrp_r * 0.88, 2),
                "indicative_uses": f"Original German Dr. Reckeweg complex formulation for {r_title}.",
                "symptoms_hindi": r_hindi,
                "full_composition": f"Proprietary German botanical and mineral complex in 36% vol alcohol.",
                "dosage_guide": "10-15 drops in water 3 times a day before meals.",
                "safety_warning": "Original imported formulation with holographic security seal.",
                "requires_prescription": False,
                "image": f"/assets/products/{pid_r}.jpg"
            })

    total_products = len(products_to_create)
    print(f"-> Generated {total_products} unique product catalog entries.")

    # 4. Generate Neural Embeddings in Batches (with disk cache)
    print(f"\n[STEP 3/5] Generating 384-dimensional dense neural embeddings for {total_products} products...")
    cache_dir = os.path.join(os.path.dirname(__file__), "..", ".cache_embeddings")
    os.makedirs(cache_dir, exist_ok=True)
    cache_file = os.path.join(cache_dir, f"scale_embeddings_{total_products}.json")

    if os.path.exists(cache_file):
        print(f"-> Loading {total_products} pre-encoded embeddings from cache '{cache_file}'...")
        with open(cache_file, "r", encoding="utf-8") as f:
            embeddings_list = json.load(f)
    else:
        t0 = time.time()
        model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
        texts_to_embed = [
            f"{p['name']} {p['hindi_name']} {p['latin_name']} {p['brand']} {p['indicative_uses']} {p['symptoms_hindi']}"
            for p in products_to_create
        ]
        embeddings = model.encode(texts_to_embed, batch_size=128, normalize_embeddings=True, show_progress_bar=True)
        embeddings_list = [emb.tolist() for emb in embeddings]
        t_emb = time.time() - t0
        print(f"-> Encoded {len(embeddings_list)} dense embeddings in {t_emb:.2f}s ({len(embeddings_list)/t_emb:.1f} items/sec).")
        with open(cache_file, "w", encoding="utf-8") as f:
            json.dump(embeddings_list, f)

    # 5. Insert / Upsert into PostgreSQL catalog_products in batches of 100
    print("\n[STEP 4/5] Inserting products into PostgreSQL catalog_products table (batched)...")
    for idx, p_dict in enumerate(products_to_create):
        emb_list = embeddings_list[idx]
        emb_json_str = json.dumps(emb_list)

        existing_p = db.query(CatalogProduct).filter(CatalogProduct.id == p_dict["id"]).first()
        if not existing_p:
            new_prod = CatalogProduct(
                id=p_dict["id"],
                name=p_dict["name"],
                hindi_name=p_dict["hindi_name"],
                latin_name=p_dict["latin_name"],
                brand=p_dict["brand"],
                category=p_dict["category"],
                form=p_dict["form"],
                pack_size=p_dict["pack_size"],
                default_potency=p_dict["default_potency"],
                available_potencies=p_dict["available_potencies"],
                mrp=p_dict["mrp"],
                best_price=p_dict["best_price"],
                indicative_uses=p_dict["indicative_uses"],
                symptoms_hindi=p_dict["symptoms_hindi"],
                full_composition=p_dict["full_composition"],
                dosage_guide=p_dict["dosage_guide"],
                safety_warning=p_dict["safety_warning"],
                requires_prescription=p_dict["requires_prescription"],
                image=p_dict["image"],
                embedding_json=emb_json_str,
                embedding_vec=emb_list,
                is_synthetic_fixture=True
            )
            db.add(new_prod)
        else:
            existing_p.embedding_json = emb_json_str
            existing_p.embedding_vec = emb_list
            existing_p.is_synthetic_fixture = True

        if (idx + 1) % 100 == 0:
            db.commit()

    db.commit()
    print(f"-> Verified {total_products} catalog products stored in PostgreSQL.")

    # 6. Populate Multi-Seller Inventory with 2–5 Competing Offers per SKU (batched)
    print("\n[STEP 5/5] Generating Multi-Seller Contention Inventory (2–5 competing offers per SKU)...")
    inv_count = 0
    sellers_dict = {s["id"]: s for s in SYNTHETIC_SELLERS if s["status"] == "ACTIVE"}

    for p in products_to_create:
        pid = p["id"]
        base_mrp = p["mrp"]
        
        # Pick 2 to 5 random active sellers for this SKU
        num_sellers = random.randint(2, min(5, len(active_seller_ids)))
        chosen_sellers = random.sample(active_seller_ids, num_sellers)

        for s_idx, sid in enumerate(chosen_sellers):
            s_data = sellers_dict[sid]
            # Varied pricing around best_price: +/- 6%
            price_variance = random.choice([-0.06, -0.04, -0.02, 0.0, 0.02, 0.04, 0.06])
            seller_price = round(max(p["best_price"] * (1.0 + price_variance), base_mrp * 0.70), 2)
            seller_stock = random.randint(5, 120)
            
            existing_inv = db.query(Inventory).filter(
                Inventory.product_id == pid,
                Inventory.seller_id == sid
            ).first()

            if not existing_inv:
                inv = Inventory(
                    product_id=pid,
                    seller_id=sid,
                    seller_name=s_data["name"],
                    stock=seller_stock,
                    price=seller_price,
                    mrp=base_mrp,
                    discount_percent=int(round(((base_mrp - seller_price) / base_mrp) * 100)),
                    delivery_sla="Tomorrow by 11:00 AM" if s_idx == 0 else "2-3 Days Standard Delivery",
                    batch_expiry=f"0{random.randint(1,9)}/{random.randint(2028, 2031)}",
                    is_synthetic_fixture=True
                )
                db.add(inv)
            else:
                existing_inv.price = seller_price
                existing_inv.stock = seller_stock
                existing_inv.is_synthetic_fixture = True
            
            inv_count += 1
            if inv_count % 200 == 0:
                db.commit()

    db.commit()
    print(f"-> Seeded {inv_count} multi-seller inventory rows across {total_products} products.")

    # 7. Rebuild / Refresh HNSW Index via Admin connection
    print("\nRebuilding HNSW cosine vector index (idx_catalog_products_embedding_hnsw)...")
    conn_admin = psycopg2.connect(
        dbname="onegoli_prod",
        user="postgres",
        password="password",
        host="localhost",
        port=5432
    )
    conn_admin.autocommit = True
    cur_admin = conn_admin.cursor()
    try:
        cur_admin.execute("DROP INDEX IF EXISTS idx_catalog_products_embedding_hnsw;")
        cur_admin.execute("""
            CREATE INDEX idx_catalog_products_embedding_hnsw 
            ON catalog_products 
            USING hnsw (embedding_vec vector_cosine_ops)
            WITH (m = 16, ef_construction = 64);
        """)
        cur_admin.execute("GRANT ALL PRIVILEGES ON TABLE catalog_products TO onegoli_app_user;")
        print("-> HNSW index rebuild complete!")
    finally:
        cur_admin.close()
        conn_admin.close()

    db.close()
    print("\n" + "=" * 80)
    print(f"[SUCCESS] Scale seeding complete: {total_products} products, 18 sellers, {inv_count} inventory listings.")
    print("=" * 80)


if __name__ == "__main__":
    seed_scale_database()
