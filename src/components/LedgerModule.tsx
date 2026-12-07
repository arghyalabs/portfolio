"use client";

import React from "react";
import { CheckSquare } from "lucide-react";
import { LEDGER_ENTRIES } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function LedgerModule() {
  const { lens } = usePortfolio();

  return (
    <section id="ledger" className="border-b border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">MOD-02</span>
              <span>/</span>
              <span>VERIFIED AUDIT &amp; RESEARCH LEDGER</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">
              Batch &amp; Evidence Verification Log
            </h2>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            FORMAT: GMP / SCIENTIFIC VERIFICATION LEDGER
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
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-signal/40 bg-emerald-soft font-mono text-[10px] font-semibold tracking-wider text-emerald-signal">
                    <CheckSquare className="w-3 h-3" />
                    {row.metricStamp}
                  </span>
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
                <th className="py-3 px-4">Verified Output</th>
                <th className="py-3 px-4 w-56 text-right">Metric Stamp</th>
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
                    <td className="py-4 px-4 align-top text-right">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-signal/40 bg-emerald-soft font-mono text-[10px] font-semibold tracking-wider text-emerald-signal whitespace-nowrap">
                        <CheckSquare className="w-3 h-3" />
                        {row.metricStamp}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
