"use client";

import SnippetForm from "./snippet-form";
import type { Snippet, SnippetUpdate } from "@/types/snippet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SnippetEditModalProps {
  snippet: Snippet;
  open: boolean;
  onClose: () => void;
  onSave: (data: SnippetUpdate) => Promise<void>;
}

export default function SnippetEditModal({
  snippet,
  open,
  onClose,
  onSave,
}: SnippetEditModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Modifier le snippet</DialogTitle>
          <DialogDescription>
            Modifiez les détails de votre snippet
          </DialogDescription>
        </DialogHeader>

        <SnippetForm
          initial={snippet}
          submitLabel="Sauvegarder les modifications"
          onSubmit={async (data) => {
            await onSave(data);
            onClose();
          }}
        />
      </DialogContent>
    </Dialog>
  );
}