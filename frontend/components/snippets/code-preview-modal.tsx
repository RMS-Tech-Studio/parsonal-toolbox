"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Code2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { Snippet } from "@/types/snippet";

interface CodePreviewModalProps {
  snippet: Snippet;
  open: boolean;
  onClose: () => void;
}

export default function CodePreviewModal({
  snippet,
  open,
  onClose,
}: CodePreviewModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.content);
      setCopied(true);
      toast.success("Code copié dans le presse-papier !");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Erreur lors de la copie");
    }
  };

  const handleDownload = () => {
    const fileExtension = snippet.language || "txt";
    const fileName = `${snippet.title.replace(/\s+/g, "-").toLowerCase()}.${fileExtension}`;
    const blob = new Blob([snippet.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Fichier téléchargé : ${fileName}`);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.3 }}
          className="w-full max-w-5xl max-h-[90vh] rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background/80 backdrop-blur-sm px-6 py-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 flex-shrink-0">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold truncate">{snippet.title}</h3>
                {snippet.description && (
                  <p className="text-sm text-foreground/60 truncate">
                    {snippet.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 ml-4">
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Télécharger
              </Button>

              <Button
                variant="default"
                size="sm"
                onClick={handleCopy}
                className="gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copié !
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copier
                  </>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Code Content with line numbers */}
          <div className="flex-1 overflow-auto">
            <div className="relative">
              {/* Language badge */}
              {snippet.language && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-primary/90 text-white border-0 shadow-lg">
                    {snippet.language.toUpperCase()}
                  </Badge>
                </div>
              )}

              {/* Code block with line numbers */}
              <div className="flex bg-black/95 dark:bg-black">
                {/* Line numbers */}
                <div className="flex-shrink-0 py-6 px-4 text-right select-none border-r border-white/10">
                  {snippet.content.split("\n").map((_, index) => (
                    <div
                      key={index}
                      className="font-mono text-sm text-white/30 leading-relaxed"
                    >
                      {index + 1}
                    </div>
                  ))}
                </div>

                {/* Code content */}
                <pre className="flex-1 py-6 px-6 overflow-x-auto">
                  <code className="font-mono text-sm leading-relaxed text-white">
                    {snippet.content}
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* Footer with metadata */}
          <div className="border-t border-border bg-background/50 backdrop-blur-sm px-6 py-4">
            {/* Metadata badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {snippet.snippet_type && (
                <Badge variant="secondary" className="text-xs">
                  {snippet.snippet_type}
                </Badge>
              )}
              {snippet.framework && (
                <Badge variant="outline" className="text-xs">
                  {snippet.framework}
                </Badge>
              )}
              {snippet.os && (
                <Badge variant="outline" className="text-xs">
                  OS: {snippet.os}
                </Badge>
              )}
              {snippet.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-xs bg-foreground/5"
                >
                  #{tag}
                </Badge>
              ))}
            </div>

            {/* Danger level warning */}
            {snippet.danger_level !== "safe" && (
              <div
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs mb-3 ${
                  snippet.danger_level === "warning"
                    ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
                    : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                }`}
              >
                <span className="text-base">
                  {snippet.danger_level === "warning" ? "⚠️" : "🚨"}
                </span>
                <span className="font-medium">
                  {snippet.danger_level === "warning"
                    ? "Attention requise avant utilisation"
                    : "Danger - Vérifier attentivement avant exécution"}
                </span>
              </div>
            )}

            {/* Dates */}
            <div className="flex items-center justify-between text-xs text-foreground/50">
              <span>
                Créé le{" "}
                {new Date(snippet.created_at).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              {snippet.updated_at !== snippet.created_at && (
                <span>
                  Modifié le{" "}
                  {new Date(snippet.updated_at).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}