"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Card } from "@/components/ui/card";
import { TrendChartCard } from "@/components/charts/chart-card";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const colors = ["#22d3ee", "#3b82f6", "#10b981", "#f59e0b", "#f43f5e"];

export default function AnalyticsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const res = await dashboardService.analytics();
      return res.data.data as {
        applicationsPerMonth: Array<{ month: string; applications: number }>;
        atsScoreTrend: Array<{ index: number; score: number }>;
        applicationStatuses: Array<{ status: string; count: number }>;
        skillProgress: Array<{ skill: string; progress: number }>;
      };
    },
  });

  if (isLoading || !data) return <Card className="p-5">Loading analytics...</Card>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <TrendChartCard title="Applications Per Month" data={data.applicationsPerMonth} dataKey="applications" xKey="month" />
        <TrendChartCard title="ATS Score Trend" data={data.atsScoreTrend} dataKey="score" xKey="index" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <h3 className="mb-4 text-sm font-medium text-slate-300">Application Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.applicationStatuses} dataKey="count" nameKey="status" outerRadius={90}>
                  {data.applicationStatuses.map((item, i) => (
                    <Cell key={item.status} fill={colors[i % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="mb-4 text-sm font-medium text-slate-300">Skill Progress</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.skillProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="skill" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="progress" fill="#22d3ee" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
