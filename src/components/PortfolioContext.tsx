"use client";

import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { ProjectItem, ProjectScreenshot, RecruiterLens } from "@/data/portfolio";

export type ThemeMode = "paper" | "lab-dark";

export interface LightboxState {
  images: ProjectScreenshot[];
  index: number;
  projectName: string;
}

const THEME_STORAGE_KEY = "arghya-portfolio-theme";
const THEME_EVENT = "arghya-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getClientThemeSnapshot(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "lab-dark" || saved === "paper") return saved;
  } catch {
    // Ignore storage read errors
  }
  return "paper";
}

function getServerThemeSnapshot(): ThemeMode {
  return "paper";
}

interface PortfolioContextValue {
  lens: RecruiterLens;
  setLens: (lens: RecruiterLens) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  hoveredProject: ProjectItem | null;
  setHoveredProject: (project: ProjectItem | null) => void;
  selectedProject: ProjectItem | null;
  setSelectedProject: (project: ProjectItem | null) => void;
  resumeModalOpen: boolean;
  setResumeModalOpen: (open: boolean) => void;
  highlightedSkillProjectSlugs: string[] | null;
  setHighlightedSkillProjectSlugs: (slugs: string[] | null) => void;
  lightbox: LightboxState | null;
  openLightbox: (images: ProjectScreenshot[], index: number, projectName: string) => void;
  setLightboxIndex: (index: number) => void;
  closeLightbox: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLens] = useState<RecruiterLens>("all");
  const theme = useSyncExternalStore(subscribeTheme, getClientThemeSnapshot, getServerThemeSnapshot);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [highlightedSkillProjectSlugs, setHighlightedSkillProjectSlugs] = useState<string[] | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "paper" ? "lab-dark" : "paper";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const openLightbox = (images: ProjectScreenshot[], index: number, projectName: string) => {
    if (!images.length) return;
    const bounded = Math.max(0, Math.min(index, images.length - 1));
    setLightbox({ images, index: bounded, projectName });
  };

  const setLightboxIndex = (index: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.images.length;
      const wrapped = ((index % total) + total) % total;
      return { ...prev, index: wrapped };
    });
  };

  const closeLightbox = () => setLightbox(null);

  return (
    <PortfolioContext.Provider
      value={{
        lens,
        setLens,
        theme,
        toggleTheme,
        hoveredProject,
        setHoveredProject,
        selectedProject,
        setSelectedProject,
        resumeModalOpen,
        setResumeModalOpen,
        highlightedSkillProjectSlugs,
        setHighlightedSkillProjectSlugs,
        lightbox,
        openLightbox,
        setLightboxIndex,
        closeLightbox,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
