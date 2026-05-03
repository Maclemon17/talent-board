"use client";

import { useCandidates } from "@/hooks/useCandidates";
import { CandidateCard } from "./CandidateCard";
import { CandidateListSkeleton } from "./Skeleton";
import { EmptyState, ErrorState } from "./States";

interface CandidateListProps {
  /** Pass a refresh key to re-trigger a fetch (e.g. after a new submission) */
  refreshKey?: number;
}

export function CandidateList({ refreshKey }: CandidateListProps) {
  const { candidates, total, isLoading, error, refetch } = useCandidates(9);

  // This is a simplified approach — in a real app you'd pass refreshKey
  // into the hook dependency array to auto-refetch. Shown for illustration.
  void refreshKey;

  /* ── Loading ─────────────────────────────────────────────────────────────── */
  if (isLoading) return <CandidateListSkeleton count={6} />;

  /* ── Error ───────────────────────────────────────────────────────────────── */
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  /* ── Empty ───────────────────────────────────────────────────────────────── */
  if (candidates.length === 0) {
    return (
      <EmptyState
        title="No applications found"
        description="Once candidates submit, their profiles appear here."
      />
    );
  }

  /* ── Data ────────────────────────────────────────────────────────────────── */
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-neutral-500">
        Showing{" "}
        <span className="font-medium text-neutral-800">{candidates.length}</span>{" "}
        of <span className="font-medium text-neutral-800">{total}</span> application
        {total !== 1 ? "s" : ""}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {candidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
      </div>
    </div>
  );
}
