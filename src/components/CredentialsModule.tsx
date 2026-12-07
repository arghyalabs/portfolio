"use client";

import React from "react";
import { Award, GraduationCap, Shield } from "lucide-react";
import { CREDENTIALS } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const CRED_ICONS = [GraduationCap, Shield, Award];

export function CredentialsModule() {
  const { lens } = usePortfolio();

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
            Pharmaceutical sciences foundation linking medicinal chemistry, pharmacology, and GMP compliance with computational workflows.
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
                className={`border border-hairline bg-surface p-5 flex flex-col justify-between gap-4 transition-opacity duration-200 ${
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

                <div className="pt-2 border-t border-hairline flex items-center justify-between">
                  <span className="font-mono text-[10px] text-ink-muted">VERIFIED RECORD</span>
                  <span className="px-2 py-0.5 border border-emerald-signal/40 bg-emerald-soft font-mono text-[10px] font-semibold text-emerald-signal">
                    {cred.statusPill}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
