import React from "react";
import { Briefcase, Dna, FlaskConical, Terminal } from "lucide-react";
import { CAREER_INTERESTS } from "@/data/portfolio";

const TRACK_ICONS = [Dna, FlaskConical, Terminal];

export function CareerInterestsStrip() {
  return (
    <section aria-labelledby="career-interests-heading" className="border-b border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-hairline pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <Briefcase className="w-3.5 h-3.5 text-clinical" />
              <span>ROLE ALIGNMENT</span>
            </div>
            <h2 id="career-interests-heading" className="font-serif text-3xl text-ink tracking-tight">
              Areas of Professional Interest
            </h2>
          </div>
          <p className="text-xs text-ink-secondary max-w-md">
            Connected entry-level applications of pharmaceutical sciences, bioinformatics, and scientific software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CAREER_INTERESTS.map((area, idx) => {
            const Icon = TRACK_ICONS[idx] ?? Dna;
            return (
              <div
                key={area.code}
                className="border border-hairline bg-surface p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between border-b border-hairline pb-2">
                    <span className="font-mono text-[10px] text-clinical font-semibold">
                      {area.code}
                    </span>
                    <Icon className="w-4 h-4 text-emerald-signal" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink leading-snug">{area.title}</h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">{area.summary}</p>
                </div>

                <div className="pt-2 border-t border-hairline space-y-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-ink-muted block">
                    Target Entry-Level Roles
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {area.targetRoles.map((role) => (
                      <span
                        key={role}
                        className="px-2 py-0.5 border border-hairline bg-canvas font-mono text-[10px] text-ink"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
