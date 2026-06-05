// ─── Blog Data ────────────────────────────────────────────────────────────────

export type BlogCategory =
  | 'government-schemes'
  | 'pm-kisan'
  | 'crop-guides'
  | 'fertilizer-guides'
  | 'irrigation'
  | 'organic-farming'
  | 'farming-technology'
  | 'tractor-guides'
  | 'agriculture-finance';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  categoryLabel: string;
  author: string;
  publishDate: string;
  readTime: string;
  image: string;
  content: string[];
  tags: string[];
  relatedSlugs: string[];
}

export const blogCategories: { slug: BlogCategory; label: string; description: string }[] = [
  { slug: 'government-schemes', label: 'Government Schemes', description: 'Latest agriculture government schemes, subsidies, and benefits for Indian farmers.' },
  { slug: 'pm-kisan', label: 'PM Kisan', description: 'PM Kisan Samman Nidhi updates, eligibility, payment status and guides.' },
  { slug: 'crop-guides', label: 'Crop Guides', description: 'Detailed cultivation guides for major Indian crops.' },
  { slug: 'fertilizer-guides', label: 'Fertilizer Guides', description: 'Fertilizer application guides, soil health and nutrient management.' },
  { slug: 'irrigation', label: 'Irrigation', description: 'Irrigation methods, water management and efficient farming techniques.' },
  { slug: 'organic-farming', label: 'Organic Farming', description: 'Natural farming, organic certification, and sustainable agriculture.' },
  { slug: 'farming-technology', label: 'Farming Technology', description: 'Modern farming equipment, drones, precision agriculture technology.' },
  { slug: 'tractor-guides', label: 'Tractor Guides', description: 'Tractor buying guides, maintenance, and farm machinery information.' },
  { slug: 'agriculture-finance', label: 'Agriculture Finance', description: 'Farm loans, crop insurance, Kisan Credit Card and financial planning.' },
];

export const blogPosts: BlogPost[] = [
  // ─── 2026 Articles ───────────────────────────────────────────────────────────
  {
    slug: 'pm-kisan-beneficiary-list-2026',
    title: 'PM Kisan Beneficiary List 2026: Check Your Name Online, Village Wise List PDF',
    excerpt: 'If you are a farmer in India waiting for your next PM Kisan installment, the first thing you need to do is check the official beneficiary list. Thousands of farmers miss their payments every year because of small errors in their records. You can now check the PM Kisan Beneficiary List 2026 online from your home or village and even download the Village Wise List as a PDF.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2026-06-04',
    readTime: '10 min read',
    image: 'https://agrcalcindia.com/images/pm-kisan-beneficiary-list-2026.jpg',
    tags: ['PM Kisan', 'Beneficiary List', 'Village Wise List', 'PDF Download', 'Government Scheme'],
    relatedSlugs: ['pm-kisan-ekyc-online-2026', 'pm-kisan-registration-online-2026', 'pm-kisan-payment-failed-status-2026'],
    content: [
      'The PM Kisan Beneficiary List is an official government record that contains the names of all farmers approved to receive money under the Pradhan Mantri Kisan Samman Nidhi scheme. This list is prepared at the village level and uploaded to the central database.',
      'To check your name, visit pmkisan.gov.in, click on Beneficiary List in the Farmers Corner section, select your State, District, Sub-District, Block, and Village, then enter the CAPTCHA and click Get Report.',
      'The PM Kisan Village Wise List is the most detailed view available. Once loaded, you can download it as a PDF using the download button or by pressing Ctrl+P and saving as PDF.',
      'Common reasons why your name might be missing include Aadhaar mismatch, pending eKYC, closed bank account, land record discrepancies, or duplicate registration.',
      'If your name is missing, visit your nearest Common Service Centre (CSC) or Block Agriculture Office with your Aadhaar, land papers, and bank passbook. The operator can find the exact issue and guide you through the correction process.',
      'The scheme provides ₹6,000 per year split into three installments of ₹2,000 each, sent directly to your bank account. Always verify information at the official portal pmkisan.gov.in and never pay anyone for list checking.',
    ],
  },
  {
    slug: 'pm-kisan-ekyc-online-2026',
    title: 'PM Kisan eKYC Online 2026: Complete Guide to Aadhaar OTP & CSC Verification',
    excerpt: 'Completing your PM Kisan eKYC is now one of the most important tasks every registered farmer must finish. The government has made identity verification compulsory. Without it, your upcoming installments could be paused even if every other record is perfect. You can finish PM Kisan eKYC Online from your home using your mobile phone.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2026-06-04',
    readTime: '8 min read',
    image: 'https://agrcalcindia.com/images/pm-kisan-ekyc-online-2026.jpg',
    tags: ['PM Kisan', 'eKYC', 'Aadhaar OTP', 'CSC Verification', 'Biometric'],
    relatedSlugs: ['pm-kisan-beneficiary-list-2026', 'pm-kisan-name-correction-online-2026', 'pm-kisan-payment-failed-status-2026'],
    content: [
      'PM Kisan eKYC (electronic Know Your Customer) is mandatory for receiving PM Kisan installments. Without completing eKYC, your payments are blocked even if you are otherwise eligible.',
      'OTP-based eKYC: Visit pmkisan.gov.in, go to Farmers Corner, select eKYC, enter your 12-digit Aadhaar number, click Send OTP, enter the OTP received on your Aadhaar-linked mobile, and click Submit.',
      'Face Authentication eKYC: Open the PM Kisan mobile app, look into the camera for a live photo match with your Aadhaar photo. This is the fastest method and works without needing your mobile number linked to Aadhaar.',
      'CSC Biometric eKYC: Visit your nearest Common Service Centre with your original Aadhaar card. The operator will scan your fingerprint or iris to complete verification. This method works even if your mobile number is not registered with Aadhaar.',
      'After completing eKYC, your status updates within 24-48 hours. Verify by checking Beneficiary Status on pmkisan.gov.in. If eKYC fails, common reasons include wrong Aadhaar number, mobile number not linked, or biometric mismatch.',
      'eKYC is completely free of cost. Never pay anyone for this service. If you face problems, call the PM Kisan helpline at 155261 or 011-24300606.',
    ],
  },
  {
    slug: 'pm-kisan-name-correction-online-2026',
    title: 'PM Kisan Name Correction Online 2026: Fix Aadhaar, Bank & Registration Errors',
    excerpt: 'As of June 2026, the PM Kisan portal has seen a significant increase in name correction requests from farmers who discovered that mismatched names were blocking their installments. The government has streamlined the online correction process, allowing beneficiaries to update their names directly through the portal without visiting government offices in many cases.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2026-06-04',
    readTime: '7 min read',
    image: 'https://agrcalcindia.com/images/pm-kisan-name-correction-online-2026.jpg',
    tags: ['PM Kisan', 'Name Correction', 'Aadhaar Mismatch', 'Bank Account', 'Registration Fix'],
    relatedSlugs: ['pm-kisan-beneficiary-list-2026', 'pm-kisan-ekyc-online-2026', 'pm-kisan-rejected-list-2026'],
    content: [
      'Name mismatch between your Aadhaar card and PM Kisan registration is one of the most common reasons for blocked installments. Even a single letter difference can cause the system to flag your account.',
      'To correct your name online, log in to pmkisan.gov.in, go to Farmers Corner, and select Edit Aadhaar Failure Records. Enter your Aadhaar number, verify with OTP, and submit the corrected name matching your Aadhaar exactly.',
      'For bank account name correction, visit your home bank branch with your Aadhaar card and a correction request letter. Ask the manager to update the account name to match your Aadhaar. Then update the new details on the PM Kisan portal.',
      'For Aadhaar name correction itself, visit your nearest Aadhaar enrollment centre with supporting documents like PAN card, birth certificate, or school certificate. Submit Form 17 requesting a name change.',
      'After submitting any correction, the update reflects on the PM Kisan portal within 2-4 weeks. Check your beneficiary status regularly. Keep all your correction receipts and acknowledgement numbers safely.',
      'Name correction is completely free. If anyone asks for payment to correct your name, it is a scam. Use only the official portal and authorized government offices.',
    ],
  },
  {
    slug: 'pm-kisan-payment-failed-status-2026',
    title: 'PM Kisan Payment Failed Status 2026: Reasons, Error Codes & Solutions',
    excerpt: 'As of June 2026, the government has released the 21st installment of PM Kisan for eligible beneficiaries. However, a significant number of farmers continue to face payment failed status due to pending corrections, incomplete eKYC, and bank-related issues. Learn how to fix every type of payment failure.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2026-06-04',
    readTime: '9 min read',
    image: 'https://agrcalcindia.com/images/pm-kisan-payment-failed-status-2026.jpg',
    tags: ['PM Kisan', 'Payment Failed', 'Error Codes', 'DBT Failed', '21st Installment'],
    relatedSlugs: ['pm-kisan-beneficiary-list-2026', 'pm-kisan-ekyc-online-2026', 'pm-kisan-name-correction-online-2026'],
    content: [
      'PM Kisan payment failed status appears on the portal when the ₹2,000 installment could not be transferred to your bank account. This does not mean you are rejected — it means a specific issue needs to be fixed.',
      'Common reasons for payment failure: Aadhaar not seeded with bank account, bank account closed or frozen, wrong IFSC code, account converted to loan account, name mismatch between Aadhaar and bank records, or DBT not enabled on your account.',
      'To check your payment status, visit pmkisan.gov.in, click Beneficiary Status, enter your Aadhaar or mobile number, and click Get Data. The portal shows each installment with its status and reason for failure.',
      'Fix for Aadhaar seeding issue: Visit your bank branch with Aadhaar card and request Aadhaar-bank account seeding. This can also be done at many ATMs or bank mobile apps. The process takes 2-3 working days.',
      'Fix for account issues: If your account is closed, open a new account at any nationalized bank and update the account number and IFSC code on the PM Kisan portal through the nearest CSC or agriculture office.',
      'After fixing the issue, your next installment will be credited automatically. Failed installments from previous cycles may or may not be re-credited depending on government policy. Contact your Block Agriculture Officer for clarification.',
    ],
  },
  {
    slug: 'pm-kisan-registration-online-2026',
    title: 'PM Kisan Registration Online 2026: Complete Farmer Registration Guide',
    excerpt: 'As of June 2026, the PM Kisan Samman Nidhi scheme continues to be one of the most impactful direct cash transfer programs for farmers in India. If you have not yet registered, this complete guide walks you through every step of PM Kisan Registration Online 2026 including eligibility, required documents, and common errors.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2026-06-04',
    readTime: '8 min read',
    image: 'https://agrcalcindia.com/images/pm-kisan-registration-online-2026.jpg',
    tags: ['PM Kisan', 'New Registration', 'Online Apply', 'Farmer Registration', 'Documents Required'],
    relatedSlugs: ['pm-kisan-ekyc-online-2026', 'pm-kisan-beneficiary-list-2026', 'pm-kisan-rejected-list-2026'],
    content: [
      'Any small or marginal farmer who owns cultivable land in India is eligible to register for PM Kisan. The scheme provides ₹6,000 per year in three equal installments of ₹2,000 directly to your bank account.',
      'Documents required for PM Kisan registration: Aadhaar card (mandatory), land ownership certificate or latest Khatauni/Jamabandi, active bank account passbook with IFSC code, registered mobile number linked to Aadhaar.',
      'Online registration steps: Visit pmkisan.gov.in, go to Farmers Corner, click New Farmer Registration, select Rural or Urban farmer, enter your Aadhaar number and state, verify with OTP, fill all required details accurately matching your Aadhaar and land records, and submit.',
      'You can also register at your nearest Common Service Centre (CSC). The CSC operator will fill the form on your behalf. This is helpful if you are not comfortable with online forms or do not have internet access.',
      'After registration, your application goes to state verification. The agriculture department verifies your land records. This process takes 2-8 weeks. Once verified, your first installment is credited in the next payment cycle.',
      'Common registration errors to avoid: entering name different from Aadhaar, wrong Aadhaar number, inactive bank account, or incorrect IFSC code. Double-check every field before submitting.',
    ],
  },
  {
    slug: 'pm-kisan-rejected-list-2026',
    title: 'PM Kisan Rejected List 2026: Check Rejection Reasons & Fix Problems',
    excerpt: 'As of June 2026, a large number of PM Kisan applications remain on the rejected list due to data inconsistencies, verification failures, and incomplete documentation. The Ministry of Agriculture has emphasized that farmers whose applications were rejected should not lose hope — most rejections are reversible with proper corrections.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2026-06-04',
    readTime: '8 min read',
    image: 'https://agrcalcindia.com/images/pm-kisan-rejected-list-2026.jpg',
    tags: ['PM Kisan', 'Rejected List', 'Rejection Reasons', 'Fix Rejection', 'Application Status'],
    relatedSlugs: ['pm-kisan-beneficiary-list-2026', 'pm-kisan-registration-online-2026', 'pm-kisan-name-correction-online-2026'],
    content: [
      'The PM Kisan Rejected List contains applications that failed state or central level verification. Being on this list does not mean permanent disqualification. Most rejections can be corrected and resubmitted.',
      'To check if you are on the rejected list, visit pmkisan.gov.in, click Beneficiary Status, enter your Aadhaar number, and look at the status. If it shows Rejected, note the rejection reason displayed.',
      'Top reasons for rejection: land not registered in applicant\'s name, income tax payer, holding constitutional post or government job with pension, name mismatch between Aadhaar and land records, duplicate registration, or missing eKYC.',
      'How to fix land-related rejection: Visit your local Tehsil office and get an updated Khatauni with your name as landowner. Submit this document to your Block Agriculture Officer and request re-verification.',
      'How to fix eligibility-related rejection: If you were rejected because a family member is an income tax payer or government employee, check the exact eligibility criteria. You may need to apply under a different family member\'s name if another eligible person owns land.',
      'After fixing the issue, visit your Block Agriculture Officer or CSC with all corrected documents. Request that your application be resubmitted for verification. Keep a copy of all documents and acknowledgement receipts.',
    ],
  },
  // ─── Earlier Articles ─────────────────────────────────────────────────────────
  {
    slug: 'pm-kisan-20th-installment-2024',
    title: 'PM Kisan 20th Installment 2024: Date, Amount & How to Check Status',
    excerpt: 'The PM Kisan Samman Nidhi 20th installment has been released. Here is everything you need to know about the payment date, how to check your status, and what to do if you did not receive your ₹2,000.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2024-08-15',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
    tags: ['PM Kisan', 'Installment', 'Government Scheme', 'Farmer Benefit'],
    relatedSlugs: ['pm-kisan-ekyc-guide-2024', 'pm-kisan-beneficiary-status-check'],
    content: [
      'The Government of India released the PM Kisan Samman Nidhi 20th installment on August 5, 2024. Over 9 crore farmers across India received ₹2,000 directly in their bank accounts via Direct Benefit Transfer (DBT).',
      'PM Kisan Samman Nidhi is a central government scheme that provides ₹6,000 per year to all landholding farmer families in India. The amount is paid in three equal installments of ₹2,000 every four months.',
      'How to check your PM Kisan payment status: Visit pmkisan.gov.in, click on "Farmers Corner", select "Beneficiary Status", enter your Aadhaar number or registered mobile number, and click Get Data. Your payment history and current status will be displayed.',
      'If you did not receive the 20th installment, the most common reasons are: incomplete eKYC verification, Aadhaar-bank account seeding not done, name mismatch in Aadhaar and bank records, or land record discrepancies.',
      'To complete eKYC, visit pmkisan.gov.in/eKYC.aspx and enter your Aadhaar number to receive an OTP on your registered mobile. Alternatively, visit your nearest Common Service Centre (CSC) for biometric eKYC.',
      'The 21st installment is expected in November-December 2024. Make sure your eKYC is complete and your bank account is Aadhaar-seeded well before the release date.',
    ],
  },
  {
    slug: 'pm-kisan-ekyc-guide-2024',
    title: 'PM Kisan eKYC 2024: Complete Step-by-Step Guide to Online & Offline Verification',
    excerpt: 'eKYC is mandatory for PM Kisan payments. If you have not done eKYC, your installments are blocked. This complete guide shows you exactly how to do PM Kisan eKYC online in 5 minutes or at a CSC centre.',
    category: 'pm-kisan',
    categoryLabel: 'PM Kisan',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2024-07-20',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=800&q=80',
    tags: ['PM Kisan', 'eKYC', 'OTP Verification', 'Aadhaar'],
    relatedSlugs: ['pm-kisan-20th-installment-2024', 'pm-kisan-beneficiary-status-check'],
    content: [
      'PM Kisan eKYC (electronic Know Your Customer) verification is mandatory for receiving PM Kisan installments. Without completing eKYC, your payments are blocked even if you are otherwise eligible.',
      'Online eKYC process (OTP method): Step 1 — Visit pmkisan.gov.in. Step 2 — Click on "Farmers Corner" menu. Step 3 — Select "eKYC" option. Step 4 — Enter your 12-digit Aadhaar number. Step 5 — Click "Send OTP". Step 6 — Enter the OTP received on your Aadhaar-linked mobile. Step 7 — Click Submit. Your eKYC will be completed instantly.',
      'Important: The OTP will be sent to the mobile number linked with your Aadhaar card. If your Aadhaar mobile number is different from your PM Kisan registered number, use the CSC method.',
      'CSC (Common Service Centre) eKYC process: Visit your nearest CSC centre with your original Aadhaar card. The CSC operator will do biometric verification (fingerprint/iris scan) and complete eKYC. This method works even if your Aadhaar mobile number is not registered or updated.',
      'After completing eKYC, your status should update within 24-48 hours on the PM Kisan portal. You can verify your eKYC status by checking Beneficiary Status on pmkisan.gov.in.',
    ],
  },
  {
    slug: 'wheat-cultivation-guide-india',
    title: 'Wheat Cultivation Guide India 2024-25: Variety Selection, Sowing, Fertilizer & Yield',
    excerpt: 'Complete guide to wheat cultivation in India — from the best varieties for your state, optimal sowing date, fertilizer schedule, irrigation timing, to achieving 20+ quintal per acre yield.',
    category: 'crop-guides',
    categoryLabel: 'Crop Guides',
    author: 'Dr. Rajesh Sharma, Agriculture Scientist',
    publishDate: '2024-10-01',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80',
    tags: ['Wheat', 'Rabi Crop', 'Cultivation Guide', 'Fertilizer', 'Yield'],
    relatedSlugs: ['best-fertilizer-for-wheat', 'irrigation-schedule-wheat'],
    content: [
      'Wheat (Triticum aestivum) is India\'s second most important food crop after rice, cultivated on about 30 million hectares primarily in the Indo-Gangetic plains. With proper variety selection, timely sowing, and scientific management, yields of 20-25 quintals per acre are achievable.',
      'Recommended wheat varieties by state: For Punjab/Haryana — HD 3086, PBW 725, WH 1105. For UP — GW 322, PBW 550, Raj 4120. For MP/Rajasthan — GW 322, HI 8498 (durum for pasta). For Bihar — K 9107, K 0307. Choose disease-resistant varieties recommended by your state agriculture department.',
      'Optimal sowing time: The ideal window is November 1-25 for timely sown wheat. Late sown wheat (after December 15) requires specific varieties and higher seed rate. Each week delay after November 15 reduces yield by 30-40 Kg per acre.',
      'Fertilizer management: Apply 50 Kg Urea + 50 Kg DAP per acre as basal dose at sowing. Apply second dose of 25 Kg Urea at first irrigation (Crown Root Initiation stage). Third dose of 25 Kg Urea at second irrigation (Jointing stage). Total: 100 Kg Urea + 50 Kg DAP per acre.',
      'Irrigation schedule: First irrigation (Crown Root Initiation): 20-25 days after sowing. Second (Tillering): 40-45 days. Third (Jointing): 65-70 days. Fourth (Flowering/Boot): 85-90 days. Fifth (Milk stage): 100-105 days. Sixth (Dough stage): 115-120 days. All 6 irrigations maximize yield.',
      'Pest and disease management: Monitor for Yellow Rust (Puccinia striiformis) from January onwards. Apply Propiconazole 25% EC at 0.1% solution at first sign. For Aphids, spray Imidacloprid 17.8% SL @ 100ml per acre at 400 liters of water.',
    ],
  },
  {
    slug: 'kisan-credit-card-apply-2024',
    title: 'Kisan Credit Card (KCC) 2024: Apply Online, Eligibility, Documents & Loan Limit',
    excerpt: 'Kisan Credit Card provides affordable credit to farmers at 4% effective interest rate. Learn how to apply for KCC online or at a bank, what documents are needed, and how much loan you can get.',
    category: 'agriculture-finance',
    categoryLabel: 'Agriculture Finance',
    author: 'AgrCalcIndia Financial Desk',
    publishDate: '2024-09-10',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
    tags: ['Kisan Credit Card', 'KCC', 'Agriculture Loan', 'Interest Subvention'],
    relatedSlugs: ['pm-kisan-20th-installment-2024', 'crop-loan-guide'],
    content: [
      'Kisan Credit Card (KCC) is India\'s most popular agricultural credit scheme that provides hassle-free credit to farmers for crop production, post-harvest expenses, and maintenance of farm assets. The effective interest rate after government subvention is just 4% per annum for timely repayment.',
      'KCC loan limit: The credit limit is calculated based on the scale of finance for each crop in your district. Typically: Short-term crop loan up to ₹3 lakh without collateral. For ₹1.6 lakh and above, NCGTC guarantee is available. Additional limit for allied activities like animal husbandry and fisheries.',
      'Eligibility for KCC: All farmers including individual/joint cultivators, tenant farmers, oral lessees, SHG/JLGs, sharecroppers are eligible. Farmer must have agricultural land (owned or leased). Must be engaged in crop production.',
      'Documents required: Identity proof (Aadhaar), Address proof, Land documents (Khasra/Khatauni or Land Records), Crop area details, Passport size photographs (2), Bank account details.',
      'How to apply for KCC: Online through PM Kisan portal (if PM Kisan beneficiary), apply at any nationalized bank branch nearest to you, through SBI/PNB/Co-operative bank official website, or through PM SVANidhi portal. Processing takes 2-4 weeks.',
      'Interest subvention: Government provides 2% interest subvention on KCC loans up to ₹3 lakh. Additional 3% incentive for prompt repayment — making effective rate 4% vs standard 9%. Total saving: ₹15,000 on a ₹3 lakh loan over one year.',
    ],
  },
  {
    slug: 'drip-irrigation-benefits-pmksy',
    title: 'Drip Irrigation Subsidy 2024: How to Apply, Get 50-70% Subsidy Under PMKSY',
    excerpt: 'The government provides 50-90% subsidy on drip irrigation installation. Learn how to apply for the PMKSY drip irrigation subsidy, which crops are eligible, and how to install an efficient drip system.',
    category: 'irrigation',
    categoryLabel: 'Irrigation',
    author: 'AgrCalcIndia Editorial Team',
    publishDate: '2024-08-25',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    tags: ['Drip Irrigation', 'PMKSY', 'Water Conservation', 'Agriculture Subsidy'],
    relatedSlugs: ['irrigation-methods-comparison', 'water-saving-farming'],
    content: [
      'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY) provides 45-90% subsidy on micro-irrigation (drip and sprinkler) systems. This can save 40-60% water compared to flood irrigation while improving yields by 15-20%.',
      'Subsidy rates under PMKSY: SC/ST farmers: 70% for drip, 75% for sprinkler. Small & Marginal Farmers (≤2 hectares): 55% for drip, 60% for sprinkler. Other Farmers: 45% for drip, 50% for sprinkler.',
      'Eligible crops for drip irrigation subsidy: Vegetables, Fruits, Sugarcane, Cotton, Chilli, Onion, Garlic, Banana, Grapes, Pomegranate, Mango, Citrus, Flowers, and most field crops with row planting.',
      'How to apply: Step 1 — Register on your state\'s PMKSY portal (varies by state). Step 2 — Select drip irrigation scheme. Step 3 — Upload documents: Aadhaar, land records, bank passbook, photo. Step 4 — Get technical sanction from district agriculture office. Step 5 — Purchase from approved vendor. Step 6 — Claim subsidy after installation verification.',
      'Benefits of drip irrigation: Water saving of 30-70% vs flood irrigation. Yield increase of 15-50% for fruits and vegetables. Fertilizer saving of 25-30% through fertigation. Reduced weed growth. Better crop quality and uniformity.',
      'Return on investment: A drip system for 1 acre costs ₹30,000-70,000. After 60% subsidy, farmer pays ₹12,000-28,000. Water and fertilizer savings pay back this cost within 1-2 seasons. System lasts 8-10 years.',
    ],
  },
  {
    slug: 'organic-farming-certification-india',
    title: 'Organic Farming Certification India 2024: NPOP, PGS, How to Get Certified & Sell Premium',
    excerpt: 'Organic farming certification allows you to sell produce at 30-100% premium prices. Learn about NPOP and PGS-India certification processes, costs, and how to connect with organic buyers.',
    category: 'organic-farming',
    categoryLabel: 'Organic Farming',
    author: 'Dr. Meena Patel, Organic Agriculture Consultant',
    publishDate: '2024-09-20',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
    tags: ['Organic Farming', 'NPOP', 'PGS India', 'Organic Certification', 'Premium Price'],
    relatedSlugs: ['natural-farming-guide', 'organic-fertilizer-guide'],
    content: [
      'India is the world\'s largest producer of certified organic produce by number of farmers, with over 4.4 million organic farmers. Certified organic produce commands 30-100% premium over conventional produce in domestic and export markets.',
      'Two certification systems in India: NPOP (National Programme for Organic Production) — suitable for export markets, third-party certification by APEDA-accredited bodies, costs ₹15,000-40,000 per year. PGS-India (Participatory Guarantee System) — suitable for domestic markets, community-based certification, much lower cost of ₹2,000-5,000 per year.',
      'PGS-India certification process for small farmers: Form a local group of 5-50 farmers. Register on PGS-India portal (pgsindia-ncof.gov.in). Maintain organic farming diary documenting all inputs used. Peer inspection by fellow group members annually. NCOF issues certificate after 3-year conversion period.',
      'Conversion period: Land must be managed organically for 3 years before being eligible for organic certification. During conversion, no synthetic pesticides or fertilizers can be used. Government provides support of ₹50,000 per hectare under PKVY scheme for 3-year conversion.',
      'Where to sell organic produce: eNAM platform for digital trading. FPOs and organic cooperatives. Direct to urban consumers through WhatsApp groups, CSA boxes. Organic stores in cities. Government e-marketplace (GeM). Export through APEDA-registered exporters.',
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

export function getLatestPosts(limit: number = 6): BlogPost[] {
  return [...blogPosts].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()).slice(0, limit);
}
