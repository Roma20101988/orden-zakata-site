import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { CATEGORY_IDS } from "@contracts/announcements";
import {
  createAnnouncement,
  listAnnouncements,
} from "./queries/announcements";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),

  announcements: createRouter({
    list: publicQuery
      .input(z.object({ category: z.enum(CATEGORY_IDS).optional() }))
      .query(({ input }) => listAnnouncements(input.category)),

    create: publicQuery
      .input(
        z.object({
          category: z.enum(CATEGORY_IDS),
          author: z.string().trim().min(2).max(64),
          title: z.string().trim().min(3).max(120),
          text: z.string().trim().min(5).max(2000),
          contact: z.string().trim().max(120).optional(),
        }),
      )
      .mutation(({ input }) => createAnnouncement(input)),
  }),
});

export type AppRouter = typeof appRouter;
