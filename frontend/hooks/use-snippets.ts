"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import type {
  Snippet,
  SnippetQuery,
  SnippetCreate,
  SnippetUpdate,
} from "@/types/snippet";

export function useSnippets(query: SnippetQuery) {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔄 Load list
  const loadSnippets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams(
        Object.entries(query)
          .filter(([, v]) => v !== undefined && v !== "")
          .map(([k, v]) => [k, String(v)])
      );

      const data = await api.get<Snippet[]>(
        `/snippets?${params.toString()}`
      );
      setSnippets(data);
    } catch (e: any) {
      setError(e.message || "Erreur chargement snippets");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    loadSnippets();
  }, [loadSnippets]);

 const updateSnippet = async (id: number, data: SnippetUpdate) => {
  const updated = await api.patch<Snippet, SnippetUpdate>(
    `/snippets/${id}`,
    data
  );

  setSnippets((prev) =>
    prev.map((s) => (s.id === id ? updated : s))
  );
};


  // 🗑 Delete
  const deleteSnippet = async (id: number) => {
    await api.delete(`/snippets/${id}`);
    setSnippets((prev) => prev.filter((s) => s.id !== id));
  };

  // ➕ Create (optionnel mais utile)
  const createSnippet = async (data: SnippetCreate) => {
    const created = await api.post<Snippet, SnippetCreate>(
      "/snippets",
      data
    );
    setSnippets((prev) => [created, ...prev]);
  };

  return {
    snippets,
    loading,
    error,
    reload: loadSnippets,
    updateSnippet,
    deleteSnippet,
    createSnippet,
  };
}
