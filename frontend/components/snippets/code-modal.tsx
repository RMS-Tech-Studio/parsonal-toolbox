"use client";

import * as React from "react";
import { X, Copy, Check } from "lucide-react";
import { Snippet } from "@/hooks/use-snippets";

export default function SnippetCodeModal({
  snippet,
  open,
  onClose,
}: {
  snippet: Snippet;
  open: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = React.useState(false);

  if (!open) return null;

  const copyCode = async () => {
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className="
          relative z-10
          w-full max-w-3xl
          rounded-2xl
          border border-[var(--foreground)]/25
          bg-[var(--background)]/50
          backdrop-blur-xl
          p-6
        "
      >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-title text-lg">{snippet.title}</h2>

          <div className="flex gap-2">
            <button
              onClick={copyCode}
              className="p-2 rounded-md hover:bg-white/10"
              title="Copier le code"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-md hover:bg-white/10"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* CODE */}
        <pre
          className="
            max-h-[60vh]
            overflow-auto
            rounded-xl
            border border-[var(--foreground)]/20
            bg-black/30
            p-4
            text-sm
            font-mono
            text-[var(--foreground)]
          "
        >
          <code>{snippet.code}</code>
        </pre>
      </div>
    </div>
  );
}
