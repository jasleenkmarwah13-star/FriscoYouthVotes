import { db } from "./db";
import { votes, type InsertVote, type Vote } from "@shared/schema";
import { sql } from "drizzle-orm";

export interface IStorage {
  createVote(vote: InsertVote): Promise<Vote>;
  getVoteStats(): Promise<{ institution: string; count: number; status: string }[]>;
}

export class DatabaseStorage implements IStorage {
  async createVote(insertVote: InsertVote): Promise<Vote> {
    const [vote] = await db.insert(votes).values(insertVote).returning();
    return vote;
  }

  async getVoteStats(): Promise<{ institution: string; count: number; status: string }[]> {
    // Aggregate counts by institution and status
    const result = await db
      .select({
        institution: votes.institution,
        status: votes.voteStatus,
        count: sql<number>`count(*)`.mapWith(Number),
      })
      .from(votes)
      .groupBy(votes.institution, votes.voteStatus);
    
    return result;
  }
}

export const storage = new DatabaseStorage();
