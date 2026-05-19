import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const usersRouter = createTRPCRouter({
  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1, "Name is required").max(100),
        role: z.enum(["CREATOR", "BRAND"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.user.upsert({
        where: { email: ctx.user.email! },
        update: { name: input.name, role: input.role },
        create: {
          id: ctx.user.id,
          email: ctx.user.email!,
          name: input.name,
          role: input.role,
        },
      });
    }),

  me: protectedProcedure.query(async ({ ctx }) => {
    return ctx.prisma.user.findUnique({
      where: { id: ctx.user.id },
      select: { id: true, email: true, name: true, role: true, avatarUrl: true },
    });
  }),
});
