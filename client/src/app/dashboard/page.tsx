"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const StatCard = ({ title, value }: { title: string; value: string | number }) => (
  <Card className="p-5">
    <p className="text-sm text-slate-400">{title}</p>
    <p className="mt-2 text-2xl font-semibold text-cyan-300">{value}</p>
  </Card>
);

export default function DashboardPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: async () => {
      const res = await dashboardService.summary();
      return res.data.data as {
        resumeAtsScore: number;
        applicationsCount: number;
        interviewReadiness: number;
        skillGapPercentage: number;
        aiRecommendations: string[];
        recentActivity: string[];
      };
    },
  });

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return <Card className="p-5 text-rose-300">Failed to load dashboard summary.</Card>;
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Resume ATS Score" value={`${data.resumeAtsScore}%`} />
        <StatCard title="Applications Count" value={data.applicationsCount} />
        <StatCard title="Interview Readiness" value={`${data.interviewReadiness}%`} />
        <StatCard title="Skill Gap" value={`${data.skillGapPercentage}%`} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="text-lg font-semibold">AI Recommendations</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {data.aiRecommendations.map((item) => (
              <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">{item}</li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {data.recentActivity.map((item) => (
              <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">{item}</li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
