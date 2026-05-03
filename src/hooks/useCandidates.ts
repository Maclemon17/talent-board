"use client";

import { useState, useEffect, useCallback } from "react";
import type { Candidate } from "@/types";
import { candidateApi } from "@/lib/api";

interface UseCandidatesReturn {
  candidates: Candidate[];
  total: number;
  page: number;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
  setPage: (page: number) => void;
}

export function useCandidates(perPage = 10): UseCandidatesReturn {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [total, setTotal]           = useState(0);
  const [page, setPage]             = useState(1);
  const [isLoading, setIsLoading]   = useState(true);
  const [error, setError]           = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await candidateApi.list(page, perPage);
      setCandidates(res.data);
      setTotal(res.total);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load applications."
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, perPage]);

  useEffect(() => { fetch(); }, [fetch]);

  return { candidates, total, page, isLoading, error, refetch: fetch, setPage };
}
