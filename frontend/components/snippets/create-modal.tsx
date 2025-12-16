"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

import CreateSnippetForm from "@/components/snippets/create-snippet-form";
import { SNIPPET_TAG_COLORS } from "@/lib/snippet-colors";
import { SnippetTag } from "@/hooks/use-snippets";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

export default function CreateSnippetModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const [activeTag, setActiveTag] = useState<SnippetTag>(SnippetTag.AUTRE);

  useEffect(() => {
    if (!open) return;

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  const colors = SNIPPET_TAG_COLORS[activeTag];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div
        style={{
          backgroundColor: colors.bg,
          borderColor: colors.border,
        }}
        className="
          relative z-10
          flex w-full flex-col
          border
          backdrop-blur-xl
          transition-colors

          /* mobile */
          h-[100dvh]
          rounded-none
          px-4 py-6

          /* tablet+ */
          md:h-auto
          md:max-h-[90vh]
          md:max-w-4xl
          md:rounded-2xl
          md:px-10 md:py-8
        "
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="
            absolute right-4 top-4
            md:right-6 md:top-6
            text-[var(--foreground)]/60
            hover:text-[var(--foreground)]
          "
        >
          <X size={20} />
        </button>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto pt-8 md:pt-0">
          <CreateSnippetForm
            onSuccess={() => {
              onCreated?.();
              onClose();
            }}
            onTagChange={setActiveTag}
          />
        </div>
      </div>
    </div>
  );
}
