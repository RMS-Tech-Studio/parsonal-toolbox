"use client";

import { useState } from "react";
import { useSnippets } from "@/hooks/use-snippets";
import type { Snippet, SnippetQuery } from "@/types/snippet";
import { motion, AnimatePresence } from "framer-motion";

import SnippetCard from "@/components/snippets/snippet-card";
import SnippetSearchBar from "@/components/snippets/snippet-search-bar";
import SnippetEditModal from "@/components/snippets/snippet-edit-modal";
import SnippetCreateModal from "@/components/snippets/snippet-create-modal";
import AppHeader from "@/components/app-header";
import EmptyState from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { GradientBackground } from "@/components/ui/gradient-background";

export default function SnippetsPage() {
  const [query, setQuery] = useState<SnippetQuery>({});
  const [view, setView] = useState<"grid" | "list">("grid");
  const [editing, setEditing] = useState<Snippet | null>(null);
  const [creating, setCreating] = useState(false);

  const {
    snippets,
    loading,
    error,
    createSnippet,
    updateSnippet,
    deleteSnippet,
  } = useSnippets(query);

  const handleDelete = async (id: number) => {
    try {
      await deleteSnippet(id);
      toast.success("Snippet supprimÃ©");
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  };

  const handleToggleFavorite = async (snippet: Snippet) => {
    try {
      await updateSnippet(snippet.id, {
        is_favorite: !snippet.is_favorite,
      });
      toast.success(
        snippet.is_favorite ? "RetirÃ© des favoris" : "AjoutÃ© aux favoris"
      );
    } catch {
      toast.error("Erreur lors de la mise Ã  jour");
    }
  };

  return (
    <GradientBackground >
      <div className="min-h-screen min-w-[95vw]">
        <AppHeader />

        <main className="mx-auto max-w-7xl px-4 py-8 space-y-6">
          {/* Search & Actions */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <SnippetSearchBar
                value={query}
                onChange={setQuery}
                view={view}
                onViewChange={setView}
              />
            </div>

            <Button onClick={() => setCreating(true)} size="lg" className="gap-2">
              <Plus className="w-4 h-4" />
              Nouveau snippet
            </Button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-gray-300" />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && snippets.length === 0 && (
            <EmptyState onCreateClick={() => setCreating(true)} />
          )}

          {/* Snippets Grid/List */}
          {!loading && !error && snippets.length > 0 && (
            <motion.div
              layout
              className={
                view === "grid"
                  ? "grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                  : "space-y-3"
              }
            >
              <AnimatePresence mode="popLayout">
                {snippets.map((snippet, index) => (
                  <motion.div
                    key={snippet.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <SnippetCard
                      snippet={snippet}
                      view={view}
                      onEdit={() => setEditing(snippet)}
                      onDelete={() => handleDelete(snippet.id)}
                      onToggleFavorite={() => handleToggleFavorite(snippet)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </main>
      </div>

      {/* Modals */}
      {editing && (
        <SnippetEditModal
          snippet={editing}
          open
          onClose={() => setEditing(null)}
          onSave={async (data) => {
            try {
              await updateSnippet(editing.id, data);
              toast.success("Snippet mis Ã  jour");
              setEditing(null);
            } catch {
              toast.error("Erreur lors de la mise Ã  jour");
            }
          }}
        />
      )}

      {creating && (
        <SnippetCreateModal
          open
          onClose={() => setCreating(false)}
          onCreate={async (data) => {
            try {
              await createSnippet(data);
              toast.success("Snippet crÃ©Ã©");
              setCreating(false);
            } catch {
              toast.error("Erreur lors de la crÃ©ation");
            }
          }}
        />
      )}
    </GradientBackground>
  );
}