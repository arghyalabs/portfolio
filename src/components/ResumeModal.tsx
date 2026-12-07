"use client";

import React, { useEffect } from "react";
import { Download, ExternalLink, FileText, Printer, X } from "lucide-react";
import { LENS_CONFIGS, PROFILE, RecruiterLens } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const RESUME_TABS: RecruiterLens[] = ["all", "comp-bio", "clinical-pharma", "ai-eval"];

export function ResumeModal() {
  const { lens, setLens, resumeModalOpen, setResumeModalOpen } = usePortfolio();

  useEffect(() => {
    if (!resumeModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resumeModalOpen, setResumeModalOpen]);

  if (!resumeModalOpen) return null;

  const activeConfig = LENS_CONFIGS[lens];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={() => setResumeModalOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-surface border border-hairline-strong shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-hairline flex items-center justify-between gap-4 bg-surface-muted/40">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-clinical" />
            <h2 id="resume-modal-title" className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
              Curriculum Vitae &amp; Lens Resume Selector
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setResumeModalOpen(false)}
            aria-label="Close resume modal"
            className="p-1.5 border border-hairline bg-canvas text-ink-secondary hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lens Selector */}
        <div className="px-5 py-3 border-b border-hairline bg-canvas flex flex-wrap gap-1.5">
          {RESUME_TABS.map((tab) => {
            const cfg = LENS_CONFIGS[tab];
            const active = lens === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setLens(tab)}
                className={`px-2.5 py-1 font-mono text-[10px] border cursor-pointer ${
                  active
                    ? "border-clinical bg-clinical-soft text-clinical font-semibold"
                    : "border-hairline bg-surface text-ink-muted hover:text-ink"
                }`}
              >
                [{cfg.label}]
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl sm:text-3xl text-ink">{activeConfig.resumeTitle}</h3>
            <p className="text-xs sm:text-sm text-ink-secondary">{activeConfig.resumeSubtitle}</p>
          </div>

          <div className="border border-hairline bg-canvas p-4 space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold">
              Key Verified Evidence Highlighted in This Track
            </p>
            <ul className="space-y-2">
              {activeConfig.resumeHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  <span className="font-mono text-emerald-signal">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-hairline text-xs">
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-clinical hover:underline"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-clinical hover:underline"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setResumeModalOpen(false);
                  setTimeout(() => window.print(), 120);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-hairline-strong bg-canvas hover:border-clinical font-mono text-xs text-ink cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-clinical" />
                <span>Print Monograph View</span>
              </button>

              {activeConfig.resumePdfPath ? (
                <a
                  href={activeConfig.resumePdfPath}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-medium"
                  style={{
                    backgroundColor: "var(--accent-clinical)",
                    color: "var(--bg-surface)",
                  }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <span className="px-3 py-2 border border-hairline bg-surface-muted font-mono text-[10px] text-ink-muted">
                  Static PDF ready once added to public/resume/
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
