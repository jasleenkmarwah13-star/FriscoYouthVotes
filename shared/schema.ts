import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const votes = pgTable("votes", {
  id: serial("id").primaryKey(),
  ageVerified: boolean("age_verified").notNull(),
  institution: text("institution").notNull(),
  voteStatus: text("vote_status").notNull(), // 'early', 'election_day', 'not_voted'
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVoteSchema = createInsertSchema(votes).omit({ 
  id: true, 
  createdAt: true 
});

export type Vote = typeof votes.$inferSelect;
export type InsertVote = z.infer<typeof insertVoteSchema>;

export const INSTITUTIONS = [
  "Centennial High School",
  "Emerson High School",
  "Frisco High School",
  "Heritage High School",
  "Independence High School",
  "Lebanon Trail High School",
  "Liberty High School",
  "Lone Star High School",
  "Memorial High School",
  "Panther Creek High School",
  "Reedy High School",
  "Wakeland High School",
  "Collin College",
  "UNT Frisco",
  "Other"
] as const;

export const VOTE_STATUS = [
  "Early Voting (Jan 14-27)",
  "Election Day (Jan 31)",
  "Haven't Voted Yet"
] as const;
