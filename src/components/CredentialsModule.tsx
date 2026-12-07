"use client";

import React, { useEffect, useState } from "react";
import { Award, CheckCircle2, ExternalLink, FileCheck2, GraduationCap, Shield, X } from "lucide-react";
import { CREDENTIALS, CredentialCard } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const CRED_ICONS = [GraduationCap, Shield, Award];

export function CredentialsModule() {
  const { lens } = usePortfolio();
  const [activeCredential, setActiveCredential] = useState<CredentialCard | null>(null);

  useEffect(() => {
    if (!activeCredential) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCredential(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCredential]);

  return (
    <section id="credentials" className="border-b border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">MOD-03</span>
              <span>/</span>
              <span>CREDENTIALS &amp; LICENSING STRIP</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">
              Academic Background &amp; Verified Credentials
            </h2>
          </div>
          <p className="text-xs text-ink-secondary max-w-md leading-relaxed">
            Click any credential card to inspect institution details, course identifiers (`noc25-bt52`, `noc25-bt62`), and verification status.
          </p>
        </div>

        {/* 3-Column High-Signal Index Band */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CREDENTIALS.map((cred, index) => {
            const Icon = CRED_ICONS[index] ?? GraduationCap;
            const matchesLens = lens === "all" || cred.lenses.includes(lens);

            return (
              <article
                key={cred.index}
                className={`border border-hairline bg-surface p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:border-clinical ${
                  matchesLens ? "opacity-100" : "opacity-40"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-hairline pb-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                      {cred.index} • {cred.category}
                    </span>
                    <Icon className="w-4 h-4 text-clinical" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-ink leading-snug">{cred.title}</h3>
                    <p className="font-mono text-[11px] text-clinical mt-1">{cred.institution}</p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-ink-secondary leading-relaxed">
                    {cred.detail}
                  </p>
                </div>

                <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 border border-emerald-signal/40 bg-emerald-soft font-mono text-[10px] font-semibold text-emerald-signal">
                    {cred.statusPill}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveCredential(cred)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-clinical hover:underline cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>Inspect Evidence</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Credential Verification Preview Modal */}
      {activeCredential && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cred-modal-title"
          onClick={() => setActiveCredential(null)}
        >
          <div
            className="w-full max-w-xl bg-surface border border-hairline-strong shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-hairline flex items-center justify-between gap-4 bg-surface-muted/40">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold">
                  {activeCredential.index} • {activeCredential.category}
                </span>
                <h3 id="cred-modal-title" className="font-serif text-2xl text-ink mt-0.5">
                  {activeCredential.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCredential(null)}
                aria-label="Close credential preview"
                className="p-1.5 border border-hairline bg-canvas text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs sm:text-sm text-ink-secondary">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                  Issuing Body / University
                </span>
                <p className="text-ink font-medium mt-0.5">{activeCredential.verificationDetails.issuer}</p>
              </div>

              <div className="border border-hairline bg-canvas p-3.5 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold block">
                  Verified Identifiers &amp; Standing
                </span>
                {activeCredential.verificationDetails.identifiers.map((id) => (
                  <p key={id} className="font-mono text-xs text-ink">
                    • {id}
                  </p>
                ))}
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                  Subject Areas Covered
                </span>
                <ul className="space-y-1">
                  {activeCredential.verificationDetails.areasCovered.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-signal shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-hairline pt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] text-ink-muted max-w-sm">
                  {activeCredential.verificationDetails.verificationNote}
                </p>
                {activeCredential.verificationDetails.certificatePath ? (
                  <a
                    href={activeCredential.verificationDetails.certificatePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 border border-clinical bg-clinical-soft font-mono text-xs text-clinical"
                  >
                    <span>Open Certificate</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="px-2.5 py-1 border border-hairline bg-canvas font-mono text-[10px] text-ink-muted">
                    Scan Slot Ready
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
