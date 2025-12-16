"use client";

import * as React from "react";
import { SnippetTag, SnippetFilters } from "@/hooks/use-snippets";

type Props = {
    filters: SnippetFilters;
    setFilters: (filters: Partial<SnippetFilters>) => void;
};

export function SnippetFiltersBar({ filters, setFilters }: Props) {
    return (
        <div
            className="
        sticky top-0 z-20 min-w-[90vw]
        border border-[var(--foreground)]/20
        bg-[var(--background)]/50 backdrop-blur-xl
        px-4 py-3
      "
        >
            <div
                className="
          flex flex-wrap items-center gap-4
          max-w-7xl mx-auto
        "
            >
                {/* --------------------------------
            ACTIVE / ARCHIVE
        -------------------------------- */}
                <div className="flex border border-[var(--foreground)]/40">
                    <FilterButton
                        active={filters.is_active !== false}
                        onClick={() => setFilters({ is_active: true })}
                    >
                        Actifs
                    </FilterButton>

                    <FilterButton
                        active={filters.is_active === false}
                        onClick={() => setFilters({ is_active: false })}
                    >
                        Archivés
                    </FilterButton>
                </div>

                {/* --------------------------------
            TAG SELECT
        -------------------------------- */}
                <select
                    value={filters.tag ?? ""}
                    onChange={(e) =>
                        setFilters({
                            tag: e.target.value
                                ? (e.target.value as SnippetTag)
                                : undefined,
                        })
                    }
                    className="
                    bg-[var(--surface)]
                    text-[var(--primary)]
                    border border-[var(--foreground)]/40
                    px-3 py-2
                    text-sm
                    outline-none
                "
                >
                    <option
                        value=""
                        className="bg-[var(--surface)] text-[var(--foreground)]"
                    >
                        Tous les tags
                    </option>

                    {Object.values(SnippetTag).map((tag) => (
                        <option
                            key={tag}
                            value={tag}
                            className="bg-[var(--surface)] text-[var(--foreground)]"
                        >
                            {tag}
                        </option>
                    ))}
                </select>


                {/* --------------------------------
            SEARCH
        -------------------------------- */}
                <input
                    type="text"
                    value={filters.search ?? ""}
                    onChange={(e) => setFilters({ search: e.target.value })}
                    placeholder="Rechercher…"
                    className="
            flex-1 min-w-[200px]
            bg-transparent
            border-b border-[var(--foreground)]/50
            px-2 py-2
            text-sm
            text-[var(--foreground)]
            placeholder:text-[var(--foreground)]/40
            outline-none
          "
                />
            </div>
        </div>
    );
}

/* ========================================
   BUTTON
======================================== */
function FilterButton({
    active,
    onClick,
    children,
}: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            onClick={onClick}
            className={`
        px-4 py-2 text-xs uppercase tracking-widest
        transition
        ${active
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "text-[var(--foreground)] hover:bg-[var(--foreground)]/10"
                }
      `}
        >
            {children}
        </button>
    );
}
