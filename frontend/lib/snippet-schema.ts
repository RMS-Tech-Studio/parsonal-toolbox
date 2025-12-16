import { z } from "zod";
import { SnippetTag } from "@/hooks/use-snippets";

export const snippetSchema = z.object({
  title: z.string().min(3, "Titre trop court"),
  description: z.string().optional(),
  code: z.string().min(1, "Code requis"),
  tags: z.array(z.nativeEnum(SnippetTag)),
  is_active: z.boolean(),
});