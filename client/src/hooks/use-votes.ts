import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertVote } from "@shared/routes";

// GET /api/votes/stats
export function useVoteStats() {
  return useQuery({
    queryKey: [api.votes.stats.path],
    queryFn: async () => {
      const res = await fetch(api.votes.stats.path);
      if (!res.ok) throw new Error("Failed to fetch vote stats");
      return api.votes.stats.responses[200].parse(await res.json());
    },
  });
}

// POST /api/votes
export function useCreateVote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertVote) => {
      const res = await fetch(api.votes.create.path, {
        method: api.votes.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.votes.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to record vote");
      }
      return api.votes.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate stats so the chart updates immediately
      queryClient.invalidateQueries({ queryKey: [api.votes.stats.path] });
    },
  });
}
