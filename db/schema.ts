import {
  mysqlTable,
  serial,
  varchar,
  text,
  timestamp,
} from "drizzle-orm/mysql-core";

export const announcements = mysqlTable("announcements", {
  id: serial("id").primaryKey(),
  category: varchar("category", { length: 32 }).notNull(),
  author: varchar("author", { length: 64 }).notNull(),
  title: varchar("title", { length: 120 }).notNull(),
  text: text("text").notNull(),
  contact: varchar("contact", { length: 120 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
