"use client";

import { Snippet } from "@/hooks/use-snippets";
import { Trash2, Archive, X } from "lucide-react";

type DeleteSnippetModalProps = {
  snippet: Snippet;
  open: boolean;
  onClose: () => void;
  onSoftDelete: (snippet: Snippet) => Promise<void>;
  onForceDelete: (snippet: Snippet) => Promise<void>;
};

export default function DeleteSnippetModal({
  snippet,
  open,
  onClose,
  onSoftDelete,
  onForceDelete,
}: DeleteSnippetModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-[var(--background)]/70 p-6 backdrop-blur-xl">
        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-title text-red-400">
            Supprimer le snippet
          </h2>
          <button onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* CONTENT */}
        <p className="mb-6 text-sm text-[var(--foreground)]/70">
          Que souhaitez-vous faire avec{" "}
          <span className="font-medium text-[var(--foreground)]">
            “{snippet.title}”
          </span>{" "}
          ?
        </p>

        {/* ACTIONS */}
        <div className="flex flex-col gap-3">
          {/* SOFT DELETE */}
          <button
            onClick={async () => {
              await onSoftDelete(snippet);
              onClose();
            }}
            className="
              flex items-center justify-center gap-2
              border border-[var(--foreground)]/30
              px-4 py-2
              text-sm
              hover:bg-white/10
            "
          >
            <Archive size={16} />
            Archiver (soft delete)
          </button>

          {/* FORCE DELETE */}
          <button
            onClick={async () => {
              await onForceDelete(snippet);
              onClose();
            }}
            className="
              flex items-center justify-center gap-2
              border border-red-500/50
              px-4 py-2
              text-sm
              text-red-400
              hover:bg-red-500/10
            "
          >
            <Trash2 size={16} />
            Supprimer définitivement
          </button>

          {/* CANCEL */}
          <button
            onClick={onClose}
            className="mt-2 text-xs text-[var(--foreground)]/60 hover:underline"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}
