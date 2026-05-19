import * as cheerio from "cheerio";

export interface PillarCreator {
  id: string;
  name: string;
  handle: string;
  platform: string;
  followerCount: number;
  engagementRate: number;
  categories: string[];
  bio: string;
  avatarUrl: string;
  profileUrl: string;
}

const BASE_URL = process.env.PILLAR_BASE_URL ?? "";
const API_KEY = process.env.PILLAR_API_KEY ?? "";

async function pillarFetch(path: string): Promise<Response> {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "User-Agent": "Collabify/1.0",
    },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Pillar fetch failed: ${res.status} ${res.statusText}`);
  return res;
}

/** Fetch a creator profile page and extract structured data via Cheerio. */
export async function scrapeCreatorProfile(profileUrl: string): Promise<Partial<PillarCreator>> {
  const res = await fetch(profileUrl, {
    headers: { "User-Agent": "Collabify/1.0" },
    next: { revalidate: 3600 },
  });
  const html = await res.text();
  const $ = cheerio.load(html);

  return {
    name: $("h1").first().text().trim() || undefined,
    bio: $("[data-bio]").text().trim() || $("meta[name='description']").attr("content") || undefined,
    avatarUrl: $("img[data-avatar]").attr("src") || undefined,
  };
}

/** Search creators via Pillar API (adjust endpoint to match actual API). */
export async function searchPillarCreators(query: string, limit = 20): Promise<PillarCreator[]> {
  if (!BASE_URL || !API_KEY) {
    console.warn("Pillar credentials not configured — returning empty results");
    return [];
  }
  const res = await pillarFetch(`/api/v1/creators?q=${encodeURIComponent(query)}&limit=${limit}`);
  const data = (await res.json()) as { creators: PillarCreator[] };
  return data.creators ?? [];
}
