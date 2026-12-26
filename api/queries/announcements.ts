import { desc, eq } from "drizzle-orm";
import { getDb } from "./connection";
import { announcements } from "@db/schema";

export async function listAnnouncements(category?: string) {
  const db = getDb();
  if (category) {
    return db
      .select()
      .from(announcements)
      .where(eq(announcements.category, category))
      .orderBy(desc(announcements.createdAt))
      .limit(100);
  }
  return db
    .select()
    .from(announcements)
    .orderBy(desc(announcements.createdAt))
    .limit(100);
}

export async function createAnnouncement(input: {
  category: string;
  author: string;
  title: string;
  text: string;
  contact?: string;
}) {
  const db = getDb();
  await db.insert(announcements).values({
    category: input.category,
    author: input.author,
    title: input.title,
    text: input.text,
    contact: input.contact || null,
  });
  return { ok: true as const };
}
