import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const pillarRouter = createTRPCRouter({
  // Stub — full implementation in Prompt 10.1.
  // When live, this will scrape pillar.io for verified follower/engagement stats
  // and update followerCount, engagementRate, and avgViews on the creator profile.
  scrape: protectedProcedure
    .input(z.object({ profileId: z.string(), url: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Verify the caller owns this profile
      await ctx.prisma.creatorProfile.findFirstOrThrow({
        where: { id: input.profileId, userId: ctx.user.id },
        select: { id: true },
      });

      return { ok: true, profileId: input.profileId, scheduled: true };
    }),
});
