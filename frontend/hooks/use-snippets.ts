"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";

/* =========================================================
   ENUM (ALIGNÉ AVEC SnippetTag BACKEND)
========================================================= */
export enum SnippetTag {
  TERMINAL_POWERSHELL = "terminal_powershell",
  TERMINAL_LINUX = "terminal_linux",
  GIT = "git",
  COMPONENTS = "components",
  PYTHON = "python",
  TYPESCRIPT = "typescript",
  DOCKER = "docker",
  PME = "pme",
  NGINX = "nginx",
  AUTRE = "autre",
}

/* =========================================================
   TYPES (ALIGNÉS AVEC SnippetOut)
========================================================= */
export type Snippet = {
  id: number;
  title: string;
  description?: string | null;
  code: string;
  tags: SnippetTag[];
  is_active: boolean;
  slug: string;
  created_at: string;
  updated_at?: string | null;
  deleted_at?: string | null;
};

/* =========================================================
   FILTERS (ALIGNÉS AVEC SnippetFilter)
========================================================= */
export type SnippetFilters = {
  tag?: SnippetTag;
  is_active?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
};

export type SnippetCreatePayload = {
  title: string;
  description?: string;
  code: string;
  tags: SnippetTag[];
  is_active: boolean;
};

/* =========================================================
   HOOK
========================================================= */
export function useSnippets(initialFilters: SnippetFilters = {}) {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [filters, setFilters] = useState<SnippetFilters>({
    limit: 10,
    offset: 0,
    ...initialFilters,
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /* -------------------------------------------------------
     FETCH
  ------------------------------------------------------- */
  const fetchSnippets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await api.get<Snippet[]>("/snippets", {
        params: filters,
      });
      setSnippets(res.data);
    } catch (e) {
      setError("Erreur lors du chargement des snippets");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  

  /* -------------------------------------------------------
     AUTO FETCH
  ------------------------------------------------------- */
  useEffect(() => {
    fetchSnippets();
  }, [fetchSnippets]);

  /* -------------------------------------------------------
     CREATE
  ------------------------------------------------------- */
  const createSnippet = useCallback(async (payload: SnippetCreatePayload) => {
    try {
      const res = await api.post<Snippet>("/snippets", payload);
      setSnippets((prev) => [res.data, ...prev]); // optimistic
      return res.data;
    } catch (e) {
      throw new Error("Erreur lors de la création du snippet");
    }
  }, []);

  /* -------------------------------------------------------
   UPDATE (PATCH)
------------------------------------------------------- */
const updateSnippet = useCallback(
  async (id: number, payload: Partial<SnippetCreatePayload>) => {
    try {
      const res = await api.patch<Snippet>(`/snippets/${id}`, payload);

      setSnippets((prev) =>
        prev.map((s) => (s.id === id ? res.data : s))
      );

      return res.data;
    } catch (e) {
      throw new Error("Erreur lors de la mise à jour du snippet");
    }
  },
  []
);


  /* -------------------------------------------------------
     HELPERS
  ------------------------------------------------------- */
  const refresh = () => fetchSnippets();

  const updateFilters = (partial: Partial<SnippetFilters>) => {
    setFilters((prev) => ({
      ...prev,
      ...partial,
      offset: partial.offset ?? 0,
    }));
  };

  return {
    snippets,
    filters,
    loading,
    error,
    refresh,
    setFilters: updateFilters,
    createSnippet,
    updateSnippet,
  };
}
