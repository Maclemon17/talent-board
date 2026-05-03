// ─── Domain Types ────────────────────────────────────────────────────────────

export type ApplicationStatus =
  | "pending"
  | "reviewing"
  | "interview"
  | "offered"
  | "rejected";

export interface Candidate {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  experience: number; // years
  portfolioUrl?: string;
  coverLetter: string;
  status: ApplicationStatus;
  appliedAt: string; // ISO
}

export interface ApplicationFormData {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  portfolioUrl: string;
  coverLetter: string;
}

export interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  role?: string;
  experience?: string;
  coverLetter?: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
}
