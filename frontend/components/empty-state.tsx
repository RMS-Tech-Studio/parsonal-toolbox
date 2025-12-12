"use client";

import { motion } from "framer-motion";
import { FileCode2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onCreateClick: () => void;
}

export default function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
        <FileCode2 className="w-10 h-10 text-primary" />
      </div>

      <h3 className="text-2xl font-semibold mb-2">Aucun snippet trouvé</h3>
      <p className="text-foreground/60 text-center mb-8 max-w-md">
        Commencez par créer votre premier snippet de code pour organiser
        vos commandes, composants et helpers.
      </p>

      <Button onClick={onCreateClick} size="lg" className="gap-2">
        <Plus className="w-4 h-4" />
        Créer mon premier snippet
      </Button>
    </motion.div>
  );
}