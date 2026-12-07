import React from "react";
import { FlaskConical, Dna, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ICONS = [FlaskConical, Dna, Terminal];

export function AboutMonograph() {
  return (
    <section id="about" className="border-b border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Section Label */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">MOD-00</span>
              <span>/</span>
              <span>SYNTHESIS &amp; BACKGROUND</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">About Me</h2>
            <p className="font-mono text-xs text-ink-muted leading-relaxed">
              {PROFILE.status}
              <br />
              {PROFILE.languages}
              <br />
              Independent Scientific Software &amp; Pharmaceutical Foundation.
            </p>
          </div>

          {/* Editorial Introduction + 3 Highlight Cards */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROFILE.aboutHighlights.map((item, idx) => {
                const Icon = ICONS[idx] ?? FlaskConical;
                return (
                  <div
                    key={item.code}
                    className="border border-hairline bg-surface p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-widest text-ink-muted">
                        INDEX {item.code}
                      </span>
                      <Icon className="w-4 h-4 text-clinical" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-ink mb-1">{item.title}</h3>
                      <p className="text-xs text-ink-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
