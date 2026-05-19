/**
 * Smart Match — scoring algorithm for brand ↔ creator pairing.
 *
 * Each dimension is weighted and normalised to [0, 1].
 * Final score is a weighted average in [0, 1]; threshold defined by MATCH_SCORE_THRESHOLD env var.
 */

export interface CreatorProfile {
  id: string;
  categories: string[];
  followerCount: number;
  engagementRate: number;  // 0–1
  audienceGeoTop: string[];
  audienceAgeRange: [number, number];
  averageViews: number;
  platforms: string[];
}

export interface BrandRequirements {
  categories: string[];
  minFollowers?: number;
  maxFollowers?: number;
  minEngagementRate?: number;
  targetGeos?: string[];
  targetAgeRange?: [number, number];
  requiredPlatforms?: string[];
}

export interface MatchResult {
  creatorId: string;
  score: number;
  breakdown: {
    category: number;
    audience: number;
    engagement: number;
    platform: number;
  };
}

const WEIGHTS = { category: 0.35, audience: 0.25, engagement: 0.25, platform: 0.15 };

function jaccardSimilarity(a: string[], b: string[]): number {
  if (!a.length || !b.length) return 0;
  const setA = new Set(a.map((s) => s.toLowerCase()));
  const setB = new Set(b.map((s) => s.toLowerCase()));
  const arrA = Array.from(setA);
  const intersection = arrA.filter((x) => setB.has(x)).length;
  const union = new Set(Array.from(setA).concat(Array.from(setB))).size;
  return intersection / union;
}

function scoreFollowers(count: number, min?: number, max?: number): number {
  if (min !== undefined && count < min) return 0;
  if (max !== undefined && count > max) return Math.max(0, 1 - (count - max) / max);
  return 1;
}

function scoreEngagement(rate: number, minRate?: number): number {
  if (!minRate) return rate;                 // higher is always better
  return rate >= minRate ? 1 : rate / minRate;
}

function scoreGeo(creatorGeos: string[], targetGeos?: string[]): number {
  if (!targetGeos?.length) return 1;
  return jaccardSimilarity(creatorGeos, targetGeos);
}

function scorePlatform(creatorPlatforms: string[], required?: string[]): number {
  if (!required?.length) return 1;
  return jaccardSimilarity(creatorPlatforms, required);
}

export function scoreMatch(creator: CreatorProfile, requirements: BrandRequirements): MatchResult {
  const category = jaccardSimilarity(creator.categories, requirements.categories);
  const audience =
    (scoreFollowers(creator.followerCount, requirements.minFollowers, requirements.maxFollowers) +
      scoreGeo(creator.audienceGeoTop, requirements.targetGeos)) /
    2;
  const engagement = scoreEngagement(creator.engagementRate, requirements.minEngagementRate);
  const platform = scorePlatform(creator.platforms, requirements.requiredPlatforms);

  const score =
    category * WEIGHTS.category +
    audience * WEIGHTS.audience +
    engagement * WEIGHTS.engagement +
    platform * WEIGHTS.platform;

  return { creatorId: creator.id, score, breakdown: { category, audience, engagement, platform } };
}

export function rankCreators(
  creators: CreatorProfile[],
  requirements: BrandRequirements,
  threshold = Number(process.env.MATCH_SCORE_THRESHOLD ?? 0.65),
): MatchResult[] {
  return creators
    .map((c) => scoreMatch(c, requirements))
    .filter((r) => r.score >= threshold)
    .sort((a, b) => b.score - a.score);
}
