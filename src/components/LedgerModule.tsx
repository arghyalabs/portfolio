"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, CheckSquare, FileText, X } from "lucide-react";
import { LEDGER_ENTRIES, LedgerEntry } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function LedgerModule() {
  const { lens } = usePortfolio();
  const [selectedEntry, setSelectedEntry] = useState<LedgerEntry | null>(null);

  useEffect(() => {
    if (!selectedEntry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedEntry(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedEntry]);

  return (
    <section id="ledger" className="border-b border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">MOD-02</span>
              <span>/</span>
              <span>TRAINING, WRITING &amp; EVALUATION LEDGER</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">
              Verified Experience &amp; Qualification Records
            </h2>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            CLICK ANY RECORD TO INSPECT SCOPE &amp; EVIDENCE
          </p>
        </div>

        {/* Mobile Stacked Cards View (Zero Horizontal Scroll) */}
        <div className="md:hidden space-y-3">
          {LEDGER_ENTRIES.map((row) => {
            const matchesLens = lens === "all" || row.lenses.includes(lens);
            return (
              <article
                key={row.id}
                className={`border border-hairline bg-canvas p-4 space-y-2.5 transition-opacity duration-200 ${
                  matchesLens ? "opacity-100" : "opacity-40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2">
                  <span className="font-mono text-xs font-semibold text-clinical">{row.id}</span>
                  <span className="font-mono text-[11px] text-ink-muted">{row.period}</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-ink">{row.role}</h3>
                  <p className="text-xs text-ink-secondary mt-0.5">{row.organization}</p>
                </div>
                <p className="text-xs text-ink-secondary">
                  <span className="font-mono text-[10px] uppercase text-ink-muted">Output: </span>
                  {row.output}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-signal/40 bg-emerald-soft font-mono text-[10px] font-semibold tracking-wider text-emerald-signal">
                    <CheckSquare className="w-3 h-3" />
                    {row.metricStamp}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedEntry(row)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-clinical hover:underline cursor-pointer"
                  >
                    <FileText className="w-3 h-3" />
                    <span>Evidence</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop & Tablet GMP Table View */}
        <div className="hidden md:block border border-hairline bg-canvas overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-hairline bg-surface-muted/60 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                <th className="py-3 px-4 w-24">Record ID</th>
                <th className="py-3 px-4">Role &amp; Organization</th>
                <th className="py-3 px-4 w-44">Period</th>
                <th className="py-3 px-4">Scope / Output</th>
                <th className="py-3 px-4 w-64 text-right">Status &amp; Evidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {LEDGER_ENTRIES.map((row) => {
                const matchesLens = lens === "all" || row.lenses.includes(lens);
                return (
                  <tr
                    key={row.id}
                    className={`transition-opacity duration-200 hover:bg-surface ${
                      matchesLens ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    <td className="py-4 px-4 align-top font-mono text-xs font-semibold text-clinical">
                      {row.id}
                    </td>
                    <td className="py-4 px-4 align-top">
                      <p className="text-sm font-medium text-ink">{row.role}</p>
                      <p className="text-xs text-ink-secondary mt-0.5">{row.organization}</p>
                      <p className="text-[11px] text-ink-muted mt-1">{row.evidenceNote}</p>
                    </td>
                    <td className="py-4 px-4 align-top font-mono text-xs text-ink-secondary whitespace-nowrap">
                      {row.period}
                    </td>
                    <td className="py-4 px-4 align-top text-xs sm:text-sm text-ink-secondary">
                      {row.output}
                    </td>
                    <td className="py-4 px-4 align-top text-right space-y-2">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-signal/40 bg-emerald-soft font-mono text-[10px] font-semibold tracking-wider text-emerald-signal whitespace-nowrap">
                          <CheckSquare className="w-3 h-3" />
                          {row.metricStamp}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedEntry(row)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-clinical hover:underline cursor-pointer"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Inspect Scope</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ledger Record Evidence Modal */}
      {selectedEntry && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ledger-modal-title"
          onClick={() => setSelectedEntry(null)}
        >
          <div
            className="w-full max-w-xl bg-surface border border-hairline-strong shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-hairline flex items-center justify-between gap-4 bg-surface-muted/40">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold">
                  {selectedEntry.id} • {selectedEntry.period}
                </span>
                <h3 id="ledger-modal-title" className="font-serif text-2xl text-ink mt-0.5">
                  {selectedEntry.role}
                </h3>
                <p className="font-mono text-[11px] text-ink-muted">{selectedEntry.organization}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                aria-label="Close record details"
                className="p-1.5 border border-hairline bg-canvas text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs sm:text-sm text-ink-secondary">
              <div className="border border-hairline bg-canvas px-3 py-2 font-mono text-[11px] text-clinical font-medium">
                {selectedEntry.verificationDetails.classification}
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                  Verified Exposure &amp; Contribution Scope
                </span>
                <ul className="space-y-1.5">
                  {selectedEntry.verificationDetails.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-signal shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-hairline pt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] text-ink-muted max-w-md">
                  {selectedEntry.verificationDetails.verificationStatus}
                </p>
                {selectedEntry.verificationDetails.attachmentSlot && (
                  <span className="px-2 py-1 border border-hairline bg-canvas font-mono text-[9px] text-ink-muted">
                    PDF Slot: {selectedEntry.verificationDetails.attachmentSlot}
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
