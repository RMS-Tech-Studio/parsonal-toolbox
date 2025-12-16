import { SnippetTag } from "@/hooks/use-snippets";

export const SNIPPET_TAG_COLORS: Record<
  SnippetTag,
  {
    bg: string;
    border: string;
    text: string;
  }
> = {
  python: {
    bg: "rgba(56, 189, 248, 0.12)",      // blue glass
    border: "rgba(56, 189, 248, 0.35)",
    text: "rgb(56, 189, 248)",
  },
  typescript: {
    bg: "rgba(99, 102, 241, 0.12)",      // indigo
    border: "rgba(99, 102, 241, 0.35)",
    text: "rgb(99, 102, 241)",
  },
  docker: {
    bg: "rgba(14, 165, 233, 0.12)",      // cyan
    border: "rgba(14, 165, 233, 0.35)",
    text: "rgb(14, 165, 233)",
  },
  git: {
    bg: "rgba(244, 63, 94, 0.12)",       // red
    border: "rgba(244, 63, 94, 0.35)",
    text: "rgb(244, 63, 94)",
  },
  components: {
    bg: "rgba(168, 85, 247, 0.12)",      // violet
    border: "rgba(168, 85, 247, 0.35)",
    text: "rgb(168, 85, 247)",
  },
  terminal_linux: {
    bg: "rgba(34, 197, 94, 0.12)",       // green
    border: "rgba(34, 197, 94, 0.35)",
    text: "rgb(34, 197, 94)",
  },
  terminal_powershell: {
    bg: "rgba(59, 130, 246, 0.12)",      // blue
    border: "rgba(59, 130, 246, 0.35)",
    text: "rgb(59, 130, 246)",
  },
  nginx: {
    bg: "rgba(16, 185, 129, 0.12)",      // emerald
    border: "rgba(16, 185, 129, 0.35)",
    text: "rgb(16, 185, 129)",
  },
  pme: {
    bg: "rgba(234, 179, 8, 0.12)",       // amber
    border: "rgba(234, 179, 8, 0.35)",
    text: "rgb(234, 179, 8)",
  },
  autre: {
    bg: "rgba(148, 163, 184, 0.12)",     // slate
    border: "rgba(148, 163, 184, 0.35)",
    text: "rgb(148, 163, 184)",
  },
};
