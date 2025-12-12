"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

/**
 * Type définissant les thèmes disponibles
 */
type Theme = "light" | "dark";

/**
 * Interface du contexte de thème exposé via useTheme()
 */
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
}

/**
 * Context React pour partager l'état du thème dans toute l'application
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Props du ThemeProvider
 * 
 * @param children - Composants enfants à wrapper
 * @param storageKey - Clé utilisée pour persister le thème dans localStorage (défaut: "theme")
 * @param defaultTheme - Thème par défaut au premier chargement (défaut: "dark")
 */
interface ThemeProviderProps {
  children: React.ReactNode;
  storageKey?: string;
  defaultTheme?: Theme;
}

/**
 * Provider qui gère le système de thème clair/sombre de l'application.
 * 
 * Fonctionnement:
 * - Applique une classe "light" ou "dark" sur la balise <html>
 * - Persiste le choix dans localStorage
 * - Respecte la préférence système si aucun choix sauvegardé
 * - Évite le flash de contenu avec classe "loading" temporaire
 * 
 * Utilisation:
 * ```tsx
 * <ThemeProvider storageKey="mon-app-theme" defaultTheme="dark">
 *   <App />
 * </ThemeProvider>
 * ```
 */
export const ThemeProvider = ({ 
  children,
  storageKey = "theme",
  defaultTheme = "dark"
}: ThemeProviderProps) => {
  // État local du thème
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  
  // Flag pour savoir si le composant est monté côté client
  // Évite les hydration mismatches entre SSR et client
  const [mounted, setMounted] = useState(false);

  /**
   * Effect exécuté au premier render côté client
   * Charge le thème sauvegardé ou détecte la préférence système
   */
  useEffect(() => {
    const root = document.documentElement;
    
    // Ajouter classe "loading" pour désactiver temporairement les transitions CSS
    // Évite les animations au chargement initial
    root.classList.add("loading");
    
    // Récupérer le thème sauvegardé dans localStorage
    const saved = localStorage.getItem(storageKey) as Theme | null;
    
    // Détecter la préférence système de l'utilisateur
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    // Déterminer le thème initial: sauvegarde > préférence système > défaut
    const initialTheme = saved ?? (prefersDark ? "dark" : "light");
    
    // Appliquer le thème initial
    setThemeState(initialTheme);
    root.classList.remove("light", "dark");
    root.classList.add(initialTheme);
    
    // Retirer la classe "loading" après un court délai
    // Permet au DOM d'être prêt avant de réactiver les transitions
    setTimeout(() => {
      root.classList.remove("loading");
      setMounted(true);
    }, 50);
  }, [storageKey]);

  /**
   * Effect qui réagit aux changements de thème
   * Met à jour la classe sur <html> et persiste dans localStorage
   */
  useEffect(() => {
    // Ne rien faire si le composant n'est pas encore monté
    // Évite les effets de bord durant l'initialisation
    if (!mounted) return;
    
    const root = document.documentElement;
    
    // Nettoyer les classes de thème existantes
    root.classList.remove("light", "dark");
    
    // Appliquer la nouvelle classe de thème
    // Le CSS dans globals.css réagira à cette classe pour changer les couleurs
    root.classList.add(theme);
    
    // Persister le choix de l'utilisateur
    localStorage.setItem(storageKey, theme);
  }, [theme, storageKey, mounted]);

  /**
   * Fonction pour basculer entre light et dark
   */
  const toggleTheme = () => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  };

  /**
   * Fonction pour définir explicitement un thème
   * 
   * @param t - Le thème à appliquer ("light" ou "dark")
   */
  const setTheme = (t: Theme) => setThemeState(t);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook utilitaire pour accéder au contexte de thème
 * 
 * Utilisation:
 * ```tsx
 * const { theme, toggleTheme, setTheme } = useTheme();
 * ```
 * 
 * @throws Error si utilisé en dehors d'un ThemeProvider
 * @returns L'objet contexte contenant theme, toggleTheme et setTheme
 */
export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
};