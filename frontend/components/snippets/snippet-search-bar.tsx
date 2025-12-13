"use client";

import type { Language, SnippetQuery } from "@/types/snippet";
import { SNIPPET_TYPES, LANGUAGES } from "@/lib/snippet-options";
import { Search, Star, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { SnippetType } from "@/types/snippet";

interface SnippetSearchBarProps {
  value: SnippetQuery;
  onChange: (v: SnippetQuery) => void;
  view: "grid" | "list";
  onViewChange: (v: "grid" | "list") => void;
}

export default function SnippetSearchBar({
  value,
  onChange,
  view,
  onViewChange,
}: SnippetSearchBarProps) {
  const activeFiltersCount = [
    value.snippet_type,
    value.language,
    value.is_favorite,
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col gap-3">
      {/* Main search bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/50" />
          <Input
            placeholder="Rechercher un snippet…"
            className="pl-10"
            value={value.q || ""}
            onChange={(e) =>
              onChange({ ...value, q: e.target.value || undefined })
            }
          />
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
          <Button
            variant="ghost"
            size="icon"
            className={view === "grid" ? "bg-background" : ""}
            onClick={() => onViewChange("grid")}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={view === "list" ? "bg-background" : ""}
            onClick={() => onViewChange("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>

        {/* Advanced Filters */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="gap-2 relative">
              <SlidersHorizontal className="w-4 h-4" />
              Filtres
              {activeFiltersCount > 0 && (
                <Badge
                  variant="secondary"
                  className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Type de snippet</h4>
                <Select
                  value={value.snippet_type || "all"}
                  onValueChange={(val) =>
                    onChange({
                      ...value,
                      snippet_type: val === "all" ? undefined : (val as SnippetType),

                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tous les types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les types</SelectItem>
                    {SNIPPET_TYPES.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <h4 className="font-medium mb-2">Langage</h4>
                <Select
                  value={value.language || "all"}
                  onValueChange={(val) =>
                    onChange({
                      ...value,
                      language: val === "all" ? undefined : (val as Language),
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tous les langages" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les langages</SelectItem>
                    {LANGUAGES.map((l) => (
                      <SelectItem key={l.value} value={l.value}>
                        {l.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Button
                  variant={value.is_favorite ? "default" : "outline"}
                  className="w-full gap-2"
                  onClick={() =>
                    onChange({
                      ...value,
                      is_favorite: !value.is_favorite || undefined,
                    })
                  }
                >
                  <Star
                    className={`w-4 h-4 ${
                      value.is_favorite ? "fill-current" : ""
                    }`}
                  />
                  Favoris uniquement
                </Button>
              </div>

              {activeFiltersCount > 0 && (
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => onChange({})}
                >
                  Réinitialiser les filtres
                </Button>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Active filters badges */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.snippet_type && (
            <Badge variant="secondary" className="gap-1">
              Type: {SNIPPET_TYPES.find((t) => t.value === value.snippet_type)?.label}
              <button
                onClick={() => onChange({ ...value, snippet_type: undefined })}
                className="ml-1 hover:text-foreground"
              >
                ×
              </button>
            </Badge>
          )}
          {value.language && (
            <Badge variant="secondary" className="gap-1">
              Langage: {LANGUAGES.find((l) => l.value === value.language)?.label}
              <button
                onClick={() => onChange({ ...value, language: undefined })}
                className="ml-1 hover:text-foreground"
              >
                ×
              </button>
            </Badge>
          )}
          {value.is_favorite && (
            <Badge variant="secondary" className="gap-1">
              <Star className="w-3 h-3 fill-current" />
              Favoris
              <button
                onClick={() => onChange({ ...value, is_favorite: undefined })}
                className="ml-1 hover:text-foreground"
              >
                ×
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}