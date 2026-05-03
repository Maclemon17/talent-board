import type {
  Candidate,
  ApplicationFormData,
  ApiResponse,
  PaginatedResponse,
  ApplicationStatus,
} from "@/types";

const API_BASE = "/api";

// ─── Fetch Helper ─────────────────────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(err.message ?? `HTTP ${res.status}`);
  }

  return res.json();
}

// ─── Candidate API ────────────────────────────────────────────────────────────

export const candidateApi = {
  /** Fetch paginated list of applications */
  list: (page = 1, perPage = 10): Promise<PaginatedResponse<Candidate>> =>
    apiFetch(`/candidates?page=${page}&perPage=${perPage}`),

  /** Fetch single candidate by ID */
  getById: (id: string): Promise<ApiResponse<Candidate>> =>
    apiFetch(`/candidates/${id}`),

  /** Submit a new application */
  create: (data: ApplicationFormData): Promise<ApiResponse<Candidate>> =>
    apiFetch("/candidates", {
      method: "POST",
      body: JSON.stringify({
        ...data,
        experience: Number(data.experience),
        status: "pending" as ApplicationStatus,
        appliedAt: new Date().toISOString(),
      }),
    }),

  /** Update application status */
  updateStatus: (
    id: string,
    status: ApplicationStatus
  ): Promise<ApiResponse<Candidate>> =>
    apiFetch(`/candidates/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  /** Delete an application */
  delete: (id: string): Promise<ApiResponse<null>> =>
    apiFetch(`/candidates/${id}`, { method: "DELETE" }),
};
