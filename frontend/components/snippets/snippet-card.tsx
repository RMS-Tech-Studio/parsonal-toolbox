"use client";

import { useState } from "react";
import type { Snippet } from "@/types/snippet";
import { motion } from "framer-motion";
import {
  Star,
  Pencil,
  Trash2,
  Copy,
  Check,
  AlertTriangle,
  Shield,
  Code2,
  Eye,
  Skull ,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import CodePreviewModal from "./code-preview-modal";

interface SnippetCardProps {
  snippet: Snippet;
  view: "grid" | "list";
  onEdit: () => void;
  onDelete: () => void;
  onToggleFavorite: () => void;
}

export default function SnippetCard({
  snippet,
  view,
  onEdit,
  onDelete,
  onToggleFavorite,
}: SnippetCardProps) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(snippet.content);
      setCopied(true);
      toast.success("Snippet copié dans le presse-papier");
      setTimeout(() => setCopied(false), 2000);
    } catch (err: unknown) {
      toast.error("Erreur lors de la copie");
      console.error(err);
    }
  };

  const handleCardClick = () => {
    setShowPreview(true);
  };

  const dangerIcon = {
    safe: <Shield className="w-3 h-3 text-green-500" />,
    warning: <AlertTriangle className="w-3 h-3 text-yellow-500" />,
    danger: <AlertTriangle className="w-3 h-3 text-red-500" />,
    critical: <Skull className="w-3 h-3 text-white-500"/>
  };

  const dangerColor = {
    safe: "border-green-500/30 bg-green-500/10",
    warning: "border-yellow-500/30 bg-yellow-500/10",
    danger: "border-red-500/30 bg-red-500/10",
    critical: "border-red-500 bg-red-500/80",
  };

  return (
    <>
      <Card
        className={`group hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary/50 ${view === "list" ? "flex flex-row" : ""
          }`}
        onClick={handleCardClick}
      >
        <CardHeader className={view === "list" ? "flex-1" : ""}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Code2 className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="truncate">{snippet.title}</span>
              </CardTitle>
              {snippet.description && (
                <CardDescription className="mt-1.5 line-clamp-2">
                  {snippet.description}
                </CardDescription>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite();
              }}
              className="flex-shrink-0"
            >
              <Star
                className={`w-5 h-5 transition-colors ${snippet.is_favorite
                    ? "fill-yellow-500 text-yellow-500"
                    : "text-foreground/30 hover:text-foreground/50"
                  }`}
              />
            </motion.button>
          </div>
        </CardHeader>

        <CardContent className={view === "list" ? "flex-1" : ""}>
          {/* Preview du code (tronqué) */}
          <div className="mb-3 rounded-lg bg-black/5 dark:bg-white/5 border border-border p-3 font-mono text-xs text-foreground/80 overflow-hidden">
            <div className="line-clamp-2">{snippet.content}</div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {snippet.snippet_type && (
              <Badge variant="secondary" className="text-xs">
                {snippet.snippet_type}
              </Badge>
            )}
            {snippet.language && (
              <Badge variant="outline" className="text-xs">
                {snippet.language}
              </Badge>
            )}
            {snippet.framework && (
              <Badge variant="outline" className="text-xs">
                {snippet.framework}
              </Badge>
            )}
            {snippet.os && (
              <Badge variant="outline" className="text-xs">
                {snippet.os}
              </Badge>
            )}
            {snippet.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {snippet.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{snippet.tags.length - 3}
              </Badge>
            )}
          </div>

          {/* Danger Level Indicator */}
          {snippet.danger_level !== "safe" && (
            <div
              className={`mt-3 flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${dangerColor[snippet.danger_level]
                }`}
            >
              {dangerIcon[snippet.danger_level]}
              <span className="font-medium">
                {snippet.danger_level === "warning" && "Attention requise"}
                {snippet.danger_level === "danger" && "Danger - Vérifier avant exécution"}
              </span>
            </div>
          )}
        </CardContent>

        <CardFooter
          className={`flex gap-2 ${view === "list" ? "flex-col justify-center" : "justify-end"
            }`}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setShowPreview(true);
            }}
            className="gap-2"
          >
            <Eye className="w-4 h-4" />
            Voir
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copié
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
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="gap-2"
          >
            <Pencil className="w-4 h-4" />
            Éditer
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => e.stopPropagation()}
                className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent onClick={(e) => e.stopPropagation()}>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                <AlertDialogDescription>
                  Êtes-vous sûr de vouloir supprimer le snippet &quot;{snippet.title}&quot; ?
                  Cette action est irréversible.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction
                  onClick={onDelete}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Supprimer
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardFooter>
      </Card>

      {/* Code Preview Modal */}
      <CodePreviewModal
        snippet={snippet}
        open={showPreview}
        onClose={() => setShowPreview(false)}
      />
    </>
  );
}