import { pgTable, serial, text, integer, timestamp, jsonb, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const paintingsTable = pgTable("paintings", {
  id: serial("id").primaryKey(),
  museumNumber: text("museum_number").notNull(),
  seed: real("seed").notNull(),
  title: text("title").notNull(),
  completedAt: timestamp("completed_at").notNull().defaultNow(),
  duration: integer("duration").notNull(),
  strokeCount: integer("stroke_count").notNull(),
  mood: text("mood").notNull(),
  dominantColors: jsonb("dominant_colors").notNull().$type<string[]>(),
  palette: jsonb("palette").notNull().$type<string[]>(),
  period: text("period"),
  viewerCount: integer("viewer_count").notNull().default(0),
  thumbnailData: text("thumbnail_data"),
  isExtraordinary: boolean("is_extraordinary").notNull().default(false),
  strokeHistory: jsonb("stroke_history").notNull().$type<unknown[]>().default([]),
});

export const insertPaintingSchema = createInsertSchema(paintingsTable).omit({ id: true });
export type InsertPainting = z.infer<typeof insertPaintingSchema>;
export type Painting = typeof paintingsTable.$inferSelect;
