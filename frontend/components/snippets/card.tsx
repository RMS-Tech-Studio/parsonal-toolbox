"use client";

import * as React from "react";
import { Pencil, Trash2 } from "lucide-react";

import { Snippet } from "@/hooks/use-snippets";
import { SNIPPET_TAG_COLORS } from "@/lib/snippet-colors";
import SnippetCodeModal from "@/components/snippets/code-modal";

type SnippetCardProps = {
  snippet: Snippet;
  onEdit: (snippet: Snippet) => void;
  onRequestDelete: (snippet: Snippet) => void;
};

export default function SnippetCard({
  snippet,
  onEdit,
  onRequestDelete,
}: SnippetCardProps) {
  const [showCode, setShowCode] = React.useState(false);

  const mainTag = snippet.tags[0] ?? "autre";
  const colors = SNIPPET_TAG_COLORS[mainTag];

  return (
    <>
      {/* CARD */}
      <div
        onClick={() => setShowCode(true)}
        style={{
          backgroundColor: colors.bg,
          borderColor: colors.border,
        }}
        className="
          relative
          cursor-pointer
          rounded-2xl
          border
          p-6
          backdrop-blur-xl
          transition
          hover:scale-[1.01]
        "
      >
        {/* ACTIONS */}
        <div
          className="absolute top-4 right-4 flex gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onEdit(snippet)}
            className="p-2 rounded-md hover:bg-white/10"
            title="Modifier"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onRequestDelete(snippet)}
            className="p-2 rounded-md hover:bg-red-500/20 text-red-400"
            title="Supprimer"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* TITLE */}
        <h3
          className="text-lg font-title mb-2"
          style={{ color: colors.text }}
        >
          {snippet.title}
        </h3>

        {/* DESCRIPTION */}
        {snippet.description && (
          <p className="text-sm text-[var(--foreground)]/70 line-clamp-3">
            {snippet.description}
          </p>
        )}

        {/* TAGS */}
        <div className="mt-4 flex flex-wrap gap-2">
          {snippet.tags.map((tag) => (
            <span
              key={tag}
              style={{
                borderColor: colors.border,
                color: colors.text,
              }}
              className="
                text-xs
                uppercase
                tracking-widest
                border
                px-2 py-1
                rounded-full
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* CODE MODAL */}
      <SnippetCodeModal
        open={showCode}
        snippet={snippet}
        onClose={() => setShowCode(false)}
      />
    </>
  );
}
