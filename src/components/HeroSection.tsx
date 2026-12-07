"use client";

import React from "react";
import { ArrowDownRight, Download, ExternalLink, FileText, MapPin, ShieldCheck } from "lucide-react";
import { LENS_CONFIGS, PROFILE } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function HeroSection() {
  const { lens, theme, setResumeModalOpen } = usePortfolio();
  const activeLens = LENS_CONFIGS[lens];

  return (
    <section id="home" className="archival-grid-bg border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Monograph Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-hairline">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-emerald-signal/40 bg-emerald-soft text-emerald-signal font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-signal" />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </span>
            <span className="text-hairline-strong">•</span>
            <span>B.PHARM GRADUATE (2022–2026)</span>
            <span className="text-hairline-strong">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {PROFILE.location}
            </span>
          </div>
          <div className="font-mono text-[11px] text-ink-muted">
            INDEX: <span className="text-ink font-medium">6 SCIENTIFIC REPOSITORIES</span> •{" "}
            <span className="text-ink font-medium">4 VERIFIED RECORDS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left Column: Identity & CTAs */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-clinical font-semibold">
                Bioinformatics | Computational Biology | Scientific Computing
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl tracking-tight text-ink leading-[1.02]">
                {PROFILE.monographName}
              </h1>
              <p className="font-mono text-xs sm:text-[13px] text-ink-secondary tracking-wide">
                B.Pharm Graduate · Pharmaceutical Sciences · Independent Scientific Software Projects
              </p>
              <p className="font-serif italic text-xl sm:text-2xl text-ink-secondary pt-0.5">
                &ldquo;{PROFILE.tagline}&rdquo;
              </p>
            </div>

            <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
              I build computational tools and data-driven workflows that connect pharmaceutical sciences, biological research and modern software engineering.
            </p>

            {/* Compact Expertise Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                "BIOINFORMATICS",
                "CHEMINFORMATICS",
                "COMPUTATIONAL BIOLOGY",
                "DRUG DISCOVERY",
                "SCIENTIFIC SOFTWARE",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 border border-hairline bg-surface font-mono text-[10px] tracking-widest text-ink-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Consistent-Dimension Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {activeLens.resumePdfPath ? (
                <a
                  href={activeLens.resumePdfPath}
                  download
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent-clinical)",
                    color: theme === "lab-dark" ? "#0b0f14" : "#ffffff",
                  }}
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent-clinical)",
                    color: theme === "lab-dark" ? "#0b0f14" : "#ffffff",
                  }}
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
              )}

              <a
                href="#pipeline"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 border border-hairline-strong bg-surface hover:border-clinical text-sm font-medium text-ink transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4 text-clinical" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 border border-hairline-strong bg-surface hover:border-clinical text-sm font-medium text-ink transition-colors"
              >
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 border border-hairline bg-surface hover:border-hairline-strong text-xs font-mono text-ink-secondary hover:text-ink transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 border border-hairline bg-surface hover:border-hairline-strong text-xs font-mono text-ink-secondary hover:text-ink transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
              </a>
            </div>
          </div>

          {/* Right Column: Static Monograph Summary & Active Lens CV Card */}
          <div className="lg:col-span-4 space-y-3">
            <div className="border border-hairline bg-surface p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-hairline pb-2.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-signal shrink-0" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-signal font-semibold">
                    ACTIVE LENS: {activeLens.label}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-ink-muted">CV / PDF</span>
              </div>

              <div>
                <h2 className="font-serif text-xl text-ink leading-snug">{activeLens.resumeTitle}</h2>
                <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                  {activeLens.resumeSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-hairline font-mono text-[10px]">
                <div className="bg-canvas border border-hairline px-2.5 py-2">
                  <span className="block text-ink-muted">ACADEMIC</span>
                  <span className="text-ink font-semibold">B.Pharm • 8.19</span>
                </div>
                <div className="bg-canvas border border-hairline px-2.5 py-2">
                  <span className="block text-ink-muted">QA &amp; EVAL</span>
                  <span className="text-ink font-semibold">150h • 3/3 Exams</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 border border-hairline-strong bg-surface-muted hover:border-clinical text-xs font-mono font-medium text-ink cursor-pointer transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-clinical" />
                  <span>CV Preview</span>
                </button>
                {activeLens.resumePdfPath && (
                  <a
                    href={activeLens.resumePdfPath}
                    download
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 font-mono text-xs font-medium hover:opacity-90 transition-opacity"
                    style={{
                      backgroundColor: "var(--accent-emerald)",
                      color: theme === "lab-dark" ? "#0b0f14" : "#ffffff",
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
