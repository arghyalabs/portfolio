"use client";

import React from "react";
import { Compass, Sparkles } from "lucide-react";
import { EXPLORE_DIRECTIONS, SKILL_GROUPS, SkillItem } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

export function SkillsIndex() {
  const {
    lens,
    hoveredProject,
    highlightedSkillProjectSlugs,
    setHighlightedSkillProjectSlugs,
  } = usePortfolio();

  const handleSkillClick = (skill: SkillItem) => {
    setHighlightedSkillProjectSlugs(skill.projectSlugs);
    const el = document.getElementById("pipeline");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="skills" className="border-b border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
        {/* Skills Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">INDEX-04</span>
              <span>/</span>
              <span>TECHNICAL SKILLS &amp; TOOLING TAXONOMY</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">
              Domain-Indexed Technical Skills
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Grouped by scientific and engineering domain without arbitrary percentage bars. Click any badge to filter matching repositories in the pipeline above.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 border border-hairline bg-canvas font-mono text-[11px]">
            <Sparkles className={`w-3.5 h-3.5 ${hoveredProject ? "text-emerald-signal" : "text-ink-muted"}`} />
            <span className={hoveredProject ? "text-emerald-signal font-semibold" : "text-ink-muted"}>
              {hoveredProject
                ? `ACTIVE TRACE: ${hoveredProject.name} (${hoveredProject.skillTags.length} skills)`
                : "PIPELINE TRACE READY"}
            </span>
          </div>
        </div>

        {/* 7 Domain Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div key={group.code} className="border border-hairline bg-canvas p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-2 border-b border-hairline pb-2.5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-clinical font-semibold">
                    DOMAIN {group.code}
                  </span>
                  <h3 className="font-serif text-xl text-ink mt-0.5">{group.title}</h3>
                </div>
                <span className="font-mono text-[10px] text-ink-muted">{group.items.length} ITEMS</span>
              </div>

              <p className="text-xs text-ink-muted">{group.subtitle}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {group.items.map((item) => {
                  const isTraced = hoveredProject
                    ? hoveredProject.skillTags.includes(item.name)
                    : false;
                  const matchesLens = lens === "all" || item.lenses.includes(lens);
                  const isSelectedFilter =
                    highlightedSkillProjectSlugs !== null &&
                    item.projectSlugs.some((s) => highlightedSkillProjectSlugs.includes(s));

                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handleSkillClick(item)}
                      title={`${item.kind} — Used in ${item.projectSlugs.length} repo(s). Click to filter pipeline.`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-xs transition-all cursor-pointer ${
                        isTraced
                          ? "border-emerald-signal bg-emerald-soft text-emerald-signal font-semibold ring-1 ring-emerald-signal/40"
                          : isSelectedFilter
                          ? "border-clinical bg-clinical-soft text-clinical font-medium"
                          : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
                      } ${!hoveredProject && !matchesLens ? "opacity-40" : "opacity-100"}`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[9px] uppercase text-ink-muted">
                        {item.kind.slice(0, 3)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Research & Development Directions: "What I Want to Explore" */}
        <div className="border-t border-hairline pt-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                <Compass className="w-3.5 h-3.5 text-clinical" />
                <span>FUTURE RESEARCH DIRECTIONS</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink">What I Want to Explore</h3>
            </div>
            <p className="text-xs text-ink-secondary max-w-lg leading-relaxed">
              &ldquo;I am interested in developing computational tools that make biological and pharmaceutical research more accessible, reproducible and analytically powerful.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {EXPLORE_DIRECTIONS.map((dir) => (
              <div key={dir.code} className="border border-hairline bg-canvas p-3.5 space-y-1.5">
                <span className="font-mono text-[10px] text-clinical font-semibold">{dir.code}</span>
                <h4 className="text-xs font-semibold text-ink leading-snug">{dir.title}</h4>
                <p className="text-[11px] text-ink-muted leading-relaxed">{dir.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
