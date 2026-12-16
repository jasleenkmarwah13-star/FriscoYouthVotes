import { db } from "./db";
import { votes, type InsertVote, type Vote } from "@shared/schema";
import { sql } from "drizzle-orm";

export interface IStorage {
  createVote(vote: InsertVote): Promise<Vote>;
  getVoteStats(): Promise<{ institution: string; count: number; status: string }[]>;
}

export class DatabaseStorage implements IStorage {
  async createVote(insertVote: InsertVote): Promise<Vote> {
    if (!db) {
      throw new Error("Database storage is not configured");
    }
    const [vote] = await db.insert(votes).values(insertVote).returning();
    return vote;
  }

  async getVoteStats(): Promise<{ institution: string; count: number; status: string }[]> {
    if (!db) {
      throw new Error("Database storage is not configured");
    }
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

export class MemoryStorage implements IStorage {
  private votes: Vote[] = [];

  async createVote(insertVote: InsertVote): Promise<Vote> {
    const vote: Vote = {
      id: this.votes.length + 1,
      ageVerified: insertVote.ageVerified,
      institution: insertVote.institution,
      voteStatus: insertVote.voteStatus,
      createdAt: new Date(),
    };
    this.votes.push(vote);
    return vote;
  }

  async getVoteStats(): Promise<{ institution: string; count: number; status: string }[]> {
    const totals = new Map<string, number>();

    for (const vote of this.votes) {
      const key = `${vote.institution}\u0000${vote.voteStatus}`;
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }

    return Array.from(totals.entries()).map(([key, count]) => {
      const [institution, status] = key.split("\u0000");
      return { institution, status, count };
    });
  }
}

export const storage = db ? new DatabaseStorage() : new MemoryStorage();
