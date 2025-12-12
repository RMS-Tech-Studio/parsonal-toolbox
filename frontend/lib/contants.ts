import type { SnippetType, Language, DangerLevel } from "@/types/snippet";

export interface Option<T = string> {
  label: string;
  value: T;
  description?: string;
  icon?: string;
}

export const SNIPPET_TYPES: Option<SnippetType>[] = [
  {
    label: "Command",
    value: "command",
    description: "Shell commands and scripts",
    icon: "terminal",
  },
  {
    label: "React Component",
    value: "react-component",
    description: "React components and JSX",
    icon: "component",
  },
  {
    label: "Helper",
    value: "helper",
    description: "Helper functions and utilities",
    icon: "code",
  },
  {
    label: "Function",
    value: "function",
    description: "Standalone functions",
    icon: "braces",
  },
  {
    label: "Class",
    value: "class",
    description: "Class definitions",
    icon: "box",
  },
  {
    label: "Hook",
    value: "hook",
    description: "React hooks",
    icon: "zap",
  },
  {
    label: "Utility",
    value: "utility",
    description: "Utility functions and tools",
    icon: "wrench",
  },
];

export const LANGUAGES: Option<Language>[] = [
  { label: "TypeScript", value: "ts", icon: "file-code" },
  { label: "TSX", value: "tsx", icon: "file-code" },
  { label: "JavaScript", value: "js", icon: "file-code" },
  { label: "JSX", value: "jsx", icon: "file-code" },
  { label: "Python", value: "py", icon: "file-code" },
  { label: "Shell", value: "sh", icon: "terminal" },
  { label: "Bash", value: "bash", icon: "terminal" },
  { label: "SQL", value: "sql", icon: "database" },
  { label: "CSS", value: "css", icon: "palette" },
  { label: "HTML", value: "html", icon: "code" },
  { label: "JSON", value: "json", icon: "braces" },
  { label: "YAML", value: "yaml", icon: "file-text" },
];

export const DANGER_LEVELS: Option<DangerLevel>[] = [
  {
    label: "Safe",
    value: "safe",
    description: "Safe to execute without review",
    icon: "check-circle",
  },
  {
    label: "Warning",
    value: "warning",
    description: "Review before execution",
    icon: "alert-triangle",
  },
  {
    label: "Danger",
    value: "danger",
    description: "Dangerous operation - use with caution",
    icon: "alert-octagon",
  },
  {
    label: "Critical",
    value: "critical",
    description: "Critical operation - backup first",
    icon: "x-octagon",
  },
];

export const FRAMEWORKS = [
  "React",
  "Next.js",
  "Vue",
  "Angular",
  "Svelte",
  "FastAPI",
  "Express",
  "Django",
  "Flask",
  "Spring",
];

export const OPERATING_SYSTEMS = [
  "Linux",
  "macOS",
  "Windows",
  "Ubuntu",
  "Debian",
  "CentOS",
  "Arch",
  "Cross-platform",
];

export function getSnippetTypeLabel(type: SnippetType): string {
  return SNIPPET_TYPES.find((t) => t.value === type)?.label || type;
}

export function getLanguageLabel(language: Language): string {
  return LANGUAGES.find((l) => l.value === language)?.label || language;
}

export function getDangerLevelLabel(level: DangerLevel): string {
  return DANGER_LEVELS.find((d) => d.value === level)?.label || level;
}

export function getDangerLevelColor(level: DangerLevel): string {
  switch (level) {
    case "safe":
      return "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30";
    case "warning":
      return "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950/30";
    case "danger":
      return "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/30";
    case "critical":
      return "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30";
    default:
      return "text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-950/30";
  }
}