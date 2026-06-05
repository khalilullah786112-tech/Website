// Enhanced state data — climate, soil, universities, MSP, district info
// Merged with base statesData in state page components

export interface UniversityInfo { name: string; location: string; website?: string; }
export interface MspInfo { crop: string; msp2024: number; unit: string; }

export interface StateEnhanced {
  slug: string;
  climate: string;
  annualRainfall: string;
  soilTypes: string[];
  netSownArea: string;
  agricultureUniversities: UniversityInfo[];
  mspCrops: MspInfo[];
  districtInfo: string;
}

export const statesEnhancedData: StateEnhanced[] = [
  {
    slug: 'uttar-pradesh',
    climate: 'Sub-tropical monsoon climate. Hot summers (Apr–Jun, 40–45°C), cool winters (Dec–Feb, 5–15°C), moderate monsoon rainfall (Jul–Sep). Western UP is drier; eastern UP receives higher rainfall.',
    annualRainfall: '750–1000 mm',
    soilTypes: ['Alluvial Soil (most of UP — highly fertile)', 'Loamy Sand in western districts', 'Heavy Clay in eastern UP', 'Saline/Alkaline (usar) soils in Unnao, Kanpur, Lucknow districts'],
    netSownArea: '165 lakh hectares (largest in India)',
    agricultureUniversities: [
      { name: 'Chandra Shekhar Azad University of Agriculture & Technology', location: 'Kanpur', website: 'https://csauk.ac.in' },
      { name: 'Banaras Hindu University (Ag Faculty)', location: 'Varanasi', website: 'https://bhu.ac.in' },
      { name: 'Sardar Vallabhbhai Patel University of Agriculture & Technology', location: 'Meerut', website: 'https://svbpmeerut.ac.in' },
      { name: 'Acharya Narendra Deva University of Agriculture & Technology', location: 'Kumarganj, Ayodhya', website: 'https://anduat.ac.in' },
    ],
    mspCrops: [
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Sugarcane (SAP)', msp2024: 370, unit: '₹/quintal' },
      { crop: 'Mustard', msp2024: 5650, unit: '₹/quintal' },
      { crop: 'Arhar Dal', msp2024: 7000, unit: '₹/quintal' },
    ],
    districtInfo: 'UP has 75 districts. Key agricultural districts: Aligarh, Bulandshahr, Muzaffarnagar (Wheat); Gorakhpur, Azamgarh (Paddy); Muzaffarnagar, Meerut (Sugarcane); Agra (Potato). District Agriculture Officers accessible via UP Agriculture Department portal: upagripardarshi.gov.in',
  },
  {
    slug: 'bihar',
    climate: 'Humid subtropical. Hot summers (38–42°C), cool winters (8–15°C). Monsoon (Jun–Sep) brings 70% of annual rainfall. North Bihar flood-prone from Himalayan rivers. South Bihar relatively drier.',
    annualRainfall: '1000–1500 mm (North Bihar), 800–1000 mm (South Bihar)',
    soilTypes: ['Alluvial Soil (North Bihar, highly fertile)', 'Sandy Loam (river banks)', 'Calcareous Soil (Ganga plains)', 'Red & Laterite soil (Chotanagpur fringe)'],
    netSownArea: '56 lakh hectares',
    agricultureUniversities: [
      { name: 'Dr. Rajendra Prasad Central Agricultural University', location: 'Pusa, Samastipur', website: 'https://rpcau.ac.in' },
      { name: 'Bihar Agricultural University', location: 'Sabour, Bhagalpur', website: 'https://bau.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
      { crop: 'Lentil (Masur)', msp2024: 6425, unit: '₹/quintal' },
      { crop: 'Mustard', msp2024: 5650, unit: '₹/quintal' },
    ],
    districtInfo: 'Bihar has 38 districts. Key agri districts: Pusa/Samastipur (Research hub); Muzaffarpur (Litchi, world famous); Bhagalpur (Silk, Makhana); Vaishali (Vegetables). Contact: Bihar Agriculture Department — krishi.bih.nic.in',
  },
  {
    slug: 'punjab',
    climate: 'Semi-arid subtropical. Very hot summers (45°C max), cold winters with frost (2–5°C). Moderate monsoon. Irrigation supports year-round cultivation. Known as "Granary of India".',
    annualRainfall: '500–700 mm',
    soilTypes: ['Sandy Loam (most productive for wheat)', 'Loamy alluvial (central Punjab)', 'Light Sandy (Arid south-west)', 'Sub-mountainous undulating soils (Shivalik foothills)'],
    netSownArea: '41 lakh hectares (82% net irrigation ratio — highest in India)',
    agricultureUniversities: [
      { name: 'Punjab Agricultural University (PAU)', location: 'Ludhiana', website: 'https://pau.edu' },
      { name: 'Guru Angad Dev Veterinary and Animal Sciences University', location: 'Ludhiana', website: 'https://gadvasu.ac.in' },
    ],
    mspCrops: [
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Basmati Rice', msp2024: 3950, unit: '₹/quintal (approx.)' },
      { crop: 'Cotton (Medium)', msp2024: 7121, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
    ],
    districtInfo: 'Punjab has 23 districts. Key agri districts: Ludhiana, Amritsar, Moga (Wheat hub); Gurdaspur, Kapurthala (Paddy); Faridkot, Bathinda (Cotton, Vegetables). PAU Krishi Vigyan Kendras in every district. Contact: agripb.gov.in',
  },
  {
    slug: 'haryana',
    climate: 'Semi-arid continental. Extreme summers (48°C in Hisar), cold winters with frost (near-zero in Dec–Jan). Low rainfall supplemented by canal and tube-well irrigation from western Yamuna canal system.',
    annualRainfall: '300–700 mm (lowest in west, highest in east near Yamuna)',
    soilTypes: ['Sandy Loam (most productive)', 'Light Sand (Aravalli foothills)', 'Saline-Alkaline (usar) soils in some western districts', 'Dark Clay (Yamuna belt)'],
    netSownArea: '35 lakh hectares',
    agricultureUniversities: [
      { name: 'Chaudhary Charan Singh Haryana Agricultural University', location: 'Hisar', website: 'https://hau.ac.in' },
      { name: 'Lala Lajpat Rai University of Veterinary & Animal Sciences', location: 'Hisar', website: 'https://luvas.edu.in' },
    ],
    mspCrops: [
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Paddy', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Cotton', msp2024: 7121, unit: '₹/quintal' },
      { crop: 'Mustard', msp2024: 5650, unit: '₹/quintal' },
      { crop: 'Bajra', msp2024: 2625, unit: '₹/quintal' },
    ],
    districtInfo: 'Haryana has 22 districts. Key agri districts: Karnal, Kurukshetra (Wheat, Rice research); Hisar (Cotton, Fodder crops); Rohtak, Jhajjar (Vegetables); Sirsa (Mustard, Cotton). Contact: agriharyana.gov.in',
  },
  {
    slug: 'rajasthan',
    climate: 'Arid to semi-arid. Very hot dry summers (48°C in Churu), extreme cold nights in winter. Western Rajasthan (Thar Desert) receives <200mm rainfall; eastern districts 700–900mm. Drip and sprinkler irrigation essential.',
    annualRainfall: '100–900 mm (highly variable east to west)',
    soilTypes: ['Desert/Aeolian Sandy Soil (west — low fertility)', 'Red Sandy Soil (south-east)', 'Medium Black Soil (Kota, Baran)', 'Alluvial Soil (Chambal basin)', 'Loamy-Sandy (central plains)'],
    netSownArea: '196 lakh hectares (largest by area, but low productivity per ha)',
    agricultureUniversities: [
      { name: 'Swami Keshwanand Rajasthan Agricultural University', location: 'Bikaner', website: 'https://raubikaner.org' },
      { name: 'Agriculture University', location: 'Jodhpur', website: 'https://auj.ac.in' },
      { name: 'Agriculture University', location: 'Kota', website: 'https://auk.ac.in' },
      { name: 'Agriculture University', location: 'Udaipur (MPUAT)', website: 'https://mpuat.ac.in' },
    ],
    mspCrops: [
      { crop: 'Mustard/Rapeseed', msp2024: 5650, unit: '₹/quintal' },
      { crop: 'Bajra', msp2024: 2625, unit: '₹/quintal' },
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Gram (Chana)', msp2024: 5440, unit: '₹/quintal' },
      { crop: 'Jowar', msp2024: 3180, unit: '₹/quintal' },
    ],
    districtInfo: 'Rajasthan has 50 districts. Key agri districts: Ganganagar, Hanumangarh (Wheat, Cotton via canal irrigation); Bharatpur, Dholpur (Vegetables); Kota (Mustard, Soybean); Sikar, Nagaur (Cumin). Contact: agriculture.rajasthan.gov.in',
  },
  {
    slug: 'madhya-pradesh',
    climate: 'Sub-tropical. Hot summers (44°C in Gwalior), cool winters (5–10°C in Malwa). Monsoon (Jun–Sep) provides 80% of rainfall. Bundelkhand region prone to drought. Malwa plateau has favorable climate for wheat and soybean.',
    annualRainfall: '700–1400 mm',
    soilTypes: ['Black Cotton Soil (Malwa plateau — highly fertile for soybean, cotton)', 'Alluvial Soil (Gwalior, Chambal belt)', 'Red & Yellow Soil (eastern districts)', 'Mixed Red-Black (Vindhya range)'],
    netSownArea: '150 lakh hectares',
    agricultureUniversities: [
      { name: 'Jawaharlal Nehru Krishi Vishwa Vidyalaya', location: 'Jabalpur', website: 'https://jnkvv.org' },
      { name: 'Rajmata Vijayaraje Scindia Krishi Vishwa Vidyalaya', location: 'Gwalior', website: 'https://rvskvv.net' },
      { name: 'Nanaji Deshmukh Veterinary Science University', location: 'Jabalpur', website: 'https://ndvsu.org' },
    ],
    mspCrops: [
      { crop: 'Soybean', msp2024: 4600, unit: '₹/quintal' },
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Gram (Chana)', msp2024: 5440, unit: '₹/quintal' },
      { crop: 'Mustard', msp2024: 5650, unit: '₹/quintal' },
      { crop: 'Lentil (Masur)', msp2024: 6425, unit: '₹/quintal' },
    ],
    districtInfo: 'MP has 55 districts. Key agri districts: Indore, Ujjain, Dewas (Soybean, Wheat); Jabalpur (Research hub); Ratlam (Garlic, Onion); Chhindwara (Potato, Wheat). Contact: mpkrishi.mp.gov.in',
  },
  {
    slug: 'maharashtra',
    climate: 'Diverse: Coastal Konkan is hot-humid (monsoon 2500–3000mm); Deccan plateau is semi-arid (600–800mm); Vidarbha is hot with moderate rainfall. Cotton-growing Vidarbha is drought-prone. Western Ghats receives very high rainfall (>3000mm).',
    annualRainfall: '600–3000 mm (huge variation)',
    soilTypes: ['Black Cotton Soil (Vertisol) — most of Deccan plateau, ideal for cotton', 'Laterite Soil (Konkan coast)', 'Alluvial Soil (Godavari, Krishna belts)', 'Mixed Red-Black (Marathwada)'],
    netSownArea: '174 lakh hectares',
    agricultureUniversities: [
      { name: 'Maharashtra Phule Krishi Vidyapeeth', location: 'Rahuri, Ahmednagar', website: 'https://mpkv.ac.in' },
      { name: 'Dr. Panjabrao Deshmukh Krishi Vidyapeeth', location: 'Akola', website: 'https://pdkv.ac.in' },
      { name: 'Marathwada Agriculture University', location: 'Parbhani', website: 'https://mau.ac.in' },
      { name: 'Dr. Balasaheb Sawant Konkan Krishi Vidyapeeth', location: 'Dapoli, Ratnagiri', website: 'https://dbskkv.org' },
    ],
    mspCrops: [
      { crop: 'Cotton (Medium Staple)', msp2024: 7121, unit: '₹/quintal' },
      { crop: 'Soybean', msp2024: 4600, unit: '₹/quintal' },
      { crop: 'Paddy', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Jowar', msp2024: 3180, unit: '₹/quintal' },
      { crop: 'Sugarcane (FRP)', msp2024: 340, unit: '₹/quintal' },
    ],
    districtInfo: 'Maharashtra has 36 districts. Key agri districts: Nashik (Grapes, Onion — export hub); Pune, Satara (Sugarcane); Nagpur, Akola (Cotton, Orange); Kolhapur (Sugarcane, Jaggery); Aurangabad (Grapes, Pomegranate). Contact: mahadbt.maharashtra.gov.in',
  },
  {
    slug: 'gujarat',
    climate: 'Semi-arid to arid. Hot dry summers (40–48°C in Kutch), mild winters (15–20°C). Monsoon (Jul–Sep) with high variability. Coastal areas humid. Kutch region very arid. Saurashtra moderate rainfall.',
    annualRainfall: '400–900 mm',
    soilTypes: ['Black Cotton Soil (Saurashtra, North Gujarat)', 'Sandy Loam (coastal belt)', 'Alluvial Soil (Narmada, Tapi valleys)', 'Saline/Coastal Soil (Rann of Kutch margins)', 'Red Sandy (tribal belt Dahod, Chhota Udaipur)'],
    netSownArea: '97 lakh hectares',
    agricultureUniversities: [
      { name: 'Anand Agricultural University (AAU)', location: 'Anand', website: 'https://aau.in' },
      { name: 'Junagadh Agricultural University', location: 'Junagadh', website: 'https://jau.in' },
      { name: 'Sardarkrushinagar Dantiwada Agricultural University', location: 'Banaskantha', website: 'https://sdau.edu.in' },
      { name: 'Navsari Agricultural University', location: 'Navsari', website: 'https://nau.in' },
    ],
    mspCrops: [
      { crop: 'Groundnut', msp2024: 6783, unit: '₹/quintal' },
      { crop: 'Cotton (Long Staple)', msp2024: 7521, unit: '₹/quintal' },
      { crop: 'Castor Seed', msp2024: 6485, unit: '₹/quintal' },
      { crop: 'Cumin', msp2024: 8950, unit: '₹/quintal (approx.)' },
      { crop: 'Bajra', msp2024: 2625, unit: '₹/quintal' },
    ],
    districtInfo: 'Gujarat has 33 districts. Key agri districts: Rajkot, Junagadh (Groundnut); Bhavnagar, Amreli (Cotton); Banaskantha (Potato, Cumin, Fennel); Anand (Dairy, Wheat); Surat, Navsari (Sugarcane). Contact: agri.gujarat.gov.in',
  },
  {
    slug: 'west-bengal',
    climate: 'Humid subtropical. Hot humid summers (35–40°C), mild winters (10–15°C). Heavy monsoon rainfall (Jun–Oct). Cyclone-prone coastal areas. Multiple rice crops possible due to abundant water.',
    annualRainfall: '1500–2500 mm (delta receives highest)',
    soilTypes: ['Alluvial Soil (Gangetic delta — highly fertile, ideal for rice)', 'Laterite Soil (Purulia, Bankura, Birbhum)', 'Terai Soil (Darjeeling foothills)', 'Coastal Saline Soil (Sundarbans)'],
    netSownArea: '55 lakh hectares (highest cropping intensity in India — 190%)',
    agricultureUniversities: [
      { name: 'Bidhan Chandra Krishi Viswavidyalaya (BCKV)', location: 'Mohanpur, Nadia', website: 'https://bckv.ac.in' },
      { name: 'Uttar Banga Krishi Viswavidyalaya', location: 'Cooch Behar', website: 'https://ubkv.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Jute', msp2024: 5050, unit: '₹/quintal' },
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Mustard', msp2024: 5650, unit: '₹/quintal' },
      { crop: 'Potato', msp2024: 490, unit: '₹/quintal (state advisory)' },
    ],
    districtInfo: 'WB has 23 districts. Key agri districts: Bardhaman, Birbhum (Rice hub); Nadia (Vegetables, Flowers); Murshidabad (Jute, Paddy); Darjeeling (Tea); Cooch Behar, Jalpaiguri (Paddy, Jute). Contact: wbagri.gov.in',
  },
  {
    slug: 'odisha',
    climate: 'Humid subtropical to tropical. Hot humid summers (42°C coastal), moderate interior. Heavy monsoon (Jul–Oct) — 70% of rainfall in 3 months. Cyclone-prone coast. Western plateau cooler.',
    annualRainfall: '1400–1600 mm',
    soilTypes: ['Red Laterite Soil (Eastern Ghats — major soil type)', 'Alluvial Soil (Mahanadi, Brahmani, Baitarani deltas)', 'Black Cotton Soil (Hirakud belt)', 'Coastal Sandy Soil (sea coast)'],
    netSownArea: '62 lakh hectares',
    agricultureUniversities: [
      { name: 'Orissa University of Agriculture & Technology (OUAT)', location: 'Bhubaneswar', website: 'https://ouat.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
      { crop: 'Groundnut', msp2024: 6783, unit: '₹/quintal' },
      { crop: 'Sunflower', msp2024: 7280, unit: '₹/quintal' },
      { crop: 'Ragi (Finger Millet)', msp2024: 3846, unit: '₹/quintal' },
    ],
    districtInfo: 'Odisha has 30 districts. Key agri districts: Cuttack, Puri, Khordha (Paddy delta); Sambalpur, Bargarh (Rice bowl — Hirakud command area); Koraput (Millets, Tribal crops); Ganjam (Cotton, Oilseeds). Contact: agriodisha.gov.in',
  },
  {
    slug: 'jharkhand',
    climate: 'Sub-tropical with marked seasonal variation. Hot summers on plateau (40°C), cool winters (5–12°C). Monsoon provides majority of rainfall. Chotanagpur receives more rainfall than surrounding states. Hilly terrain limits irrigation.',
    annualRainfall: '1100–1400 mm',
    soilTypes: ['Red & Laterite Soil (majority — hilly plateau)', 'Alluvial Soil (Damodar, Subarnarekha valleys)', 'Sandy Loam (river plains)', 'Plateau Shallow Soil (limited depth, low water retention)'],
    netSownArea: '18 lakh hectares',
    agricultureUniversities: [
      { name: 'Birsa Agricultural University', location: 'Kanke, Ranchi', website: 'https://bau.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
      { crop: 'Arhar (Tur) Dal', msp2024: 7000, unit: '₹/quintal' },
      { crop: 'Groundnut', msp2024: 6783, unit: '₹/quintal' },
      { crop: 'Mustard', msp2024: 5650, unit: '₹/quintal' },
    ],
    districtInfo: 'Jharkhand has 24 districts. Key agri districts: Hazaribagh, Ramgarh (Wheat, Paddy); Gumla, Lohardaga (Rice, tribal farming); Dumka, Sahibganj (Paddy, Mustard). JSLPS supports tribal farmer groups. Contact: jharkhand.gov.in/agriculture',
  },
  {
    slug: 'chhattisgarh',
    climate: 'Humid subtropical. Moderate to hot summers (40°C), cool winters (10–15°C). Good monsoon rainfall particularly in northern and eastern districts. Bastar region receives high rainfall (1500mm+).',
    annualRainfall: '1200–1600 mm',
    soilTypes: ['Red-Yellow Sandy Soil (70% of state — eastern highlands)', 'Black Cotton Soil (Kanker, Rajnandgaon)', 'Alluvial Soil (Chhattisgarh plains)', 'Laterite Soil (Bastar plateau)'],
    netSownArea: '47 lakh hectares',
    agricultureUniversities: [
      { name: 'Indira Gandhi Krishi Vishwavidyalaya', location: 'Raipur', website: 'https://igkv.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Gram (Chana)', msp2024: 5440, unit: '₹/quintal' },
      { crop: 'Soybean', msp2024: 4600, unit: '₹/quintal' },
    ],
    districtInfo: 'CG has 33 districts. Key agri districts: Raipur, Durg, Dhamtari (Paddy — "Rice Bowl of Central India"); Kabirdham, Rajnandgaon (Wheat, Vegetables); Bastar, Dantewada (Minor millets, Tribal crops). Contact: agriportal.cg.nic.in',
  },
  {
    slug: 'tamil-nadu',
    climate: 'Tropical with two monsoons: South-West (Jun–Sep) and North-East monsoon (Oct–Dec). Coastal areas hot-humid year round. Interior dry zone moderate. Nilgiris cool (15–25°C). Delta regions irrigated by Cauvery river system.',
    annualRainfall: '900–1200 mm (higher in Nilgiris and Delta)',
    soilTypes: ['Red Loamy Soil (50% area)', 'Black Cotton Soil (Chennai, Coimbatore)', 'Alluvial Soil (Cauvery delta)', 'Sandy Coastal Soil (coast)', 'Laterite Soil (Nilgiris)'],
    netSownArea: '57 lakh hectares',
    agricultureUniversities: [
      { name: 'Tamil Nadu Agricultural University (TNAU)', location: 'Coimbatore', website: 'https://tnau.ac.in' },
      { name: 'Tamil Nadu Veterinary and Animal Sciences University', location: 'Chennai', website: 'https://tanuvas.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Groundnut', msp2024: 6783, unit: '₹/quintal' },
      { crop: 'Cotton', msp2024: 7121, unit: '₹/quintal' },
      { crop: 'Sugarcane', msp2024: 340, unit: '₹/quintal (FRP)' },
      { crop: 'Banana', msp2024: 2700, unit: '₹/quintal (advisory)' },
    ],
    districtInfo: 'TN has 38 districts. Key agri districts: Thanjavur, Tiruvarur, Nagapattinam (Cauvery delta rice); Coimbatore, Erode (Cotton, Turmeric); Theni, Madurai (Banana); Dindigul, Salem (Vegetables). TNAU KVKs across all districts. Contact: agri.tn.gov.in',
  },
  {
    slug: 'telangana',
    climate: 'Semi-arid tropical. Hot dry summers (44°C in Adilabad), moderate winters (15–20°C). Monsoon (Jun–Oct) rains critical. Kaleshwaram project now irrigates northern Telangana. Southern dry zone relies on bore wells.',
    annualRainfall: '900–1100 mm',
    soilTypes: ['Red Sandy Loam (most prevalent)', 'Black Cotton Soil (medium — Krishna, Godavari belts)', 'Shallow Red Soil (rocky uplands)', 'Deep Black Soil (Nalgonda, Warangal)'],
    netSownArea: '55 lakh hectares',
    agricultureUniversities: [
      { name: 'Professor Jayashankar Telangana State Agricultural University', location: 'Rajendranagar, Hyderabad', website: 'https://pjtsau.edu.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Fine)', msp2024: 2203, unit: '₹/quintal' },
      { crop: 'Cotton (Medium)', msp2024: 7121, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
      { crop: 'Turmeric', msp2024: 9000, unit: '₹/quintal (advisory)' },
      { crop: 'Chilli (Dry)', msp2024: 22000, unit: '₹/quintal (market)' },
    ],
    districtInfo: 'Telangana has 33 districts. Key agri districts: Khammam, Bhadradri (Paddy, Maize); Warangal, Karimnagar (Paddy, Cotton — Rythu Bandhu HQ); Nizamabad, Jagtial (Turmeric); Adilabad, Mancherial (Cotton, Soybean). Contact: agri.telangana.gov.in',
  },
  {
    slug: 'andhra-pradesh',
    climate: 'Tropical. Hot coastal summers (40°C+), pleasant delta winters (20–25°C). Two monsoons. Rayalaseema is drought-prone with <600mm rainfall. Krishna-Godavari delta receives abundant irrigation water.',
    annualRainfall: '600–1100 mm',
    soilTypes: ['Alluvial Soil (Krishna-Godavari delta — ultra fertile)', 'Red Loamy Soil (Rayalaseema)', 'Black Cotton Soil (North Coastal AP)', 'Sandy Coastal Soil (beach belt)'],
    netSownArea: '61 lakh hectares',
    agricultureUniversities: [
      { name: 'Acharya N.G. Ranga Agricultural University', location: 'Lam, Guntur', website: 'https://angrau.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Chilli (Dry)', msp2024: 22000, unit: '₹/quintal (market reference)' },
      { crop: 'Tobacco (FCV)', msp2024: 281, unit: '₹/kg (TAB announced)' },
      { crop: 'Groundnut', msp2024: 6783, unit: '₹/quintal' },
      { crop: 'Mango', msp2024: 3000, unit: '₹/quintal (advisory)' },
    ],
    districtInfo: 'AP has 26 districts. Key agri districts: Krishna, Guntur, East Godavari (Paddy, Chilli export hub); Kurnool, Anantapur (Groundnut); Chitoor, Nellore (Tomato, Mango); Srikakulam (Cashew). Contact: apagrisnet.gov.in',
  },
  {
    slug: 'karnataka',
    climate: 'Diverse: Western Ghats coastal zone hot-humid (3000mm rainfall); Deccan interior semi-arid (500–700mm); Malnad hilly zone moderate (1500mm). North Karnataka often drought-prone. Cauvery basin moderately irrigated.',
    annualRainfall: '500–3000 mm (vast variation)',
    soilTypes: ['Red Laterite Soil (50% area — moderate fertility)', 'Black Cotton Soil (North Karnataka)', 'Alluvial Soil (Cauvery, Krishna basins)', 'Laterite Coastal Soil (Malnad-Coast)', 'Forest Brown Soil (Western Ghats)'],
    netSownArea: '93 lakh hectares',
    agricultureUniversities: [
      { name: 'University of Agricultural Sciences (UAS)', location: 'Dharwad', website: 'https://uasd.in' },
      { name: 'University of Agricultural Sciences (UAS)', location: 'Bangalore', website: 'https://uasbangalore.edu.in' },
      { name: 'University of Agricultural Sciences (UAS)', location: 'Raichur', website: 'https://uasraichur.edu.in' },
      { name: 'University of Horticultural Sciences', location: 'Bagalkote', website: 'https://uhsbagalkot.edu.in' },
    ],
    mspCrops: [
      { crop: 'Paddy', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Ragi (Finger Millet)', msp2024: 3846, unit: '₹/quintal' },
      { crop: 'Cotton (Long Staple)', msp2024: 7521, unit: '₹/quintal' },
      { crop: 'Sunflower Seed', msp2024: 7280, unit: '₹/quintal' },
      { crop: 'Sugarcane', msp2024: 340, unit: '₹/quintal (FRP)' },
    ],
    districtInfo: 'Karnataka has 31 districts. Key agri districts: Davangere, Chitradurga (Ragi, Cotton); Bidar, Kalaburagi (Pulses, Oilseeds); Hassan, Mandya (Sugarcane, Coffee); Bangalore Rural (Vegetables, Floriculture). Contact: raitamitra.kar.nic.in',
  },
  {
    slug: 'kerala',
    climate: 'Humid tropical. Hot humid year-round (27–35°C coast), cooler highlands. Two monsoons: SW Monsoon (Jun–Sep) and NE Monsoon (Oct–Nov) provide 2500–3000mm total rainfall. No dry spell — perennial rivers and high groundwater table.',
    annualRainfall: '2500–3500 mm (one of highest in India)',
    soilTypes: ['Laterite Soil (60% area — good for plantation crops)', 'Alluvial Soil (river valleys)', 'Coastal Sandy Soil (Kerala coast)', 'Forest Loam (Western Ghats)'],
    netSownArea: '19 lakh hectares (small holdings; avg 0.3 ha per farmer)',
    agricultureUniversities: [
      { name: 'Kerala Agricultural University (KAU)', location: 'Thrissur', website: 'https://kau.in' },
      { name: 'Kerala Veterinary and Animal Sciences University', location: 'Pookode, Wayanad', website: 'https://kvasu.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Coconut', msp2024: 3200, unit: '₹/1000 nuts (state advisory)' },
      { crop: 'Black Pepper', msp2024: 550, unit: '₹/kg (Spices Board)' },
      { crop: 'Cardamom', msp2024: 1200, unit: '₹/kg (Spices Board advisory)' },
      { crop: 'Rubber', msp2024: 170, unit: '₹/kg (RSS4 grade)' },
    ],
    districtInfo: 'Kerala has 14 districts. Key agri districts: Thrissur, Palakkad (Paddy, Banana); Wayanad, Idukki (Coffee, Cardamom, Tea); Kollam, Kasaragod (Coconut, Cashew); Ernakulam (Vegetables, Floriculture). Contact: keralaagriculture.gov.in',
  },
  {
    slug: 'assam',
    climate: 'Humid subtropical. Hot wet summers (35°C), mild winters (8–15°C in north). Very heavy monsoon — Cherrapunji-influenced rainfall in hills. Brahmaputra flood plain subject to annual flooding. High humidity year-round.',
    annualRainfall: '1800–2600 mm',
    soilTypes: ['Alluvial Soil (Brahmaputra valley — highly productive)', 'Red Sandy Soil (Barak valley, hilly areas)', 'Forest Soil (hills)', 'Hydromorphic Soil (low-lying flood plains — ideal for rice)'],
    netSownArea: '28 lakh hectares',
    agricultureUniversities: [
      { name: 'Assam Agricultural University (AAU)', location: 'Jorhat', website: 'https://aau.ac.in' },
    ],
    mspCrops: [
      { crop: 'Paddy (Common)', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Jute', msp2024: 5050, unit: '₹/quintal' },
      { crop: 'Mustard/Rapeseed', msp2024: 5650, unit: '₹/quintal' },
      { crop: 'Tea', msp2024: 260, unit: '₹/kg (advisory average)' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
    ],
    districtInfo: 'Assam has 35 districts. Key agri districts: Dibrugarh, Sivasagar, Jorhat (Tea gardens); Nagaon, Morigaon (Paddy, Jute); Kamrup, Nalbari (Vegetables, Mustard); Cachar, Hailakandi (Paddy, Jute in Barak valley). Contact: agri.assam.gov.in',
  },
  {
    slug: 'himachal-pradesh',
    climate: 'Alpine/highland climate. Very cold winters with snowfall above 1500m (–10 to 5°C), mild summers (15–25°C in hills). Lower hills subtropical. Apple-growing zones need winter chilling hours (600–1000 hours <7°C). Short growing season.',
    annualRainfall: '600–2500 mm (increases with altitude)',
    soilTypes: ['Mountain Brown Forest Soil (temperate zone — best for apple)', 'Sandy Loam (Kangra, Shimla valleys)', 'Red Sandy (sub-tropical lower hills)', 'Rocky Alpine Soil (high altitude — limited cultivation)'],
    netSownArea: '5.6 lakh hectares (most under mountain horticulture)',
    agricultureUniversities: [
      { name: 'CSK Himachal Pradesh Krishi Vishvavidyalaya', location: 'Palampur, Kangra', website: 'https://hillagric.ac.in' },
      { name: 'Dr. Y.S. Parmar University of Horticulture & Forestry', location: 'Nauni, Solan', website: 'https://yspuniversity.ac.in' },
    ],
    mspCrops: [
      { crop: 'Apple', msp2024: 18000, unit: '₹/quintal (HP state rate)' },
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Maize', msp2024: 2090, unit: '₹/quintal' },
      { crop: 'Potato (Hill)', msp2024: 1400, unit: '₹/quintal (advisory)' },
      { crop: 'Ginger', msp2024: 4000, unit: '₹/quintal (advisory)' },
    ],
    districtInfo: 'HP has 12 districts. Key agri districts: Shimla, Kinnaur, Kullu (Apple, Pear, Cherry — fruit belt); Solan, Sirmaur (Vegetables, Potato — supply to Delhi/Chandigarh); Kangra, Mandi (Wheat, Maize); Lahaul-Spiti (Cold-desert crops: peas, potatoes). Contact: hpagrisnet.gov.in',
  },
  {
    slug: 'uttarakhand',
    climate: 'Highly diverse: Terai subtropical (35–40°C summer, 5–12°C winter); Hills temperate (20–30°C summer, near-zero winter); High altitude alpine (sub-zero winter). Monsoon (Jul–Sep) heavy in mid-hills. Tea gardens in Chamoli, Pauri.',
    annualRainfall: '1000–2000 mm (hills), 1200 mm (Terai)',
    soilTypes: ['Alluvial Soil (Terai belt — highly fertile for wheat, paddy)', 'Mountain Brown Forest Soil (mid-hills)', 'Rocky Shallow Soil (high altitude — terraced farming)', 'Bhabar Gravel Soil (Terai fringe)'],
    netSownArea: '7.5 lakh hectares (hilly terrain limits expansion)',
    agricultureUniversities: [
      { name: 'G.B. Pant University of Agriculture & Technology', location: 'Pantnagar (Udham Singh Nagar)', website: 'https://gbpuat.ac.in' },
      { name: 'Veer Chandra Singh Garhwali Uttarakhand University of Horticulture & Forestry', location: 'Bharsar, Pauri Garhwal', website: 'https://vcsguhf.ac.in' },
    ],
    mspCrops: [
      { crop: 'Wheat', msp2024: 2275, unit: '₹/quintal' },
      { crop: 'Paddy', msp2024: 2183, unit: '₹/quintal' },
      { crop: 'Mandua (Finger Millet)', msp2024: 3846, unit: '₹/quintal' },
      { crop: 'Potato (Hill)', msp2024: 1400, unit: '₹/quintal (advisory)' },
      { crop: 'Lentil', msp2024: 6425, unit: '₹/quintal' },
    ],
    districtInfo: 'Uttarakhand has 13 districts. Key agri districts: Udham Singh Nagar, Haridwar (Terai wheat, paddy — "Granary of Uttarakhand"); Almora, Pithoragarh (Mandua, Jhangora, Organic farming); Nainital (Vegetables, Potato); Uttarkashi, Chamoli (Apple, Kiwi, Off-season vegetables). Contact: agriculture.uk.gov.in',
  },
];

export function getStateEnhancedBySlug(slug: string): StateEnhanced | undefined {
  return statesEnhancedData.find((s) => s.slug === slug);
}
