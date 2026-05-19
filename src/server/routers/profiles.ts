import { z } from "zod";
import { Prisma } from "@prisma/client";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";

function creatorTier(followerCount: number) {
  if (followerCount < 10_000) return "NANO" as const;
  if (followerCount < 50_000) return "MICRO" as const;
  if (followerCount < 200_000) return "RISING" as const;
  return "ESTABLISHED" as const;
}

const createCreatorInput = z.object({
  displayName: z.string().min(1).max(60),
  handle: z
    .string()
    .min(2)
    .max(30)
    .regex(/^[a-z0-9_]+$/, "Only lowercase letters, numbers, and underscores"),
  bio: z.string().max(500).optional(),
  platforms: z.array(z.string()).min(1),
  nicheTags: z.array(z.string()).min(1),
  followerCount: z.number().int().min(0),
  engagementRate: z.number().min(0).max(100),
  audienceAgeMin: z.number().int().min(13).max(65).optional(),
  audienceAgeMax: z.number().int().min(13).max(65).optional(),
  audienceGender: z
    .object({
      male: z.number().min(0).max(100),
      female: z.number().min(0).max(100),
      other: z.number().min(0).max(100),
    })
    .optional(),
  audienceGeo: z.array(z.string()),
  firstDealRateCents: z.number().int().min(0),
  standardRateCents: z.number().int().min(0),
  pillarUrl: z.string().nullable().optional(),
  exclusions: z.array(z.string()),
});

const createBrandInput = z.object({
  companyName: z.string().min(1).max(100),
  website: z.string().url().optional().or(z.literal("")),
  industry: z.string().min(1),
  description: z.string().max(1000).optional(),
  logoUrl: z.string().url().nullable().optional(),
  targetAgeMin: z.number().int().min(13).max(65).optional(),
  targetAgeMax: z.number().int().min(13).max(65).optional(),
  targetGender: z.string().optional(),
  targetGeo: z.array(z.string()),
  preferredChannels: z.array(z.string()).min(1),
  budgetMinCents: z.number().int().min(0),
  budgetMaxCents: z.number().int().min(0),
  minEngagementRate: z.number().min(0).max(100),
  exclusions: z.array(z.string()),
});

export const profilesRouter = createTRPCRouter({
  checkHandle: publicProcedure
    .input(z.object({ handle: z.string() }))
    .query(async ({ ctx, input }) => {
      const existing = await ctx.prisma.creatorProfile.findUnique({
        where: { handle: input.handle },
        select: { id: true },
      });
      return { available: !existing };
    }),

  createCreator: protectedProcedure
    .input(createCreatorInput)
    .mutation(async ({ ctx, input }) => {
      const isEmerging = input.followerCount < 50_000;
      const tier = creatorTier(input.followerCount);
      const gender = input.audienceGender
        ? (input.audienceGender as Prisma.InputJsonValue)
        : Prisma.JsonNull;

      const fields = {
        displayName: input.displayName,
        handle: input.handle,
        bio: input.bio ?? null,
        channels: input.platforms,
        niche: input.nicheTags,
        tier,
        followerCount: input.followerCount,
        engagementRate: input.engagementRate,
        audienceAgeMin: input.audienceAgeMin ?? null,
        audienceAgeMax: input.audienceAgeMax ?? null,
        audienceGender: gender,
        audienceGeo: input.audienceGeo,
        firstDealRateCents: input.firstDealRateCents,
        rateCardCents: input.standardRateCents,
        pillarUrl: input.pillarUrl ?? null,
        exclusions: input.exclusions,
        isEmerging,
        onboardingComplete: true,
      };

      return ctx.prisma.creatorProfile.upsert({
        where: { userId: ctx.user.id },
        update: fields,
        create: { userId: ctx.user.id, ...fields },
      });
    }),

  createBrand: protectedProcedure
    .input(createBrandInput)
    .mutation(async ({ ctx, input }) => {
      const fields = {
        companyName: input.companyName,
        website: input.website || null,
        industry: input.industry,
        description: input.description ?? null,
        logoUrl: input.logoUrl ?? null,
        targetAudience: input.targetGeo,
        targetAgeMin: input.targetAgeMin ?? null,
        targetAgeMax: input.targetAgeMax ?? null,
        targetGender: input.targetGender ?? null,
        preferredChannels: input.preferredChannels,
        budgetMinCents: input.budgetMinCents,
        budgetMaxCents: input.budgetMaxCents,
        minEngagementRate: input.minEngagementRate,
        exclusions: input.exclusions,
        onboardingComplete: true,
      };

      return ctx.prisma.brandProfile.upsert({
        where: { userId: ctx.user.id },
        update: fields,
        create: { userId: ctx.user.id, ...fields },
      });
    }),
});
