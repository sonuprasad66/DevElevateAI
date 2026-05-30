"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function InterviewPrepPage() {
  const [role, setRole] = useState("Backend Engineer");
  const [experienceLevel, setExperienceLevel] = useState("Mid-Level");
  const [techStack, setTechStack] = useState("Node.js, TypeScript, MongoDB");

  const generateMutation = useMutation({
    mutationFn: async () =>
      dashboardService.interview.generate({
        role,
        experienceLevel,
        techStack: techStack.split(",").map((s) => s.trim()).filter(Boolean),
      }),
  });

  const result = generateMutation.data?.data?.data as
    | {
        technicalQuestions: string[];
        behavioralQuestions: string[];
        hrQuestions: string[];
        codingChallenges: string[];
      }
    | undefined;

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="text-xl font-semibold">AI Interview Preparation</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" />
          <Input value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)} placeholder="Experience" />
          <Input value={techStack} onChange={(e) => setTechStack(e.target.value)} placeholder="Tech stack" />
          <Button onClick={() => generateMutation.mutate()}>
            {generateMutation.isPending ? "Generating..." : "Generate Questions"}
          </Button>
        </div>
      </Card>

      {result && (
        <section className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5"><h3 className="font-semibold">Technical</h3><ul className="mt-3 space-y-2 text-sm text-slate-300">{result.technicalQuestions.map((q) => <li key={q}>{q}</li>)}</ul></Card>
          <Card className="p-5"><h3 className="font-semibold">Behavioral</h3><ul className="mt-3 space-y-2 text-sm text-slate-300">{result.behavioralQuestions.map((q) => <li key={q}>{q}</li>)}</ul></Card>
          <Card className="p-5"><h3 className="font-semibold">HR</h3><ul className="mt-3 space-y-2 text-sm text-slate-300">{result.hrQuestions.map((q) => <li key={q}>{q}</li>)}</ul></Card>
          <Card className="p-5"><h3 className="font-semibold">Coding Challenges</h3><ul className="mt-3 space-y-2 text-sm text-slate-300">{result.codingChallenges.map((q) => <li key={q}>{q}</li>)}</ul></Card>
        </section>
      )}
    </div>
  );
}
