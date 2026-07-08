import { pgTable, serial, text, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const artistTable = pgTable("artist", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sealSvg: text("seal_svg").notNull(),
  favoriteColors: jsonb("favorite_colors").notNull().$type<string[]>(),
  personality: jsonb("personality").notNull().$type<{
    confidence: number;
    curiosity: number;
    chaos: number;
    patience: number;
    minimalism: number;
    aggression: number;
    warmth: number;
    precision: number;
    energy: number;
  }>(),
  currentMood: text("current_mood").notNull().default("contemplative"),
  currentPeriod: text("current_period"),
  birthTimestamp: timestamp("birth_timestamp").notNull().defaultNow(),
});

export const insertArtistSchema = createInsertSchema(artistTable).omit({ id: true });
export type InsertArtist = z.infer<typeof insertArtistSchema>;
export type Artist = typeof artistTable.$inferSelect;
