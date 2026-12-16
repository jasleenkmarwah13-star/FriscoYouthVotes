import { z } from 'zod';
import { insertVoteSchema, votes, type InsertVote } from './schema';

export type { InsertVote };

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  votes: {
    create: {
      method: 'POST' as const,
      path: '/api/votes',
      input: insertVoteSchema,
      responses: {
        201: z.custom<typeof votes.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    stats: {
      method: 'GET' as const,
      path: '/api/votes/stats',
      responses: {
        200: z.array(z.object({
          institution: z.string(),
          count: z.number(),
          status: z.string()
        })),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
