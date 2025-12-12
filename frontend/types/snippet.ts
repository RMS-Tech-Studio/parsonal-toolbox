export type SnippetType = "command" | "react-component" | "helper" | "function" | "class" | "hook" | "utility";

export type Language = "ts" | "tsx" | "js" | "jsx" | "py" | "sh" | "bash" | "sql" | "css" | "html" | "json" | "yaml";

export type DangerLevel = "safe" | "warning" | "danger" | "critical";

export interface Snippet {
  id: number;
  title: string;
  description: string | null;
  content: string;
  snippet_type: SnippetType;
  language: Language | null;
  framework: string | null;
  os: string | null;
  tags: string[];
  danger_level: DangerLevel;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}

export interface SnippetCreate {
  title: string;
  description?: string | null;
  content: string;
  snippet_type: SnippetType;
  language?: Language | null;
  framework?: string | null;
  os?: string | null;
  tags?: string[];
  danger_level?: DangerLevel;
  is_favorite?: boolean;
}

export interface SnippetUpdate {
  title?: string;
  description?: string | null;
  content?: string;
  snippet_type?: SnippetType;
  language?: Language | null;
  framework?: string | null;
  os?: string | null;
  tags?: string[];
  danger_level?: DangerLevel;
  is_favorite?: boolean;
}

export interface SnippetQuery {
  q?: string;
  snippet_type?: SnippetType;
  language?: Language;
  framework?: string;
  os?: string;
  tags?: string;
  danger_level?: DangerLevel;
  is_favorite?: boolean;
  sort_by?: "created_at" | "updated_at" | "title";
  sort_order?: "asc" | "desc";
}