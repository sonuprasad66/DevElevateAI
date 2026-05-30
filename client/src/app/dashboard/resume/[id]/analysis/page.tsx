"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Card } from "@/components/ui/card";

export default function ResumeAnalysisPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["resume-analysis", id],
    queryFn: async () => {
      const res = await dashboardService.resumes.analysis(id);
      return res.data.data as {
        atsScore: number;
        strengths: string[];
        weaknesses: string[];
        missingKeywords: string[];
        improvements: string[];
        recruiterReadability: number;
      };
    },
    enabled: !!id,
  });

  if (isLoading) return <Card className="p-5">Analyzing resume...</Card>;
  if (isError || !data) return <Card className="p-5 text-rose-300">Failed to analyze resume.</Card>;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <Card className="p-5"><p className="text-sm text-slate-400">ATS Score</p><p className="text-3xl font-bold text-cyan-300">{data.atsScore}%</p></Card>
        <Card className="p-5"><p className="text-sm text-slate-400">Readability</p><p className="text-3xl font-bold text-emerald-300">{data.recruiterReadability}%</p></Card>
        <Card className="p-5"><p className="text-sm text-slate-400">Missing Keywords</p><p className="text-3xl font-bold text-amber-300">{data.missingKeywords.length}</p></Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="text-lg font-semibold">Strengths</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">{data.strengths.map((s) => <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">{s}</li>)}</ul>
        </Card>
        <Card className="p-5">
          <h3 className="text-lg font-semibold">Weaknesses</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">{data.weaknesses.map((s) => <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">{s}</li>)}</ul>
        </Card>
      </section>

      <Card className="p-5">
        <h3 className="text-lg font-semibold">Recommended Improvements</h3>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">{data.improvements.map((s) => <li key={s} className="rounded-lg border border-cyan-300/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-100">{s}</li>)}</ul>
      </Card>
    </div>
  );
}
