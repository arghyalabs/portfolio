import React from "react";
import { BookOpen, Code2, GraduationCap, ShieldCheck } from "lucide-react";

const HIGHLIGHTS = [
  {
    code: "01",
    title: "B.Pharm Graduate",
    detail: "Pharmaceutical Sciences · MAKAUT (8.19 CGPA, Provisional)",
    href: "#credentials",
    icon: GraduationCap,
  },
  {
    code: "02",
    title: "6 Scientific Software Projects",
    detail: "Independent computational and scientific applications",
    href: "#pipeline",
    icon: Code2,
  },
  {
    code: "03",
    title: "150 Hours of QA Training",
    detail: "Pharmaceutical quality assurance exposure (Gluconate Healthcare)",
    href: "#ledger",
    icon: ShieldCheck,
  },
  {
    code: "04",
    title: "Biomedical Book Chapter Co-author",
    detail: "Scientific writing and primary-source verification (Sections 5 & 6)",
    href: "#ledger",
    icon: BookOpen,
  },
];

export function HighlightsStrip() {
  return (
    <section aria-label="Professional Highlights" className="border-b border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.code}
                href={item.href}
                className="group border border-hairline bg-canvas hover:border-emerald-signal/60 p-3.5 flex items-start gap-3 transition-colors"
              >
                <div className="w-8 h-8 shrink-0 border border-emerald-signal/35 bg-emerald-soft flex items-center justify-center text-emerald-signal">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[9px] text-emerald-signal font-semibold">
                      {item.code}
                    </span>
                    <h2 className="text-xs sm:text-[13px] font-semibold text-ink group-hover:text-clinical transition-colors leading-snug">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-[11px] text-ink-secondary mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
