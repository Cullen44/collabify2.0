import { createTRPCRouter } from "../trpc";
import { postingsRouter } from "./postings";
import { connectionsRouter } from "./connections";
import { profilesRouter } from "./profiles";
import { matchRouter } from "./match";
import { paymentsRouter } from "./payments";
import { notificationsRouter } from "./notifications";
import { pillarRouter } from "./pillar";
import { usersRouter } from "./users";

export const appRouter = createTRPCRouter({
  users: usersRouter,
  postings: postingsRouter,
  connections: connectionsRouter,
  profiles: profilesRouter,
  match: matchRouter,
  payments: paymentsRouter,
  notifications: notificationsRouter,
  pillar: pillarRouter,
});

export type AppRouter = typeof appRouter;
