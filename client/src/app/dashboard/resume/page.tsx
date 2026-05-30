"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { dashboardService } from "@/services/dashboard.service";
import { Resume } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResumePage() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["resumes"],
    queryFn: async () => {
      const res = await dashboardService.resumes.list();
      return (res.data.data || []) as Resume[];
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async () => {
      if (!file) {
        throw new Error("Please select a resume file");
      }
      const formData = new FormData();
      formData.append("title", title || file.name);
      formData.append("resume", file);
      return dashboardService.resumes.create(formData);
    },
    onSuccess: () => {
      toast.success("Resume uploaded");
      setTitle("");
      setFile(null);
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => dashboardService.resumes.delete(id),
    onSuccess: () => {
      toast.success("Resume deleted");
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
    },
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    uploadMutation.mutate();
  };

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="text-xl font-semibold">Resume Management</h2>
        <p className="mt-1 text-sm text-slate-300">Upload PDF or DOCX and get ATS-aware AI insights.</p>

        <form className="mt-4 grid gap-3 md:grid-cols-3" onSubmit={onSubmit}>
          <Input placeholder="Resume title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="file:mr-3 file:rounded-md file:border-0 file:bg-cyan-400/20 file:px-2 file:py-1 file:text-cyan-200"
          />
          <Button type="submit" disabled={uploadMutation.isPending}>
            {uploadMutation.isPending ? "Uploading..." : "Upload Resume"}
          </Button>
        </form>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {isLoading && <Card className="p-5">Loading resumes...</Card>}
        {!isLoading && (!data || data.length === 0) && (
          <Card className="p-5 text-slate-300">No resumes yet. Upload your first resume to begin analysis.</Card>
        )}
        {data?.map((resume) => (
          <Card key={resume._id} className="p-5">
            <p className="text-xs text-slate-400">ATS Score</p>
            <p className="text-2xl font-semibold text-cyan-300">{resume.atsScore}%</p>
            <h3 className="mt-3 text-lg font-semibold">{resume.title}</h3>
            <p className="mt-1 text-xs text-slate-400">{new Date(resume.createdAt).toLocaleDateString()}</p>
            <div className="mt-4 flex gap-2">
              <Link href={`/dashboard/resume/${resume._id}/analysis`}>
                <Button size="sm">Analyze</Button>
              </Link>
              <Button size="sm" variant="danger" onClick={() => deleteMutation.mutate(resume._id)}>
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
