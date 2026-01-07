import { useVoteStats } from "@/hooks/use-votes";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts";
import { Trophy, Users, Vote as VoteIcon } from "lucide-react";

export default function Stats() {
  const { data: stats, isLoading } = useVoteStats();

  // Process data for charts
  // Group by institution and sum counts
  const institutionData = stats?.reduce((acc, curr) => {
    const existing = acc.find(item => item.institution === curr.institution);
    if (existing) {
      existing.count += curr.count;
    } else {
      acc.push({ institution: curr.institution, count: curr.count });
    }
    return acc;
  }, [] as { institution: string, count: number }[])
  .sort((a, b) => b.count - a.count); // Sort descending

  const totalVotes = institutionData?.reduce((sum, item) => sum + item.count, 0) || 0;
  const topSchool = institutionData?.[0]?.institution || "No votes yet";

  // Colors for bars (cycling through theme colors)
  const colors = ["hsl(222, 47%, 11%)", "hsl(350, 80%, 55%)", "hsl(215, 25%, 70%)", "hsl(222, 47%, 25%)"];

  if (isLoading) {
    return (
      <Layout>
        <div className="space-y-6">
          <Skeleton className="h-12 w-64 mx-auto mb-8" />
          <div className="grid md:grid-cols-3 gap-6">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-primary font-display mb-2">Live Turnout Tracker</h1>
          <p className="text-muted-foreground">Real-time participation by institution</p>
        </div>

        {/* KPIs */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-primary text-primary-foreground border-none shadow-lg">
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-white/10 rounded-full">
                <VoteIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="text-3xl font-black">{totalVotes}</div>
                <div className="text-sm opacity-80 font-medium uppercase tracking-wider">Total Youth Votes</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent border-t-4 shadow-lg">
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-accent/10 rounded-full text-accent">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <div className="text-lg font-bold leading-tight line-clamp-2">{topSchool}</div>
                <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider mt-1">Leading Turnout</div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-muted rounded-full text-foreground">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <div className="text-3xl font-black">{institutionData?.length || 0}</div>
                <div className="text-sm text-muted-foreground font-bold uppercase tracking-wider">Schools Active</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Chart */}
        <Card className="shadow-xl shadow-black/5 border-border/60">
          <CardHeader>
            <CardTitle className="font-display text-xl">Votes by Institution</CardTitle>
            <CardDescription>Schools ranked by student participation count</CardDescription>
          </CardHeader>
          <CardContent className="h-[500px] w-full pt-4">
            {institutionData && institutionData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={institutionData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} opacity={0.3} />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="institution" 
                    type="category" 
                    width={150} 
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    interval={0}
                  />
                  <Tooltip 
                    cursor={{ fill: "transparent" }}
                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {institutionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                    <LabelList dataKey="count" position="right" fill="hsl(var(--foreground))" fontSize={12} fontWeight="bold" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                <BarChart3 className="w-16 h-16 mb-4" />
                <p>No votes recorded yet. Be the first!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

// Import icon locally for empty state
import { BarChart3 } from "lucide-react";
