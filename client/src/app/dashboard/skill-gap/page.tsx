"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SkillGapPage() {
  const [targetRole, setTargetRole] = useState("Senior Backend Engineer");
  const [skills, setSkills] = useState("Node.js, TypeScript, Express, MongoDB");

  const analysisMutation = useMutation({
    mutationFn: async () =>
      dashboardService.skillGap({
        targetRole,
        userSkills: skills.split(",").map((s) => s.trim()).filter(Boolean),
      }),
  });

  const data = analysisMutation.data?.data?.data as
    | {
        missingSkills: string[];
        roadmap: string[];
        certifications: string[];
        projectRecommendations: string[];
      }
    | undefined;

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="text-xl font-semibold">Skill Gap Analysis</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <Input value={targetRole} onChange={(e) => setTargetRole(e.target.value)} placeholder="Target role" />
          <Input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Your skills" />
          <Button onClick={() => analysisMutation.mutate()}>
            {analysisMutation.isPending ? "Analyzing..." : "Analyze Skills"}
          </Button>
        </div>
      </Card>

      {data && (
        <section className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <h3 className="font-semibold">Missing Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">{data.missingSkills.map((s) => <span key={s} className="rounded-full border border-amber-300/40 bg-amber-500/10 px-3 py-1 text-xs text-amber-200">{s}</span>)}</div>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold">Recommended Certifications</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">{data.certifications.map((s) => <li key={s}>{s}</li>)}</ul>
          </Card>
          <Card className="p-5 lg:col-span-2">
            <h3 className="font-semibold">Learning Roadmap</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">{data.roadmap.map((s) => <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">{s}</li>)}</ul>
          </Card>
        </section>
      )}
    </div>
  );
}
