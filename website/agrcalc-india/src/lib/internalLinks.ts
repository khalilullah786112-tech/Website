/**
 * Internal Linking Engine
 * Scans article content / page context and returns related tools + states.
 * Also provides a utility to auto-inject hyperlinks into HTML content.
 */

import { allTools } from '@/data/tools';
import { statesData } from '@/data/states';

export interface InternalLink {
  text: string;
  slug: string;
  type: 'tool' | 'state';
}

// ------------------------------------------------------------------
// 1. Keyword map — tool slugs → trigger keywords
// ------------------------------------------------------------------
const TOOL_KEYWORDS: Record<string, string[]> = {
  'acre-to-bigha': ['acre', 'bigha', 'land conversion', 'land unit'],
  'acre-to-hectare': ['acre', 'hectare', 'land area'],
  'acre-to-kanal': ['kanal', 'acre', 'punjab land'],
  'acre-to-guntha': ['guntha', 'acre', 'maharashtra land'],
  'fertilizer-npk-calculator': ['fertilizer', 'npk', 'nitrogen', 'phosphorus', 'potassium', 'urea', 'dap'],
  'crop-yield-calculator': ['yield', 'crop yield', 'productivity', 'harvest'],
  'crop-profit-loss-calculator': ['profit', 'loss', 'income', 'earnings', 'revenue'],
  'seed-rate-calculator': ['seed rate', 'seeding', 'germination', 'seeds per acre'],
  'irrigation-water-requirement': ['irrigation', 'water requirement', 'watering', 'drip', 'sprinkler'],
  'drip-irrigation-designer': ['drip irrigation', 'micro irrigation', 'emitter', 'lateral'],
  'dairy-feed-calculator': ['dairy', 'cattle feed', 'milk production', 'IOFC', 'cow feed'],
  'poultry-feed-calculator': ['poultry', 'broiler', 'layer feed', 'FCR', 'chicken'],
  'farm-loan-emi-calculator': ['loan', 'EMI', 'KCC', 'Kisan Credit Card', 'interest', 'bank'],
  'solar-pump-roi-calculator': ['solar pump', 'PM-KUSUM', 'solar energy', 'ROI', 'payback'],
  'pm-kisan-eligibility-checker': ['PM Kisan', 'Kisan Samman', 'eligibility', 'farmer scheme'],
  'pm-kisan-installment-calculator': ['installment', 'PM Kisan', '2000', 'Kisan'],
  'pm-fasal-bima-calculator': ['fasal bima', 'crop insurance', 'PMFBY', 'insurance premium'],
  'agriculture-subsidy-estimator': ['subsidy', 'government grant', 'equipment subsidy'],
  'agriculture-loan-emi-calculator': ['agriculture loan', 'kisan loan', 'farm loan EMI'],
  'tractor-loan-emi-calculator': ['tractor', 'tractor loan', 'tractor EMI', 'farm equipment'],
};

// State keywords — state slugs → trigger keywords
const STATE_KEYWORDS: Record<string, string[]> = {
  'uttar-pradesh': ['uttar pradesh', 'UP', 'yogi', 'lucknow', 'ganga belt'],
  'bihar': ['bihar', 'patna', 'mithila', 'bhagalpur'],
  'punjab': ['punjab', 'ludhiana', 'amritsar', 'wheat belt', 'granary'],
  'haryana': ['haryana', 'gurugram', 'ambala', 'kurukshetra'],
  'rajasthan': ['rajasthan', 'jaipur', 'jodhpur', 'arid', 'desert farming'],
  'madhya-pradesh': ['madhya pradesh', 'MP', 'bhopal', 'indore'],
  'maharashtra': ['maharashtra', 'mumbai', 'pune', 'nagpur', 'vidarbha'],
  'gujarat': ['gujarat', 'ahmedabad', 'surat', 'cotton belt'],
  'west-bengal': ['west bengal', 'kolkata', 'WB', 'bengal'],
  'odisha': ['odisha', 'bhubaneswar', 'cuttack'],
  'jharkhand': ['jharkhand', 'ranchi', 'chotanagpur'],
  'chhattisgarh': ['chhattisgarh', 'raipur', 'bastar'],
  'tamil-nadu': ['tamil nadu', 'chennai', 'coimbatore', 'madurai'],
  'telangana': ['telangana', 'hyderabad', 'warangal'],
  'andhra-pradesh': ['andhra pradesh', 'AP', 'vijayawada', 'guntur'],
  'karnataka': ['karnataka', 'bangalore', 'mysore', 'hubli'],
  'kerala': ['kerala', 'thiruvananthapuram', 'kochi', 'coconut'],
  'assam': ['assam', 'guwahati', 'silchar', 'brahmaputra', 'tea'],
  'himachal-pradesh': ['himachal', 'shimla', 'dharamsala', 'apple'],
  'uttarakhand': ['uttarakhand', 'dehradun', 'haridwar', 'hilly farming'],
};

// ------------------------------------------------------------------
// 2. Get related tools for a given content blob or explicit crop/topic
// ------------------------------------------------------------------
export function getRelatedTools(
  content: string,
  options: { max?: number; excludeSlug?: string } = {}
): InternalLink[] {
  const { max = 6, excludeSlug } = options;
  const lower = content.toLowerCase();
  const scores: Map<string, number> = new Map();

  for (const [slug, keywords] of Object.entries(TOOL_KEYWORDS)) {
    if (slug === excludeSlug) continue;
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw.toLowerCase())) score++;
    }
    if (score > 0) scores.set(slug, score);
  }

  const sorted = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([slug]) => slug);

  return sorted
    .map(slug => {
      const tool = allTools.find(t => t.slug === slug);
      return tool ? { text: tool.name, slug, type: 'tool' as const } : null;
    })
    .filter((x): x is InternalLink => x !== null);
}

// ------------------------------------------------------------------
// 3. Get related states for a given content blob
// ------------------------------------------------------------------
export function getRelatedStates(
  content: string,
  options: { max?: number; excludeSlug?: string } = {}
): InternalLink[] {
  const { max = 4, excludeSlug } = options;
  const lower = content.toLowerCase();
  const scores: Map<string, number> = new Map();

  for (const [slug, keywords] of Object.entries(STATE_KEYWORDS)) {
    if (slug === excludeSlug) continue;
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw.toLowerCase())) score++;
    }
    if (score > 0) scores.set(slug, score);
  }

  const sorted = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([slug]) => slug);

  return sorted
    .map(slug => {
      const state = statesData.find(s => s.slug === slug);
      return state ? { text: state.name, slug, type: 'state' as const } : null;
    })
    .filter((x): x is InternalLink => x !== null);
}

// ------------------------------------------------------------------
// 4. Auto-inject hyperlinks into HTML content string
// ------------------------------------------------------------------
export function injectInternalLinks(
  html: string,
  lang: string,
  options: { maxLinks?: number } = {}
): string {
  const { maxLinks = 8 } = options;
  let result = html;
  let injected = 0;

  // Build a sorted list of all candidates (longest keyword first to avoid partial matches)
  const candidates: Array<{ keyword: string; href: string; text: string }> = [];

  for (const [slug, keywords] of Object.entries(TOOL_KEYWORDS)) {
    for (const kw of keywords.slice(0, 2)) { // use top 2 keywords only
      candidates.push({ keyword: kw, href: `/${lang}/tool/${slug}`, text: kw });
    }
  }

  for (const [slug, keywords] of Object.entries(STATE_KEYWORDS)) {
    for (const kw of keywords.slice(0, 1)) {
      candidates.push({ keyword: kw, href: `/${lang}/state/${slug}`, text: kw });
    }
  }

  // Sort longest first to avoid partial replacements
  candidates.sort((a, b) => b.keyword.length - a.keyword.length);

  const alreadyLinked = new Set<string>();

  for (const { keyword, href } of candidates) {
    if (injected >= maxLinks) break;
    if (alreadyLinked.has(keyword.toLowerCase())) continue;

    // Don't inject inside existing <a> tags
    const regex = new RegExp(
      `(?<!<a[^>]*>)(?<![\\w-])(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\w-])(?![^<]*</a>)`,
      'i'
    );

    if (regex.test(result)) {
      result = result.replace(
        regex,
        `<a href="${href}" class="text-primary hover:underline font-medium">$1</a>`
      );
      alreadyLinked.add(keyword.toLowerCase());
      injected++;
    }
  }

  return result;
}

// ------------------------------------------------------------------
// 5. Get popular tools for homepage / sidebar (independent of content)
// ------------------------------------------------------------------
export function getPopularTools(max = 8): InternalLink[] {
  return allTools
    .filter(t => t.popular)
    .slice(0, max)
    .map(t => ({ text: t.name, slug: t.slug, type: 'tool' as const }));
}

// ------------------------------------------------------------------
// 6. Get related articles by slug list (for tool/state pages)
// ------------------------------------------------------------------
export function buildRelatedToolsSection(
  toolSlug: string,
  category: string,
  max = 6
): InternalLink[] {
  // Find tools in same category first, then fill with popular ones
  const sameCategory = allTools
    .filter(t => t.category === category && t.slug !== toolSlug)
    .slice(0, max)
    .map(t => ({ text: t.name, slug: t.slug, type: 'tool' as const }));

  if (sameCategory.length >= max) return sameCategory;

  const extra = allTools
    .filter(t => t.popular && t.slug !== toolSlug && !sameCategory.find(c => c.slug === t.slug))
    .slice(0, max - sameCategory.length)
    .map(t => ({ text: t.name, slug: t.slug, type: 'tool' as const }));

  return [...sameCategory, ...extra];
}
