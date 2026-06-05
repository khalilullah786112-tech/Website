// ─── State Data ───────────────────────────────────────────────────────────────

export interface StateInfo {
  slug: string;
  name: string;
  capital: string;
  majorCrops: string[];
  localUnits: string[];
  tools: StateTool[];
  description: string;
  farmingZone: string;
  govSchemes: string[];
  cropCalendar: { season: string; crops: string[] }[];
  // Enhanced fields
  climate?: string;
  soilTypes?: string[];
  agricultureUniversities?: { name: string; location: string; website?: string }[];
  mspCrops?: { crop: string; msp2024: number; unit: string }[];
  districtInfo?: string;
  annualRainfall?: string;
  netSownArea?: string;
}

export interface StateTool {
  slug: string;
  name: string;
  fromUnit: string;
  toUnit: string;
  factor: number;
  description: string;
}

export const statesData: StateInfo[] = [
  {
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    capital: 'Lucknow',
    majorCrops: ['Wheat', 'Sugarcane', 'Rice', 'Potato', 'Mustard'],
    localUnits: ['Bigha', 'Biswa', 'Biswansi', 'Hectare'],
    farmingZone: 'Indo-Gangetic Plain',
    description: 'Uttar Pradesh is India\'s largest agricultural state by production. The fertile Gangetic plains support intensive farming of wheat, rice, and sugarcane. UP uses the "Pakka Bigha" system where 1 Bigha = 20 Biswa = 400 Biswansi.',
    govSchemes: ['PM Kisan', 'UP Mukhyamantri Kisan Sarvhit Bima Yojana', 'UP Krishi Yantra Anudan', 'Paramparagat Krishi Vikas Yojana'],
    cropCalendar: [
      { season: 'Kharif (June-Nov)', crops: ['Rice', 'Sugarcane', 'Arhar Dal', 'Moong', 'Bajra'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Mustard', 'Peas', 'Potato', 'Barley'] },
      { season: 'Zaid (Mar-Jun)', crops: ['Watermelon', 'Muskmelon', 'Cucumber', 'Moong'] },
    ],
    tools: [
      { slug: 'up-acre-to-bigha', name: 'Acre to UP Bigha', fromUnit: 'Acre', toUnit: 'UP Bigha', factor: 1.6, description: 'Convert acres to UP Pakka Bigha. 1 Acre = 1.6 UP Bigha.' },
      { slug: 'up-biswa-converter', name: 'Bigha to Biswa (UP)', fromUnit: 'Bigha', toUnit: 'Biswa', factor: 20, description: 'Convert Bigha to Biswa in UP land system. 1 Bigha = 20 Biswa.' },
      { slug: 'up-biswansi-converter', name: 'Biswa to Biswansi (UP)', fromUnit: 'Biswa', toUnit: 'Biswansi', factor: 20, description: 'Convert Biswa to Biswansi. 1 Biswa = 20 Biswansi. Smallest UP land unit.' },
    ],
  },
  {
    slug: 'bihar',
    name: 'Bihar',
    capital: 'Patna',
    majorCrops: ['Rice', 'Wheat', 'Maize', 'Lentils', 'Vegetables'],
    localUnits: ['Bigha', 'Kattha', 'Dhur', 'Decimal'],
    farmingZone: 'Eastern Indo-Gangetic Plain',
    description: 'Bihar has a highly productive agricultural economy built on the North Bihar Plains fed by the Ganga and its tributaries. Bihar uses its own Bigha system: 1 Bihar Bigha = 20 Kattha = 400 Dhur. The fertile land supports rice-wheat cropping systems.',
    govSchemes: ['PM Kisan', 'Bihar Rajya Fasal Sahayata Yojana', 'Diesel Anudan Yojana', 'Bihar Krishi Input Anudan Yojana'],
    cropCalendar: [
      { season: 'Kharif (June-Oct)', crops: ['Rice (Sali)', 'Maize', 'Arhar', 'Moong', 'Sesame'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Wheat', 'Mustard', 'Lentil', 'Potato', 'Peas'] },
      { season: 'Zaid (Mar-Jun)', crops: ['Vegetables', 'Watermelon', 'Cucumber', 'Moong'] },
    ],
    tools: [
      { slug: 'bihar-acre-to-bigha', name: 'Acre to Bihar Bigha', fromUnit: 'Acre', toUnit: 'Bihar Bigha', factor: 1.25, description: 'Convert acres to Bihar Bigha. 1 Acre = 1.25 Bihar Bigha.' },
      { slug: 'bihar-kattha-converter', name: 'Bigha to Kattha (Bihar)', fromUnit: 'Bigha', toUnit: 'Kattha', factor: 20, description: '1 Bihar Bigha = 20 Kattha. Standard Bihar land unit.' },
      { slug: 'bihar-dhur-converter', name: 'Kattha to Dhur (Bihar)', fromUnit: 'Kattha', toUnit: 'Dhur', factor: 20, description: '1 Kattha = 20 Dhur. Smallest Bihar land unit for small plot measurement.' },
    ],
  },
  {
    slug: 'punjab',
    name: 'Punjab',
    capital: 'Chandigarh',
    majorCrops: ['Wheat', 'Rice', 'Cotton', 'Maize', 'Sugarcane'],
    localUnits: ['Acre', 'Kanal', 'Marla'],
    farmingZone: 'Punjab Plains — Indus River System',
    description: 'Punjab is India\'s food bowl with the highest agricultural productivity per unit area. Known for Green Revolution, Punjab primarily uses Acre-Kanal-Marla system. 1 Acre = 8 Kanal = 160 Marla. Highly mechanized farming with widespread tube-well irrigation.',
    govSchemes: ['PM Kisan', 'Punjab Ghar Ghar Rozgar', 'Punjab Agricultural Policy 2023', 'PM Fasal Bima Yojana'],
    cropCalendar: [
      { season: 'Kharif (June-Oct)', crops: ['Paddy (Basmati)', 'Cotton', 'Maize', 'Bajra'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Barley', 'Gram', 'Sunflower'] },
    ],
    tools: [
      { slug: 'punjab-acre-to-kanal', name: 'Acre to Kanal (Punjab)', fromUnit: 'Acre', toUnit: 'Kanal', factor: 8, description: '1 Acre = 8 Kanal. Standard Punjab land measurement system.' },
      { slug: 'punjab-kanal-to-marla', name: 'Kanal to Marla (Punjab)', fromUnit: 'Kanal', toUnit: 'Marla', factor: 20, description: '1 Kanal = 20 Marla in Punjab. Used for smaller land plots.' },
    ],
  },
  {
    slug: 'haryana',
    name: 'Haryana',
    capital: 'Chandigarh',
    majorCrops: ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Bajra'],
    localUnits: ['Acre', 'Kanal', 'Marla', 'Bigha'],
    farmingZone: 'Western Indo-Gangetic Plain',
    description: 'Haryana is one of India\'s most productive agricultural states, contributing significantly to national wheat and rice production. Uses Acre-Kanal-Marla system similar to Punjab. 1 Acre = 8 Kanal = 160 Marla. Highly irrigated via canal and tube-well systems.',
    govSchemes: ['PM Kisan', 'Haryana Meri Fasal Mera Byora', 'Haryana Krishi Yantrikarana Yojana', 'Bhavantar Bharpai Yojana'],
    cropCalendar: [
      { season: 'Kharif (June-Oct)', crops: ['Paddy', 'Cotton', 'Bajra', 'Jowar', 'Moong'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Mustard', 'Gram', 'Barley', 'Sunflower'] },
    ],
    tools: [
      { slug: 'haryana-acre-to-kanal', name: 'Acre to Kanal (Haryana)', fromUnit: 'Acre', toUnit: 'Kanal', factor: 8, description: '1 Acre = 8 Kanal in Haryana land system.' },
      { slug: 'haryana-bigha-converter', name: 'Acre to Bigha (Haryana)', fromUnit: 'Acre', toUnit: 'Bigha', factor: 4, description: '1 Acre = 4 Bigha in Haryana land measurement.' },
    ],
  },
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    capital: 'Jaipur',
    majorCrops: ['Bajra', 'Jowar', 'Wheat', 'Mustard', 'Moong', 'Guar'],
    localUnits: ['Bigha', 'Biswa', 'Biswansi'],
    farmingZone: 'Arid & Semi-Arid Zone',
    description: 'Rajasthan is India\'s largest state by area with diverse agro-climatic zones from arid desert to fertile eastern plains. Dryland farming dominates western regions while irrigation canals support Kota and Bharatpur districts. Uses Pakka Bigha system.',
    govSchemes: ['PM Kisan', 'Rajasthan Mukhyamantri Kisan Mitra Urja Yojana', 'Rajasthan Fasal Bima Yojana', 'Bhamashah Yojana'],
    cropCalendar: [
      { season: 'Kharif (June-Oct)', crops: ['Bajra', 'Jowar', 'Moong', 'Moth', 'Sesame'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Mustard', 'Gram', 'Barley', 'Coriander'] },
    ],
    tools: [
      { slug: 'rajasthan-acre-to-bigha', name: 'Acre to Rajasthan Bigha', fromUnit: 'Acre', toUnit: 'Bigha', factor: 1.6, description: '1 Acre = 1.6 Bigha in Rajasthan standard measurement.' },
      { slug: 'rajasthan-biswa-converter', name: 'Bigha to Biswa (Rajasthan)', fromUnit: 'Bigha', toUnit: 'Biswa', factor: 20, description: '1 Bigha = 20 Biswa in Rajasthan.' },
    ],
  },
  {
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    capital: 'Bhopal',
    majorCrops: ['Soybean', 'Wheat', 'Gram', 'Paddy', 'Maize'],
    localUnits: ['Bigha', 'Katha', 'Biswa'],
    farmingZone: 'Central India — Malwa & Bundelkhand',
    description: 'Madhya Pradesh is India\'s soybean heartland and a major producer of wheat and gram. The state has two distinct agricultural zones: fertile Malwa Plateau in the west and rain-dependent Bundelkhand in the east. MP uses its own Bigha system.',
    govSchemes: ['PM Kisan', 'MP Mukhyamantri Kisan Kalyan Yojana', 'MP Krishi Yantra Anudan Yojana', 'Bhavantar Bhugtan Yojana'],
    cropCalendar: [
      { season: 'Kharif (June-Oct)', crops: ['Soybean', 'Paddy', 'Maize', 'Arhar', 'Jowar'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Gram', 'Mustard', 'Lentil', 'Garlic'] },
    ],
    tools: [
      { slug: 'mp-acre-to-bigha', name: 'Acre to MP Bigha', fromUnit: 'Acre', toUnit: 'MP Bigha', factor: 1.56, description: '1 Acre = 1.56 Bigha in Madhya Pradesh land measurement.' },
      { slug: 'mp-katha-converter', name: 'Bigha to Katha (MP)', fromUnit: 'Bigha', toUnit: 'Katha', factor: 20, description: '1 MP Bigha = 20 Katha.' },
    ],
  },
  {
    slug: 'maharashtra',
    name: 'Maharashtra',
    capital: 'Mumbai',
    majorCrops: ['Sugarcane', 'Cotton', 'Soybean', 'Jowar', 'Onion', 'Grapes'],
    localUnits: ['Acre', 'Guntha', 'Hectare'],
    farmingZone: 'Deccan Plateau & Konkan Coast',
    description: 'Maharashtra is India\'s leading state for sugarcane, grapes, and onion production. Uses Guntha as primary small unit: 1 Acre = 40 Guntha. Konkan region uses different measurement for rice paddy farming. Maharashtra is a hub for horticulture and export-quality produce.',
    govSchemes: ['PM Kisan', 'Maharashtra Shetkari Sanman Yojana', 'Nanaji Deshmukh Krishi Sanjivani', 'Maharashtra Agrarian Crisis Relief Package'],
    cropCalendar: [
      { season: 'Kharif (June-Oct)', crops: ['Cotton', 'Soybean', 'Paddy (Konkan)', 'Sugarcane', 'Tur Dal'] },
      { season: 'Rabi (Oct-Mar)', crops: ['Wheat', 'Gram', 'Jowar', 'Onion', 'Vegetables'] },
    ],
    tools: [
      { slug: 'mh-acre-to-guntha', name: 'Acre to Guntha (Maharashtra)', fromUnit: 'Acre', toUnit: 'Guntha', factor: 40, description: '1 Acre = 40 Guntha in Maharashtra land measurement.' },
      { slug: 'mh-hectare-to-guntha', name: 'Hectare to Guntha (Maharashtra)', fromUnit: 'Hectare', toUnit: 'Guntha', factor: 98.842, description: '1 Hectare = 98.842 Guntha in Maharashtra.' },
    ],
  },
  {
    slug: 'gujarat',
    name: 'Gujarat',
    capital: 'Gandhinagar',
    majorCrops: ['Cotton', 'Groundnut', 'Wheat', 'Bajra', 'Castor', 'Cumin'],
    localUnits: ['Bigha', 'Vigha', 'Guntha'],
    farmingZone: 'Semi-Arid Western India',
    description: 'Gujarat is India\'s cotton and groundnut powerhouse. The state uses Vigha (or Bigha) as the primary land unit. In Gujarat, 1 Bigha = 1,936 sq yards in some districts while the standard is larger. Gujarat farmers are highly entrepreneurial with strong agri-business links.',
    govSchemes: ['PM Kisan', 'Mukhyamantri Kisan Sahay Yojana', 'Gujarat Kheti Vadhu Anudan', 'Kisan Suryoday Yojana'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Cotton', 'Groundnut', 'Bajra', 'Castor', 'Sesame'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Wheat', 'Cumin', 'Gram', 'Fennel', 'Isabgol'] },
    ],
    tools: [
      { slug: 'gj-acre-to-vigha', name: 'Acre to Vigha (Gujarat)', fromUnit: 'Acre', toUnit: 'Vigha', factor: 2.47, description: '1 Acre = 2.47 Vigha in Gujarat land system.' },
      { slug: 'gj-guntha-converter', name: 'Bigha to Guntha (Gujarat)', fromUnit: 'Bigha', toUnit: 'Guntha', factor: 16.13, description: '1 Bigha = 16.13 Guntha in Gujarat.' },
    ],
  },
  {
    slug: 'west-bengal',
    name: 'West Bengal',
    capital: 'Kolkata',
    majorCrops: ['Rice', 'Jute', 'Vegetables', 'Potato', 'Mustard'],
    localUnits: ['Bigha', 'Katha', 'Chhatak', 'Decimal'],
    farmingZone: 'Lower Gangetic Plains & Delta',
    description: 'West Bengal is India\'s leading rice and vegetable producer with highly fertile delta lands fed by the Ganges-Brahmaputra system. Uses Bigha-Katha-Chhatak measurement: 1 Bigha = 20 Katha = 320 Chhatak. Bengal Bigha is different from UP/Bihar Bigha.',
    govSchemes: ['PM Kisan', 'Bangla Shashya Bima', 'Krishak Bandhu Scheme', 'Matua Unnayan Board'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Aman Rice', 'Jute', 'Aus Rice', 'Sesame'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Boro Rice', 'Potato', 'Mustard', 'Vegetables', 'Wheat'] },
    ],
    tools: [
      { slug: 'wb-acre-to-katha', name: 'Acre to Katha (West Bengal)', fromUnit: 'Acre', toUnit: 'Katha', factor: 32, description: '1 Acre = 32 Katha in West Bengal (Bengal standard).' },
      { slug: 'wb-chhatak-converter', name: 'Katha to Chhatak (WB)', fromUnit: 'Katha', toUnit: 'Chhatak', factor: 16, description: '1 Katha = 16 Chhatak in Bengal land system.' },
    ],
  },
  {
    slug: 'odisha',
    name: 'Odisha',
    capital: 'Bhubaneswar',
    majorCrops: ['Rice', 'Maize', 'Pulses', 'Oilseeds', 'Jute'],
    localUnits: ['Acre', 'Decimal', 'Guntha'],
    farmingZone: 'Eastern India — Mahanadi Basin',
    description: 'Odisha is a major rice-producing state with fertile coastal and deltaic plains. The state is vulnerable to cyclones and floods requiring resilient farming practices. Odisha uses Decimal (1/100th acre) as a common land unit alongside Acres.',
    govSchemes: ['PM Kisan', 'KALIA Scheme', 'Odisha Fasal Bima Yojana', 'Odisha Millets Mission'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Paddy', 'Maize', 'Arhar', 'Groundnut', 'Cotton'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Paddy (Winter)', 'Wheat', 'Pulses', 'Vegetables'] },
    ],
    tools: [
      { slug: 'od-acre-to-decimal', name: 'Acre to Decimal (Odisha)', fromUnit: 'Acre', toUnit: 'Decimal', factor: 100, description: '1 Acre = 100 Decimal. Used in Odisha land records.' },
      { slug: 'od-guntha-converter', name: 'Acre to Guntha (Odisha)', fromUnit: 'Acre', toUnit: 'Guntha', factor: 40, description: '1 Acre = 40 Guntha in Odisha.' },
    ],
  },
  {
    slug: 'jharkhand',
    name: 'Jharkhand',
    capital: 'Ranchi',
    majorCrops: ['Rice', 'Maize', 'Arhar', 'Oilseeds', 'Vegetables'],
    localUnits: ['Acre', 'Bigha', 'Dhur'],
    farmingZone: 'Chotanagpur Plateau',
    description: 'Jharkhand is a tribal-dominated state with rich forests and mineral resources. Agriculture is largely rainfed due to hilly terrain. Jharkhand uses the Bigha system with local variants. Tribal communities have traditional land rights under the Chota Nagpur Tenancy Act.',
    govSchemes: ['PM Kisan', 'Jharkhand Rajya Fasal Rahat Yojana', 'Birsa Harit Gram Yojana', 'Mukhyamantri Krishi Ashirwad Yojana'],
    cropCalendar: [
      { season: 'Kharif (Jun-Oct)', crops: ['Paddy', 'Maize', 'Arhar', 'Groundnut', 'Vegetables'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Wheat', 'Mustard', 'Lentil', 'Peas'] },
    ],
    tools: [
      { slug: 'jh-acre-to-bigha', name: 'Acre to Bigha (Jharkhand)', fromUnit: 'Acre', toUnit: 'Bigha', factor: 1.5, description: '1 Acre = 1.5 Bigha in Jharkhand land measurement.' },
      { slug: 'jh-dhur-converter', name: 'Bigha to Dhur (Jharkhand)', fromUnit: 'Bigha', toUnit: 'Dhur', factor: 40, description: '1 Bigha = 40 Dhur in Jharkhand.' },
    ],
  },
  {
    slug: 'chhattisgarh',
    name: 'Chhattisgarh',
    capital: 'Raipur',
    majorCrops: ['Paddy', 'Maize', 'Wheat', 'Sugarcane', 'Soybean'],
    localUnits: ['Acre', 'Bigha', 'Katha'],
    farmingZone: 'Central India — Chhattisgarh Plains',
    description: 'Chhattisgarh is known as the "Rice Bowl of Central India" with abundant paddy cultivation. The state has a unique tribal agricultural heritage. The fertile Chhattisgarh plain between Vindhya and Satpura ranges supports high rice productivity.',
    govSchemes: ['PM Kisan', 'Rajiv Gandhi Kisan Nyay Yojana', 'Godhan Nyay Yojana', 'CG Fasal Bima Yojana'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Paddy', 'Maize', 'Arhar', 'Soybean', 'Groundnut'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Wheat', 'Gram', 'Mustard', 'Vegetables'] },
    ],
    tools: [
      { slug: 'cg-acre-to-bigha', name: 'Acre to Bigha (Chhattisgarh)', fromUnit: 'Acre', toUnit: 'Bigha', factor: 1.6, description: '1 Acre = 1.6 Bigha in Chhattisgarh.' },
      { slug: 'cg-katha-converter', name: 'Bigha to Katha (CG)', fromUnit: 'Bigha', toUnit: 'Katha', factor: 20, description: '1 Bigha = 20 Katha in Chhattisgarh.' },
    ],
  },
  {
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    capital: 'Chennai',
    majorCrops: ['Paddy', 'Sugarcane', 'Banana', 'Cotton', 'Groundnut', 'Coconut'],
    localUnits: ['Acre', 'Cent', 'Ground', 'Kuzhi'],
    farmingZone: 'South India — Cauvery Delta & Dry Zone',
    description: 'Tamil Nadu is a highly diverse agricultural state with the fertile Cauvery delta in the east and semi-arid interior. Tamil Nadu uses Cent (1/100 acre) as the primary small land unit, and Ground for urban plots. Major producer of flowers, turmeric, and banana.',
    govSchemes: ['PM Kisan', 'TN CM Farmers Welfare Fund', 'Tamil Nadu Crop Insurance', 'Uzhavar Sandhai'],
    cropCalendar: [
      { season: 'Kharif/Kuruvai (Jun-Sep)', crops: ['Paddy', 'Cotton', 'Maize', 'Groundnut'] },
      { season: 'Rabi/Samba (Sep-Feb)', crops: ['Paddy', 'Sugarcane', 'Banana', 'Turmeric'] },
    ],
    tools: [
      { slug: 'tn-acre-to-cent', name: 'Acre to Cent (Tamil Nadu)', fromUnit: 'Acre', toUnit: 'Cent', factor: 100, description: '1 Acre = 100 Cent in Tamil Nadu land system.' },
      { slug: 'tn-ground-converter', name: 'Cent to Ground (TN)', fromUnit: 'Cent', toUnit: 'Ground', factor: 0.435, description: '1 Ground = 2.25 Cent (2400 sq ft). Used in Tamil Nadu for plots.' },
    ],
  },
  {
    slug: 'telangana',
    name: 'Telangana',
    capital: 'Hyderabad',
    majorCrops: ['Paddy', 'Cotton', 'Maize', 'Chilli', 'Sugarcane', 'Turmeric'],
    localUnits: ['Acre', 'Guntha', 'Cent'],
    farmingZone: 'Deccan Plateau — Krishna & Godavari Basins',
    description: 'Telangana is a major producer of cotton, chilli, and paddy. The Kaleshwaram irrigation project has transformed millions of acres of agricultural land. Telangana uses Guntha and Acre as primary land units. 1 Acre = 40 Guntha.',
    govSchemes: ['PM Kisan', 'Rythu Bandhu Scheme', 'Rythu Bima', 'Telangana Micro Irrigation Project'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Cotton', 'Paddy', 'Maize', 'Soybean', 'Chilli'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Paddy', 'Wheat', 'Sunflower', 'Pulses', 'Vegetables'] },
    ],
    tools: [
      { slug: 'tl-acre-to-guntha', name: 'Acre to Guntha (Telangana)', fromUnit: 'Acre', toUnit: 'Guntha', factor: 40, description: '1 Acre = 40 Guntha in Telangana.' },
      { slug: 'tl-cent-converter', name: 'Acre to Cent (Telangana)', fromUnit: 'Acre', toUnit: 'Cent', factor: 100, description: '1 Acre = 100 Cent in Telangana.' },
    ],
  },
  {
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    capital: 'Amaravati',
    majorCrops: ['Paddy', 'Chilli', 'Groundnut', 'Cotton', 'Tobacco', 'Mango'],
    localUnits: ['Acre', 'Guntha', 'Cent'],
    farmingZone: 'Southern Deccan & Krishna-Godavari Delta',
    description: 'Andhra Pradesh is a leading producer of chilli, tobacco, and marine exports. The Krishna and Godavari river deltas are extremely fertile. AP uses Guntha system for land: 1 Acre = 40 Guntha. The state is known for its advanced irrigation infrastructure.',
    govSchemes: ['PM Kisan', 'YSR Rythu Bharosa', 'YSR Free Crop Insurance', 'AP Micro Irrigation Project'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Paddy', 'Cotton', 'Groundnut', 'Maize', 'Chilli'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Paddy', 'Wheat', 'Pulses', 'Tobacco', 'Vegetables'] },
    ],
    tools: [
      { slug: 'ap-acre-to-guntha', name: 'Acre to Guntha (Andhra Pradesh)', fromUnit: 'Acre', toUnit: 'Guntha', factor: 40, description: '1 Acre = 40 Guntha in AP land measurement.' },
      { slug: 'ap-cent-converter', name: 'Acre to Cent (AP)', fromUnit: 'Acre', toUnit: 'Cent', factor: 100, description: '1 Acre = 100 Cent in Andhra Pradesh.' },
    ],
  },
  {
    slug: 'karnataka',
    name: 'Karnataka',
    capital: 'Bengaluru',
    majorCrops: ['Ragi', 'Paddy', 'Sugarcane', 'Sunflower', 'Cotton', 'Coffee', 'Silk'],
    localUnits: ['Acre', 'Guntha', 'Cent', 'Gunta'],
    farmingZone: 'Southern Deccan — Cauvery & Krishna Basins',
    description: 'Karnataka is India\'s leading producer of ragi, silk, and coffee. The state has diverse agro-climatic regions from Western Ghats to Deccan Plateau. Karnataka uses Guntha (or Gunta): 1 Acre = 40 Guntha. Major horticulture and floriculture state.',
    govSchemes: ['PM Kisan', 'Karnataka Raitha Samparka Kendra', 'Krishi Bhagya Yojana', 'Karnataka Smart Agriculture Program'],
    cropCalendar: [
      { season: 'Kharif (Jun-Nov)', crops: ['Paddy', 'Ragi', 'Cotton', 'Soybean', 'Maize'] },
      { season: 'Rabi (Nov-Mar)', crops: ['Wheat', 'Sunflower', 'Gram', 'Pulses', 'Vegetables'] },
    ],
    tools: [
      { slug: 'ka-acre-to-guntha', name: 'Acre to Guntha (Karnataka)', fromUnit: 'Acre', toUnit: 'Guntha', factor: 40, description: '1 Acre = 40 Guntha in Karnataka land measurement.' },
      { slug: 'ka-cent-converter', name: 'Acre to Cent (Karnataka)', fromUnit: 'Acre', toUnit: 'Cent', factor: 100, description: '1 Acre = 100 Cent in Karnataka.' },
    ],
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    capital: 'Thiruvananthapuram',
    majorCrops: ['Coconut', 'Rubber', 'Pepper', 'Cardamom', 'Rice', 'Banana'],
    localUnits: ['Acre', 'Cent', 'Are'],
    farmingZone: 'Humid Tropical — Western Ghats & Coastal Belt',
    description: 'Kerala is India\'s spice garden with high-value plantation crops — rubber, coconut, pepper, and cardamom. Land holdings are typically small. Kerala uses Cent exclusively: 1 Acre = 100 Cent. Highly literate farming community with strong cooperative movement.',
    govSchemes: ['PM Kisan', 'Kerala Karshaka Kshemasagari', 'Vegetable Development Programme', 'Kerala Rubber Board Subsidy'],
    cropCalendar: [
      { season: 'Kharif/Idava (Jun-Sep)', crops: ['Paddy', 'Tapioca', 'Vegetables', 'Ginger'] },
      { season: 'Rabi/Kanni (Sep-Dec)', crops: ['Paddy', 'Banana', 'Pepper', 'Cardamom'] },
      { season: 'Year-round', crops: ['Coconut', 'Rubber', 'Coffee', 'Arecanut'] },
    ],
    tools: [
      { slug: 'kl-acre-to-cent', name: 'Acre to Cent (Kerala)', fromUnit: 'Acre', toUnit: 'Cent', factor: 100, description: '1 Acre = 100 Cent in Kerala. Cent is the primary land unit in Kerala.' },
      { slug: 'kl-are-converter', name: 'Cent to Are (Kerala)', fromUnit: 'Cent', toUnit: 'Are', factor: 0.404686, description: '1 Cent = 0.4047 Are (1 Are = 100 sq meters).' },
    ],
  },
  {
    slug: 'assam',
    name: 'Assam',
    capital: 'Dispur',
    majorCrops: ['Rice', 'Jute', 'Tea', 'Rapeseed', 'Vegetables', 'Sugarcane'],
    localUnits: ['Bigha', 'Katha', 'Lecha'],
    farmingZone: 'Brahmaputra Valley — North East India',
    description: 'Assam is the world\'s largest tea-producing state and a major rice producer in North East India. The fertile Brahmaputra valley supports multiple rice crops annually. Assam uses its own Bigha-Katha-Lecha system. 1 Assam Bigha = 14,400 sq ft (smaller than standard).',
    govSchemes: ['PM Kisan', 'Assam Chief Minister Samagra Gramya Unnayan Yojana', 'Assam Krishi', 'Orunodoi Scheme'],
    cropCalendar: [
      { season: 'Ahu (Mar-Jul)', crops: ['Aus Paddy', 'Jute', 'Groundnut', 'Sesame'] },
      { season: 'Sali (Jun-Dec)', crops: ['Sali Rice', 'Tea', 'Vegetables', 'Sugarcane'] },
      { season: 'Boro (Nov-May)', crops: ['Boro Rice', 'Mustard', 'Pulse', 'Vegetables'] },
    ],
    tools: [
      { slug: 'as-acre-to-bigha', name: 'Acre to Bigha (Assam)', fromUnit: 'Acre', toUnit: 'Bigha', factor: 3, description: '1 Acre = 3 Bigha in Assam (Assam Bigha = 14,400 sq ft).' },
      { slug: 'as-katha-converter', name: 'Bigha to Katha (Assam)', fromUnit: 'Bigha', toUnit: 'Katha', factor: 5, description: '1 Assam Bigha = 5 Katha.' },
    ],
  },
  {
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    capital: 'Shimla',
    majorCrops: ['Apple', 'Wheat', 'Maize', 'Potato', 'Off-season Vegetables'],
    localUnits: ['Bigha', 'Biswa', 'Kanal'],
    farmingZone: 'Western Himalayas — Mountain Agriculture',
    description: 'Himachal Pradesh is famous for premium quality apples and off-season vegetables. Mountain farming requires terraced fields and precision agriculture. HP uses Biswa-Bigha land units similar to UP. Climate agriculture with high value horticulture dominates economy.',
    govSchemes: ['PM Kisan', 'HP Mukhyamantri Khet Suraksha Yojana', 'HP Natural Farming Scheme', 'Horticulture Development Project'],
    cropCalendar: [
      { season: 'Kharif (May-Oct)', crops: ['Maize', 'Off-season Vegetables', 'Ginger', 'Turmeric'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Barley', 'Potato', 'Garlic', 'Peas'] },
      { season: 'Year-round', crops: ['Apple', 'Kiwi', 'Plum', 'Pear', 'Peach'] },
    ],
    tools: [
      { slug: 'hp-acre-to-bigha', name: 'Acre to Bigha (Himachal Pradesh)', fromUnit: 'Acre', toUnit: 'Bigha', factor: 1.6, description: '1 Acre = 1.6 Bigha in Himachal Pradesh.' },
      { slug: 'hp-biswa-converter', name: 'Bigha to Biswa (HP)', fromUnit: 'Bigha', toUnit: 'Biswa', factor: 20, description: '1 Bigha = 20 Biswa in Himachal Pradesh.' },
    ],
  },
  {
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    capital: 'Dehradun',
    majorCrops: ['Wheat', 'Rice', 'Mandua (Ragi)', 'Jhangora (Barnyard Millet)', 'Potato'],
    localUnits: ['Nali', 'Mutthi', 'Bigha'],
    farmingZone: 'Central Himalayas & Terai',
    description: 'Uttarakhand has distinct agriculture zones: hilly regions with traditional rain-fed farming and Terai plains with modern irrigation agriculture. Uttarakhand uses unique land units — Nali and Mutthi in hill regions, Bigha in Terai. Known for organic farming initiative.',
    govSchemes: ['PM Kisan', 'Uttarakhand Mukhyamantri Swarojgar Yojana', 'UK Organic Farming Promotion', 'Parvatiya Krishi Vikas Kendra'],
    cropCalendar: [
      { season: 'Kharif (May-Oct)', crops: ['Rice (Terai)', 'Mandua', 'Jhangora', 'Urad', 'Soybean'] },
      { season: 'Rabi (Nov-Apr)', crops: ['Wheat', 'Barley', 'Potato', 'Mustard', 'Peas'] },
    ],
    tools: [
      { slug: 'uk-nali-converter', name: 'Nali to Acre (Uttarakhand)', fromUnit: 'Nali', toUnit: 'Acre', factor: 0.05, description: '1 Nali = 0.05 Acre (200 sq meters) in Uttarakhand hill areas.' },
      { slug: 'uk-acre-to-bigha', name: 'Acre to Bigha (Uttarakhand)', fromUnit: 'Acre', toUnit: 'Bigha', factor: 1.6, description: '1 Acre = 1.6 Bigha in Uttarakhand Terai region.' },
    ],
  },
];

export function getStateBySlug(slug: string): StateInfo | undefined {
  return statesData.find((s) => s.slug === slug);
}

export function getAllStateSlugs(): string[] {
  return statesData.map((s) => s.slug);
}
