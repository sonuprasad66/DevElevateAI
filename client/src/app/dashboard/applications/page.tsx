"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";
import { Application } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const statuses: Application["status"][] = ["Applied", "Interview", "Rejected", "Offer", "Ghosted"];

export default function ApplicationsPage() {
  const queryClient = useQueryClient();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const { data } = useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      const res = await dashboardService.applications.list({ page: 1, limit: 50 });
      return (res.data.data?.items || []) as Application[];
    },
  });

  const createMutation = useMutation({
    mutationFn: async () =>
      dashboardService.applications.create({
        company,
        role,
        status: "Applied",
        notes: "Applied through careers page",
      }),
    onSuccess: async () => {
      setCompany("");
      setRole("");
      await queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });

  const grouped = useMemo(() => {
    const buckets = new Map<string, Application[]>();
    statuses.forEach((status) => buckets.set(status, []));
    (data || []).forEach((item) => {
      buckets.get(item.status)?.push(item);
    });
    return buckets;
  }, [data]);

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="grid gap-3 md:grid-cols-3">
          <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" />
          <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" />
          <Button onClick={() => createMutation.mutate()} disabled={createMutation.isPending || !company || !role}>
            Add Application
          </Button>
        </div>
      </Card>

      <section className="grid gap-4 lg:grid-cols-5">
        {statuses.map((status) => (
          <Card key={status} className="p-4">
            <h3 className="mb-3 text-sm font-semibold text-cyan-200">{status}</h3>
            <div className="space-y-2">
              {grouped.get(status)?.length ? (
                grouped.get(status)?.map((item) => (
                  <div key={item._id} className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <p className="text-sm font-medium">{item.company}</p>
                    <p className="text-xs text-slate-300">{item.role}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400">No items</p>
              )}
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
