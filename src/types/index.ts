export type { AppRouter } from "@/server/routers/_app";

/* ── Shared domain types ─────────────────────────────────────────────────── */

export type Platform = "instagram" | "tiktok" | "youtube" | "twitter" | "linkedin" | "pinterest";

export type UserRole = "brand" | "creator" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: Date;
}

export interface PaginatedResponse<T> {
  items: T[];
  nextCursor?: string;
}

export interface ApiError {
  message: string;
  code?: string;
}

/* ── Flash Board ─────────────────────────────────────────────────────────── */

export interface FlashPost {
  id: string;
  title: string;
  body: string;
  budget?: number;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

/* ── Campaigns ───────────────────────────────────────────────────────────── */

export type CampaignStatus = "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED";

export interface Campaign {
  id: string;
  name: string;
  description?: string;
  budget: number;
  status: CampaignStatus;
  startDate: Date;
  endDate: Date;
  categories: string[];
  brandId: string;
  createdAt: Date;
}

/* ── UGC Marketplace ─────────────────────────────────────────────────────── */

export interface UgcListing {
  id: string;
  title: string;
  description: string;
  ratePerPost: number;
  categories: string[];
  sampleUrls: string[];
  creatorId: string;
  createdAt: Date;
}

/* ── Smart Match ─────────────────────────────────────────────────────────── */

export interface MatchScore {
  creatorId: string;
  score: number;
  breakdown: {
    category: number;
    audience: number;
    engagement: number;
    platform: number;
  };
}
