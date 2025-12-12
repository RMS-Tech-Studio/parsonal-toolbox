export const SNIPPET_TYPES = [
  { label: "Commande", value: "command" },
  { label: "Composant React", value: "react-component" },
  { label: "Helper/Utilitaire", value: "helper" },
  { label: "Fonction", value: "function" },
  { label: "Hook React", value: "hook" },
  { label: "Utilitaire", value: "util" },
] as const;

export const LANGUAGES = [
  { label: "TypeScript", value: "ts" },
  { label: "TSX (React)", value: "tsx" },
  { label: "JavaScript", value: "js" },
  { label: "JSX (React)", value: "jsx" },
  { label: "Python", value: "py" },
  { label: "Shell", value: "sh" },
  { label: "SQL", value: "sql" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
] as const;

export const DANGER_LEVELS = [
  { label: "✅ Sûr", value: "safe" },
  { label: "⚠️ Attention", value: "warning" },
  { label: "🚨 Danger", value: "danger" },
] as const;