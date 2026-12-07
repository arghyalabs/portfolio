"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, FileText, Sun, Moon, ArrowUpRight } from "lucide-react";
import { LENS_CONFIGS, PROFILE, RecruiterLens } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "pipeline", label: "Projects", href: "#pipeline" },
  { id: "ledger", label: "Ledger", href: "#ledger" },
  { id: "credentials", label: "Education", href: "#credentials" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const LENS_ORDER: RecruiterLens[] = ["all", "comp-bio", "clinical-pharma", "ai-eval"];

export function Navbar() {
  const { lens, setLens, theme, toggleTheme, setResumeModalOpen } = usePortfolio();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-colors duration-200 border-b border-hairline ${
        scrolled ? "bg-canvas/92 backdrop-blur-md" : "bg-canvas"
      }`}
    >
      {/* Primary Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <span className="inline-flex h-7 w-7 items-center justify-center border border-hairline-strong bg-surface font-mono text-[11px] font-semibold tracking-tight text-clinical group-hover:border-emerald-signal transition-colors">
            AG
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-tight text-ink">{PROFILE.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              {PROFILE.handle}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`px-2.5 py-1.5 text-xs font-medium transition-colors rounded-sm ${
                  isActive
                    ? "text-clinical bg-clinical-soft font-semibold"
                    : "text-ink-secondary hover:text-ink hover:bg-surface-muted"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch theme to ${theme === "paper" ? "Lab Dark" : "Paper"}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-hairline bg-surface hover:border-hairline-strong text-[11px] font-mono tracking-wider text-ink-secondary hover:text-ink transition-colors cursor-pointer"
          >
            {theme === "paper" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{theme === "paper" ? "PAPER" : "LAB DARK"}</span>
          </button>

          <button
            type="button"
            onClick={() => setResumeModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline bg-surface hover:border-clinical text-xs font-medium text-ink transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-clinical" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 bg-clinical text-white dark:text-slate-950 font-medium text-xs hover:opacity-90 transition-opacity"
            style={{
              backgroundColor: "var(--accent-clinical)",
              color: theme === "lab-dark" ? "#0b0f14" : "#ffffff",
            }}
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center p-1.5 border border-hairline bg-surface text-ink"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Recruiter Lens Bar */}
      <div className="border-t border-hairline bg-surface/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-signal" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Recruiter Lens
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Recruiter Lens Switcher"
            className="flex flex-wrap items-center gap-1 bg-surface-muted p-0.5 border border-hairline"
          >
            {LENS_ORDER.map((lensId) => {
              const cfg = LENS_CONFIGS[lensId];
              const selected = lens === lensId;
              return (
                <button
                  key={lensId}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setLens(lensId)}
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-wider transition-all cursor-pointer ${
                    selected
                      ? "bg-surface text-ink border border-hairline-strong font-semibold shadow-2xs"
                      : "text-ink-muted hover:text-ink border border-transparent"
                  }`}
                >
                  [{cfg.label}]
                </button>
              );
            })}
          </div>

          <p className="hidden 2xl:block font-mono text-[10px] text-ink-muted">
            {LENS_CONFIGS[lens].description}
          </p>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-hairline bg-surface px-4 py-3 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 text-xs font-medium border ${
                  activeSection === item.id
                    ? "border-clinical bg-clinical-soft text-clinical"
                    : "border-hairline text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-hairline">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setResumeModalOpen(true);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-hairline bg-canvas text-xs font-medium text-ink"
            >
              <FileText className="w-3.5 h-3.5 text-clinical" />
              <span>Resume</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium"
              style={{
                backgroundColor: "var(--accent-clinical)",
                color: theme === "lab-dark" ? "#0b0f14" : "#ffffff",
              }}
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
