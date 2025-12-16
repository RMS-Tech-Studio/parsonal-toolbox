"use client";

import * as React from "react";
import { Snippet } from "@/hooks/use-snippets";
import { Plus } from "lucide-react";

type Props = {
  snippets: Snippet[];
  onCreate?: () => void;
};

export function SnippetsStatsBar({ snippets, onCreate }: Props) {
  const { activeCount, archivedCount, byTag } = React.useMemo(() => {
    const active = snippets.filter((s) => s.is_active).length;
    const archived = snippets.length - active;

    const tagsCount: Record<string, number> = {};
    snippets.forEach((s) => {
      s.tags.forEach((tag) => {
        tagsCount[tag] = (tagsCount[tag] ?? 0) + 1;
      });
    });

    return {
      activeCount: active,
      archivedCount: archived,
      byTag: tagsCount,
    };
  }, [snippets]);

  return (
    <div
      className="
        fixed bottom-4 left-1/2 -translate-x-1/2
        z-50
        w-[calc(100%-2rem)]
        max-w-7xl
      "
    >
      <div
        className="
          border border-[var(--foreground)]/20
          bg-[var(--background)]/50
          backdrop-blur-xl
          rounded-2xl
          px-6 py-4
          flex flex-col gap-4
          md:flex-row md:items-center md:justify-between
          shadow-lg
        "
      >
        {/* LEFT */}
        <div className="flex gap-6 text-sm">
          <Stat label="Actifs" value={activeCount} />
          <Stat label="Archivés" value={archivedCount} />
        </div>

        {/* CENTER */}
        <div className="flex flex-wrap gap-3 justify-center text-xs">
          {Object.entries(byTag).map(([tag, count]) => (
            <span
              key={tag}
              className="
                border border-[var(--foreground)]/40
                px-3 py-1
                rounded-full
                bg-[var(--background)]/40
                text-[var(--foreground)]/80
              "
            >
              {tag} · {count}
            </span>
          ))}
        </div>

        {/* RIGHT */}
        <button
          onClick={onCreate}
          className="
            inline-flex items-center gap-2
            border border-[var(--foreground)]/80
            px-4 py-2
            uppercase text-xs tracking-widest
            text-[var(--foreground)]
            transition
            hover:bg-[var(--foreground)]
            hover:text-[var(--background)]
          "
        >
          <Plus size={16} />
          Créer
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------- */
function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col">
      <span className="uppercase tracking-widest text-[10px] text-[var(--foreground)]/60">
        {label}
      </span>
      <span className="text-lg font-semibold text-[var(--foreground)]">
        {value}
      </span>
    </div>
  );
}
