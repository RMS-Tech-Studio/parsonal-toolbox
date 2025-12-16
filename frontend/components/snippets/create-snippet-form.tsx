"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { snippetSchema } from "@/lib/snippet-schema";
import { SnippetTag } from "@/hooks/use-snippets";
import { api } from "@/lib/api";

type SnippetFormValues = z.infer<typeof snippetSchema>;

export default function CreateSnippetForm({
  onSuccess,
  onTagChange,
}: {
  onSuccess?: () => void;
  onTagChange?: (tag: SnippetTag) => void;
}) {
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SnippetFormValues>({
    resolver: zodResolver(snippetSchema),
    defaultValues: {
      title: "",
      description: "",
      code: "",
      tags: [],
      is_active: true,
    },
  });

  /* --------------------------------------------------
     TAG → BACKGROUND SYNC
  -------------------------------------------------- */
  const tags = watch("tags");

  React.useEffect(() => {
    if (tags?.length && onTagChange) {
      onTagChange(tags[0]);
    }
  }, [tags, onTagChange]);

  /* --------------------------------------------------
     SUBMIT
  -------------------------------------------------- */
  const onSubmit = async (data: SnippetFormValues) => {
    setServerError(null);

    try {
      await api.post("/snippets", data);
      reset();
      onSuccess?.();
    } catch {
      setServerError("Erreur lors de la création du snippet");
    }
  };

  /* --------------------------------------------------
     UI
  -------------------------------------------------- */
  return (
    <div className="flex flex-col gap-10">
      {/* TITLE */}
      <div>
        <h2 className="text-3xl font-title text-[var(--foreground)]">
          Nouveau snippet
        </h2>
        <p className="mt-2 text-sm text-[var(--foreground)]/60">
          Crée un snippet et organise-le par tag.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="
          grid gap-10
          grid-cols-1
          lg:grid-cols-[1fr_2fr]
        "
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-3">
          <Field label="Titre" error={errors.title?.message}>
            <input
              {...register("title")}
              placeholder="Titre du snippet"
              className=" w-full
    bg-transparent
    outline-none
    text-[var(--foreground)]
    placeholder:text-[var(--foreground)]/40"
            />
          </Field>

          <Field label="Description" error={errors.description?.message}>
            <textarea
              {...register("description")}
              rows={3}
              placeholder="Description courte (optionnel)"
              className=" w-full
    bg-transparent
    outline-none
    text-[var(--foreground)]
    placeholder:text-[var(--foreground)]/40"
            />
          </Field>

          <Field label="Tags">
            <select
              multiple
              {...register("tags")}
              className=" w-full
    bg-transparent
    outline-none
    text-[var(--foreground)]
    placeholder:text-[var(--foreground)]/40"
            >
              {Object.values(SnippetTag).map((tag) => (
                <option
                  key={tag}
                  value={tag}
                  className="bg-black text-white"
                >
                  {tag}
                </option>
              ))}
            </select>
          </Field>

          <label className="flex items-center justify-center gap-3 text-sm  text-[var(--foreground)]">
            <input
              type="checkbox"
              {...register("is_active")}
              className="accent-[var(--foreground)]"
            />
            Snippet actif
          </label>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col">
          <Field label="Code" error={errors.code?.message}>
            <textarea
              {...register("code")}
              placeholder="// Colle ton code ici…"
              rows={16}
              className="
                 w-full
    bg-transparent
    outline-none
    text-[var(--foreground)]
    placeholder:text-[var(--foreground)]/40
              "
            />
          </Field>
        </div>

        {/* ERROR */}
        {serverError && (
          <p className="col-span-full text-sm text-red-400 border-l border-red-500/60 pl-3">
            {serverError}
          </p>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="
            col-span-full
            mt-2
            border border-[var(--foreground)]/80
            px-6 py-4
            text-[var(--foreground)]
            uppercase text-sm tracking-widest
            transition
            hover:bg-[var(--foreground)]
            hover:text-[var(--background)]
            disabled:opacity-60
          "
        >
          {isSubmitting ? "Création…" : "Créer le snippet"}
        </button>
      </form>
    </div>
  );
}

/* --------------------------------------------------
   FIELD
-------------------------------------------------- */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="uppercase text-xs tracking-widest text-[var(--foreground)]/70">
        {label}
      </label>

      <div
        className="
          rounded-lg
          border border-[var(--foreground)]/40
          bg-black/40
          px-4 py-3
          focus-within:border-[var(--foreground)]
          transition
        "
      >
        {children}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  );
}
