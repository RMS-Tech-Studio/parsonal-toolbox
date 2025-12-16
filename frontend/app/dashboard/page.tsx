"use client";

import React, { useState } from "react";

import Header from "@/components/dashboard/header";
import { BGPattern } from "@/components/ui/bg-pattern";

import { useSnippets, Snippet } from "@/hooks/use-snippets";
import { api } from "@/lib/api";

import { SnippetFiltersBar } from "@/components/dashboard/fsearch-filter";
import { SnippetsStatsBar } from "@/components/snippets/stats-bar";
import CreateSnippetModal from "@/components/snippets/create-modal";
import EditSnippetModal from "@/components/snippets/edit-modal";
import DeleteSnippetModal from "@/components/snippets/delete-modal";
import SnippetCard from "@/components/snippets/card";
import AuthGuard from "@/components/auth-guard";

export default function Page() {
  const { snippets, filters, setFilters, refresh } = useSnippets({
    is_active: true,
  });

  const [createOpen, setCreateOpen] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState<Snippet | null>(null);
  const [deletingSnippet, setDeletingSnippet] = useState<Snippet | null>(null);

  /* --------------------------------------------------
     ACTIONS
  -------------------------------------------------- */

  const toggleActive = async (snippet: Snippet) => {
    await api.patch(`/snippets/${snippet.id}`, {
      is_active: !snippet.is_active,
    });
    refresh();
  };

  const softDelete = async (snippet: Snippet) => {
    await api.delete(`/snippets/${snippet.id}`);
    refresh();
  };

  const forceDelete = async (snippet: Snippet) => {
    await api.delete(`/snippets/${snippet.id}/force`);
    refresh();
  };

  return (
    <AuthGuard>
    <div className="relative flex h-screen flex-col overflow-hidden">
      {/* BACKGROUND */}
      <BGPattern variant="dots" mask="fade-edges" fill="var(--foreground)" />

      {/* HEADER */}
      <Header />

      {/* FILTER BAR */}
      <div className="relative z-10 px-6 pt-6">
        <SnippetFiltersBar filters={filters} setFilters={setFilters} />
      </div>

      {/* CONTENT */}
      <main className="relative z-10 flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {snippets.map((snippet) => (
            <SnippetCard
              key={snippet.id}
              snippet={snippet}
              onEdit={setEditingSnippet}
              onRequestDelete={setDeletingSnippet}
            />
          ))}

          {snippets.length === 0 && (
            <p className="col-span-full text-center text-sm text-[var(--foreground)]/60">
              Aucun snippet trouvé.
            </p>
          )}
        </div>
      </main>

      {/* STATS BAR */}
      <SnippetsStatsBar
        snippets={snippets}
        onCreate={() => setCreateOpen(true)}
      />

      {/* CREATE MODAL */}
      <CreateSnippetModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={refresh}
      />

      {/* EDIT MODAL */}
      {editingSnippet && (
        <EditSnippetModal
          snippet={editingSnippet}
          open={true}
          onClose={() => setEditingSnippet(null)}
          onUpdated={refresh}
        />
      )}

      {/* DELETE MODAL */}
      {deletingSnippet && (
        <DeleteSnippetModal
          snippet={deletingSnippet}
          open={true}
          onClose={() => setDeletingSnippet(null)}
          onSoftDelete={softDelete}
          onForceDelete={forceDelete}
        />
      )}
    </div>
    </AuthGuard>
  );
}
