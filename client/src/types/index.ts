export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
}

export interface Resume {
  _id: string;
  title: string;
  atsScore: number;
  aiFeedback: string[];
  extractedText: string;
  createdAt: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  status: "planned" | "in-progress" | "completed";
  githubUrl?: string;
  liveUrl?: string;
  aiGenerated: boolean;
}

export interface Application {
  _id: string;
  company: string;
  role: string;
  status: "Applied" | "Interview" | "Rejected" | "Offer" | "Ghosted";
  salary?: number;
  notes?: string;
}
