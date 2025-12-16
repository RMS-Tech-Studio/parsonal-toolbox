"use client";

import { useTheme } from "@/components/providers/theme-provider";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Bouton pour basculer entre les themes clair et sombre
 * 
 * Fonctionnalites:
 * - Animation fluide entre icones soleil/lune avec Framer Motion
 * - Style glassmorphism qui s'adapte automatiquement au theme
 * - Effet hover avec glow et changement de bordure
 * - Accessible avec aria-label pour les lecteurs d'ecran
 * 
 * Dependances:
 * - lucide-react: pour les icones Moon et Sun
 * - framer-motion: pour les animations de transition
 * - ThemeProvider: doit etre un parent dans l'arbre des composants
 * 
 * Utilisation:
 * ```tsx
 * import ThemeToggleButton from "@/components/theme/ThemeToggleButton";
 * 
 * <div className="fixed top-4 right-4">
 *   <ThemeToggleButton />
 * </div>
 * ```
 */
export default function ThemeToggleButton1() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[var(--surface)]/60 border border-white/10 backdrop-blur-md shadow-sm hover:shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:border-[var(--accent-blue)]/40 transition-all duration-300"
      aria-label="Basculer le theme"
    >
      {/* 
        AnimatePresence gere les animations d'entree/sortie
        mode="wait": attend que l'element sortant soit completement parti avant d'animer l'entrant
        initial={false}: desactive l'animation au premier render pour eviter le flash
      */}
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          // Icone Soleil affichee en mode sombre (cliquer passe en mode clair)
          <motion.div
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
            transition={{ duration: 0.3 }}
          >
            <Sun className="w-5 h-5 text-yellow-400" />
          </motion.div>
        ) : (
          // Icone Lune affichee en mode clair (cliquer passe en mode sombre)
          <motion.div
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
            transition={{ duration: 0.3 }}
          >
            <Moon className="w-5 h-5 text-[var(--color-primary)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}