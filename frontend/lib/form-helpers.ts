import type { SnippetCreate, SnippetUpdate } from "@/types/snippet";

type FormData = SnippetCreate | SnippetUpdate;
type AllFormKeys = keyof (SnippetCreate & SnippetUpdate);

/**
 * Récupère une valeur du formulaire de manière type-safe
 */
export const getFormValue = <K extends AllFormKeys>(
  form: FormData,
  key: K
): (SnippetCreate & SnippetUpdate)[K] | undefined => {
  return key in form ? (form as SnippetCreate & SnippetUpdate)[key] : undefined;
};

/**
 * Récupère les tags du formulaire
 */
export const getTags = (form: FormData): string[] => {
  return ('tags' in form ? form.tags : undefined) || [];
};

/**
 * Met à jour un champ du formulaire de manière type-safe
 */
export const updateFormField = <K extends AllFormKeys>(
  form: FormData,
  key: K,
  value: (SnippetCreate & SnippetUpdate)[K]
): FormData => {
  return { ...form, [key]: value };
};