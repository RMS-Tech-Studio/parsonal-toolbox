"use client";

import { useState } from "react";
import {
  SNIPPET_TYPES,
  LANGUAGES,
  DANGER_LEVELS,
} from "@/lib/snippet-options";
import type { SnippetCreate, SnippetUpdate } from "@/types/snippet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { X, Loader2 } from "lucide-react";

type Props<T> = {
  initial: T;
  onSubmit: (data: T) => Promise<void>;
  submitLabel: string;
};

export default function SnippetForm<T extends SnippetCreate | SnippetUpdate>({
  initial,
  onSubmit,
  submitLabel,
}: Props<T>) {
  const [form, setForm] = useState<T>(initial);
  const [loading, setLoading] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const update = <K extends keyof T>(key: K, value: T[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const addTag = () => {
    if (!tagInput.trim()) return;

    const currentTags = (form as any).tags || [];
    if (!currentTags.includes(tagInput.trim())) {
      update("tags" as any, [...currentTags, tagInput.trim()] as any);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    const currentTags = (form as any).tags || [];
    update(
      "tags" as any,
      currentTags.filter((t: string) => t !== tag) as any
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(form);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">
          Titre <span className="text-red-500">*</span>
        </Label>
        <Input
          id="title"
          required
          placeholder="Ex: Commande Docker cleanup"
          value={(form as any).title || ""}
          onChange={(e) => update("title" as any, e.target.value)}
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Description courte de ce snippet…"
          rows={2}
          value={(form as any).description || ""}
          onChange={(e) => update("description" as any, e.target.value)}
        />
      </div>

      {/* Content */}
      <div className="space-y-2">
        <Label htmlFor="content">
          Contenu <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="content"
          required
          placeholder="Collez votre code ou commande ici…"
          rows={8}
          className="font-mono text-sm"
          value={(form as any).content || ""}
          onChange={(e) => update("content" as any, e.target.value)}
        />
      </div>

      {/* Type & Language */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Type de snippet</Label>
          <Select
            value={(form as any).snippet_type || "command"}
            onValueChange={(val) => update("snippet_type" as any, val)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SNIPPET_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Langage</Label>
          <Select
            value={(form as any).language || "none"}
            onValueChange={(val) =>
              update("language" as any, val === "none" ? null : val)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner…" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Aucun</SelectItem>
              {LANGUAGES.map((l) => (
                <SelectItem key={l.value} value={l.value}>
                  {l.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Framework & OS */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="framework">Framework</Label>
          <Input
            id="framework"
            placeholder="Ex: React, FastAPI…"
            value={(form as any).framework || ""}
            onChange={(e) => update("framework" as any, e.target.value || null)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="os">Système d'exploitation</Label>
          <Input
            id="os"
            placeholder="Ex: Linux, macOS, Windows…"
            value={(form as any).os || ""}
            onChange={(e) => update("os" as any, e.target.value || null)}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <Label htmlFor="tags">Tags</Label>
        <div className="flex gap-2">
          <Input
            id="tags"
            placeholder="Ajouter un tag…"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }}
          />
          <Button type="button" variant="outline" onClick={addTag}>
            Ajouter
          </Button>
        </div>

        {(form as any).tags && (form as any).tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {(form as any).tags.map((tag: string) => (
              <Badge key={tag} variant="secondary" className="gap-1">
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-1 hover:text-foreground"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Danger Level */}
      <div className="space-y-2">
        <Label>Niveau de danger</Label>
        <Select
          value={(form as any).danger_level || "safe"}
          onValueChange={(val) => update("danger_level" as any, val)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DANGER_LEVELS.map((d) => (
              <SelectItem key={d.value} value={d.value}>
                {d.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Favorite */}
      <div className="flex items-center justify-between rounded-lg border border-border p-4">
        <div className="space-y-0.5">
          <Label htmlFor="favorite" className="text-base">
            Marquer comme favori
          </Label>
          <p className="text-sm text-foreground/60">
            Les snippets favoris apparaissent en premier
          </p>
        </div>
        <Switch
          id="favorite"
          checked={(form as any).is_favorite || false}
          onCheckedChange={(checked) =>
            update("is_favorite" as any, checked)
          }
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end gap-2 pt-4">
        <Button type="submit" disabled={loading} size="lg">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enregistrement…
            </>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  );
}