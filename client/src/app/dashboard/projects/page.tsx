"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Project } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const { data } = useQuery({
    queryKey: ["projects", search],
    queryFn: async () => {
      const res = await dashboardService.projects.list(search ? { search } : undefined);
      return (res.data.data || []) as Project[];
    },
  });

  const generateMutation = useMutation({
    mutationFn: async () =>
      dashboardService.projects.generate({
        targetRole: "Full Stack Engineer",
        skills: ["TypeScript", "Node.js", "React", "MongoDB"],
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search project ideas" />
          <Button onClick={() => generateMutation.mutate()} disabled={generateMutation.isPending}>
            {generateMutation.isPending ? "Generating..." : "Generate AI Projects"}
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data?.length ? (
          data.map((project) => (
            <Card key={project._id} className="p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <Badge className="text-cyan-200">{project.status}</Badge>
              </div>
              <p className="mt-2 text-sm text-slate-300">{project.description}</p>
              {project.aiGenerated && <p className="mt-3 text-xs text-cyan-300">AI generated idea</p>}
            </Card>
          ))
        ) : (
          <Card className="p-5 text-slate-300">No projects found. Generate suggestions to get started.</Card>
        )}
      </div>
    </div>
  );
}
