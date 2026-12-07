"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, ExternalLink, FileCode2, GitBranch, X } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ProjectSchematicSvg } from "./ProjectSchematicSvg";
import { ProjectScreenshotGallery } from "./ProjectScreenshotGallery";

export function ProjectDrawer() {
  const { selectedProject, setSelectedProject } = usePortfolio();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, setSelectedProject]);

  if (!selectedProject) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-sheet-title"
      onClick={() => setSelectedProject(null)}
    >
      <div
        className="w-full max-w-3xl h-full overflow-y-auto bg-surface border-l border-hairline-strong shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur-md border-b border-hairline px-5 sm:px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">{selectedProject.stageNumber}</span>
              <span>•</span>
              <span>{selectedProject.catalogId}</span>
              <span>•</span>
              <span className="text-emerald-signal">{selectedProject.reproStatus}</span>
              <span>•</span>
              <span>{selectedProject.operationalStatus}</span>
            </div>
            <h2 id="spec-sheet-title" className="font-serif text-2xl sm:text-3xl text-ink mt-1">
              {selectedProject.fullName}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Close specification sheet"
            className="p-2 border border-hairline bg-canvas hover:border-hairline-strong text-ink-secondary hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Spec Body */}
        <div className="p-5 sm:p-6 space-y-6 flex-1">
          {/* Architecture Box-and-Arrow Diagram */}
          <ArchitectureDiagram
            steps={selectedProject.architectureSteps}
            projectName={selectedProject.name}
          />

          {/* Real Screenshots Gallery or Honest Architectural Schematic + CLI Transcript */}
          {selectedProject.screenshots.length > 0 ? (
            <ProjectScreenshotGallery
              screenshots={selectedProject.screenshots}
              projectName={selectedProject.name}
            />
          ) : selectedProject.schematicType ? (
            <ProjectSchematicSvg type={selectedProject.schematicType} />
          ) : null}

          {selectedProject.cliTranscript && (
            <div className="border border-hairline bg-canvas p-4 space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-signal font-semibold">
                Verified CLI Execution &amp; Trajectory Output (bio.exe)
              </h3>
              <pre className="font-mono text-[11px] leading-relaxed text-ink-secondary overflow-x-auto whitespace-pre">
                {selectedProject.cliTranscript}
              </pre>
            </div>
          )}

          {/* Overview & Motivation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-hairline bg-canvas p-4 space-y-1.5">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold">
                01. Project Overview
              </h3>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {selectedProject.overview}
              </p>
            </div>
            <div className="border border-hairline bg-canvas p-4 space-y-1.5">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold">
                02. Research Motivation
              </h3>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {selectedProject.motivation}
              </p>
            </div>
          </div>

          {/* Objectives & Key Implemented Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-hairline p-4 space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                03. Objectives
              </h3>
              <ul className="space-y-1.5">
                {selectedProject.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed">
                    <span className="font-mono text-clinical mt-0.5">→</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-hairline p-4 space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                04. Implemented Features
              </h3>
              <ul className="space-y-1.5">
                {selectedProject.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-signal shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Engineering Decisions */}
          <div className="border border-hairline p-4 space-y-2">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              05. Key Engineering Decisions
            </h3>
            <ul className="space-y-1.5">
              {selectedProject.engineeringDecisions.map((dec) => (
                <li key={dec} className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  <FileCode2 className="w-3.5 h-3.5 text-clinical shrink-0 mt-0.5" />
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* My Contribution & Technical Approach */}
          <div className="border border-emerald-signal/35 bg-canvas p-4 space-y-3">
            <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-signal font-semibold">
              My Contribution &amp; Technical Approach
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-ink-secondary leading-relaxed">
              <div>
                <span className="font-mono text-[9px] uppercase text-ink-muted block">My Contribution</span>
                <p>{selectedProject.contribution.myContribution}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase text-ink-muted block">Scientific Methodology</span>
                <p>{selectedProject.contribution.scientificMethodology}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase text-ink-muted block">Evidence</span>
                <p>{selectedProject.contribution.evidence}</p>
              </div>
              <div>
                <span className="font-mono text-[9px] uppercase text-ink-muted block">Future Improvements</span>
                <p>{selectedProject.contribution.futureImprovements}</p>
              </div>
            </div>
          </div>

          {/* Scientific Concepts & Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-hairline p-4 space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                06. Scientific Concepts Involved
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.scientificConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="px-2 py-0.5 border border-hairline bg-canvas text-[11px] text-ink-secondary"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-hairline p-4 space-y-2">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                07. Technology Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 border border-hairline-strong bg-surface-muted font-mono text-[10px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Implementation Status & Limitations */}
          <div className="border border-amber-signal/40 bg-amber-soft p-4 flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-amber-signal shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-amber-signal font-semibold">
                08. Implementation Status &amp; Limitations
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                {selectedProject.statusAndLimitations}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="sticky bottom-0 bg-surface border-t border-hairline px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/projects/${selectedProject.slug}`}
            onClick={() => setSelectedProject(null)}
            className="font-mono text-xs text-ink-secondary hover:text-ink underline decoration-hairline-strong"
          >
            Open Dedicated Project Page (/projects/{selectedProject.slug})
          </Link>

          <a
            href={selectedProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-medium bg-clinical text-white hover:opacity-90"
            style={{ backgroundColor: "var(--accent-clinical)", color: "var(--bg-surface)" }}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>View Repository on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
