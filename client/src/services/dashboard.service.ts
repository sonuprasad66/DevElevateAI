import { api } from "@/services/api";

export const dashboardService = {
  summary: () => api.get("/insights/dashboard-summary"),
  analytics: () => api.get("/insights/analytics"),
  skillGap: (payload: { targetRole: string; userSkills: string[] }) =>
    api.post("/insights/skill-gap", payload),

  resumes: {
    list: () => api.get("/resumes"),
    get: (id: string) => api.get(`/resumes/${id}`),
    analysis: (id: string) => api.get(`/resumes/${id}/analysis`),
    create: (formData: FormData) =>
      api.post("/resumes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    update: (id: string, payload: { title: string }) => api.put(`/resumes/${id}`, payload),
    delete: (id: string) => api.delete(`/resumes/${id}`),
  },

  projects: {
    list: (params?: Record<string, string>) => api.get("/projects", { params }),
    create: (payload: Record<string, unknown>) => api.post("/projects", payload),
    update: (id: string, payload: Record<string, unknown>) => api.put(`/projects/${id}`, payload),
    delete: (id: string) => api.delete(`/projects/${id}`),
    generate: (payload: { skills: string[]; targetRole: string }) =>
      api.post("/projects/generate", payload),
  },

  applications: {
    list: (params?: Record<string, string | number>) => api.get("/applications", { params }),
    create: (payload: Record<string, unknown>) => api.post("/applications", payload),
    update: (id: string, payload: Record<string, unknown>) =>
      api.put(`/applications/${id}`, payload),
    delete: (id: string) => api.delete(`/applications/${id}`),
  },

  interview: {
    generate: (payload: { role: string; experienceLevel: string; techStack: string[] }) =>
      api.post("/interview-prep/generate", payload),
    notes: () => api.get("/interview-prep/notes"),
    saveNote: (payload: { question: string; answer: string; feedback?: string }) =>
      api.post("/interview-prep/notes", payload),
  },

  settings: {
    updateProfile: (payload: { fullName: string; avatarUrl?: string }) =>
      api.put("/settings/profile", payload),
    changePassword: (payload: { currentPassword: string; newPassword: string }) =>
      api.put("/settings/password", payload),
    deleteAccount: () => api.delete("/settings/account"),
  },
};
