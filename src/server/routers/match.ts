import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";
import { rankCreators, type BrandRequirements } from "@/lib/matching";

export const matchRouter = createTRPCRouter({
  findCreators: protectedProcedure
    .input(
      z.object({
        categories: z.array(z.string()).min(1),
        minFollowers: z.number().positive().optional(),
        maxFollowers: z.number().positive().optional(),
        minEngagementRate: z.number().min(0).max(1).optional(),
        targetGeos: z.array(z.string()).optional(),
        requiredPlatforms: z.array(z.string()).optional(),
        limit: z.number().min(1).max(50).default(20),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { limit, ...requirements } = input;

      const creators = await ctx.prisma.creatorProfile.findMany({ take: 500 });

      const ranked = rankCreators(
        creators.map((c) => ({
          id: c.id,
          // Map Prisma field names → matching-algorithm field names
          categories: c.niche,
          followerCount: c.followerCount,
          engagementRate: c.engagementRate,
          audienceGeoTop: c.audienceGeo,
          audienceAgeRange: [18, 35] as [number, number],
          averageViews: c.avgViews,
          platforms: c.channels,
        })),
        requirements as BrandRequirements,
      );

      return ranked.slice(0, limit);
    }),
});
