"use client";

import SnippetForm from "./snippet-form";
import type { SnippetCreate } from "@/types/snippet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SnippetCreateModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: SnippetCreate) => Promise<void>;
}

export default function SnippetCreateModal({
  open,
  onClose,
  onCreate,
}: SnippetCreateModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Créer un nouveau snippet</DialogTitle>
          <DialogDescription>
            Ajoutez un nouveau snippet de code à votre collection
          </DialogDescription>
        </DialogHeader>

        <SnippetForm
          initial={{
            title: "",
            description: "",
            content: "",
            snippet_type: "command",
            language: null,
            framework: null,
            os: null,
            tags: [],
            danger_level: "safe",
            is_favorite: false,
          }}
          submitLabel="Créer le snippet"
          onSubmit={async (data) => {
            await onCreate(data);
            onClose();
          }}
        />
      </DialogContent>
    </Dialog>
  );
}