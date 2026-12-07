"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Filter,
  GitBranch,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import {
  OperationalStatus,
  PROJECT_FILTERS,
  PROJECTS,
  ProjectFilterCategory,
  ProjectItem,
  ReproStatus,
} from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";
import { ProjectSchematicSvg } from "./ProjectSchematicSvg";

function statusBadgeStyle(status: ReproStatus) {
  switch (status) {
    case "CI/CD VERIFIED":
      return "border-emerald-signal/40 bg-emerald-soft text-emerald-signal";
    case "ACTIVE R&D":
      return "border-amber-signal/40 bg-amber-soft text-amber-signal";
    case "DEPLOYED":
      return "border-clinical/40 bg-clinical-soft text-clinical";
    default:
      return "border-hairline-strong bg-surface-muted text-ink-secondary";
  }
}

function operationalBadgeStyle(status: OperationalStatus) {
  switch (status) {
    case "Operational":
      return "border-emerald-signal/40 bg-emerald-soft text-emerald-signal";
    case "Partially Operational":
      return "border-clinical/35 bg-clinical-soft text-clinical";
    case "Research Architecture":
      return "border-amber-signal/40 bg-amber-soft text-amber-signal";
    default:
      return "border-hairline bg-canvas text-ink-muted";
  }
}

export function PipelineModule() {
  const {
    lens,
    hoveredProject,
    setHoveredProject,
    setSelectedProject,
    highlightedSkillProjectSlugs,
    setHighlightedSkillProjectSlugs,
    openLightbox,
  } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>("All Projects");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (highlightedSkillProjectSlugs && highlightedSkillProjectSlugs.length > 0) {
        if (!highlightedSkillProjectSlugs.includes(project.slug)) return false;
      }
      if (activeFilter === "All Projects") return true;
      return project.filterCategories.includes(activeFilter);
    });
  }, [activeFilter, highlightedSkillProjectSlugs]);

  const handleOpenSheet = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  const toggleContribution = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="pipeline" className="border-b border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-hairline pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="text-clinical font-semibold">MOD-01</span>
              <span>/</span>
              <span>IN SILICO R&amp;D PIPELINE (6 REPOSITORIES)</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">
              Independent Projects &amp; Technical Development
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Organized as a 5-stage computational biology &amp; pharmaceutical R&amp;D pipeline. Expand{" "}
              <span className="font-mono text-xs text-ink">My Contribution</span> on any card, click any screenshot for lossless full screen, or hover a repository to illuminate its stack in the{" "}
              <a href="#skills" className="underline decoration-hairline-strong hover:text-clinical">
                Skills Index
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted shrink-0">
            <Layers className="w-3.5 h-3.5 text-emerald-signal" />
            <span>
              {hoveredProject
                ? `ILLUMINATING STACK: ${hoveredProject.name.toUpperCase()}`
                : "HOVER NODE TO TRACE SKILLS"}
            </span>
          </div>
        </div>

        {/* Category Filters & Skill Filter Chip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by category">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted mr-1">
              <Filter className="w-3 h-3" />
              Filter:
            </span>
            {PROJECT_FILTERS.map((cat) => {
              const selected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                    selected
                      ? "border-clinical bg-clinical-soft text-clinical font-semibold"
                      : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {highlightedSkillProjectSlugs && highlightedSkillProjectSlugs.length > 0 && (
            <button
              type="button"
              onClick={() => setHighlightedSkillProjectSlugs(null)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-emerald-signal/50 bg-emerald-soft text-emerald-signal font-mono text-[11px] cursor-pointer"
            >
              <span>Filtered by selected skill ({visibleProjects.length})</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Connected 5-Stage Pipeline Ribbon */}
        <div className="hidden lg:grid grid-cols-5 border border-hairline bg-surface divide-x divide-hairline">
          {[
            { stage: "STAGE 01", title: "Sequence & Target Prep", repo: "BioTool Pro" },
            { stage: "STAGE 02", title: "Literature & Discovery", repo: "Pharmix.Analyzer" },
            { stage: "STAGE 03", title: "Curation & QSAR Audit", repo: "SUTRIX" },
            { stage: "STAGE 04", title: "Structure & Docking", repo: "Synteny + BindLab" },
            { stage: "STAGE 05", title: "Mechanistic Simulation", repo: "BioForge" },
          ].map((step) => (
            <div key={step.stage} className="px-3.5 py-2.5 flex flex-col gap-0.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-clinical font-semibold">{step.stage}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-signal/70" />
              </div>
              <span className="text-xs font-medium text-ink">{step.title}</span>
              <span className="font-mono text-[10px] text-ink-muted">{step.repo}</span>
            </div>
          ))}
        </div>

        {/* Project Cards Grid */}
        {visibleProjects.length === 0 ? (
          <div className="border border-hairline bg-surface p-8 text-center space-y-2">
            <p className="text-sm text-ink-secondary">No repositories match the current filter combination.</p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All Projects");
                setHighlightedSkillProjectSlugs(null);
              }}
              className="px-3 py-1.5 border border-hairline-strong bg-canvas font-mono text-xs text-ink cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
            {visibleProjects.map((project) => {
              const matchesLens = lens === "all" || project.lenses.includes(lens);
              const isHovered = hoveredProject?.id === project.id;
              const isExpanded = Boolean(expandedCards[project.id]);
              const previewImage = project.screenshots[0];

              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  className={`group border bg-surface flex flex-col justify-between transition-all duration-200 ${
                    project.featured
                      ? "border-emerald-signal/45 ring-1 ring-emerald-signal/15"
                      : "border-hairline"
                  } ${
                    isHovered ? "border-clinical shadow-sm" : "hover:border-hairline-strong"
                  } ${matchesLens ? "opacity-100" : "opacity-40"}`}
                >
                  <div>
                    {/* Card Top Telemetry Strip */}
                    <div className="px-4 py-2.5 border-b border-hairline flex items-center justify-between gap-2 bg-surface-muted/40">
                      <div className="flex items-center gap-2 font-mono text-[10px]">
                        <span className="text-ink-muted">{project.catalogId}</span>
                        <span className="text-hairline-strong">•</span>
                        <span className="text-clinical font-semibold">{project.stageNumber}</span>
                      </div>
                      <span
                        className={`px-1.5 py-0.5 border font-mono text-[9px] tracking-wider ${statusBadgeStyle(
                          project.reproStatus
                        )}`}
                      >
                        {project.reproStatus}
                      </span>
                    </div>

                    {/* Visual Area */}
                    <div className="p-4 pb-0">
                      {previewImage ? (
                        <div className="border border-hairline bg-canvas overflow-hidden">
                          <div className="px-2.5 py-1 border-b border-hairline flex items-center justify-between gap-2 bg-surface-muted/50">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-signal">
                              UI GALLERY • {project.screenshots.length} VIEWS
                            </span>
                            <button
                              type="button"
                              onClick={() => openLightbox(project.screenshots, 0, project.name)}
                              className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-clinical hover:underline cursor-pointer"
                              aria-label={`Open ${project.name} screenshots in full screen`}
                            >
                              <Maximize2 className="w-2.5 h-2.5" />
                              <span>Full Screen</span>
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => openLightbox(project.screenshots, 0, project.name)}
                            className="block w-full text-left cursor-zoom-in"
                            aria-label={`Inspect ${project.name} screenshot in full screen`}
                          >
                            <Image
                              src={previewImage.src}
                              alt={previewImage.alt}
                              width={1280}
                              height={720}
                              className="w-full h-36 object-cover object-top block"
                            />
                          </button>
                        </div>
                      ) : project.schematicType ? (
                        <ProjectSchematicSvg type={project.schematicType} compact />
                      ) : null}
                    </div>

                    {/* Card Body */}
                    <div className="p-4 space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif text-2xl text-ink leading-tight">
                              {project.name}
                            </h3>
                            {project.featured && (
                              <span className="font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5 border border-emerald-signal/40 bg-emerald-soft text-emerald-signal font-semibold">
                                FEATURED
                              </span>
                            )}
                          </div>
                          <span
                            className={`px-1.5 py-0.5 border font-mono text-[9px] tracking-wider ${operationalBadgeStyle(
                              project.operationalStatus
                            )}`}
                          >
                            {project.operationalStatus}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-ink-muted">
                          {project.stageTitle} • {project.primaryCategory}
                        </p>
                      </div>

                      <p className="text-xs sm:text-[13px] text-ink-secondary leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {/* 3–6 Technology Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 border border-hairline bg-canvas font-mono text-[10px] text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Expandable My Contribution & Technical Approach */}
                      <div className="border border-hairline bg-canvas">
                        <button
                          type="button"
                          onClick={() => toggleContribution(project.id)}
                          aria-expanded={isExpanded}
                          className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left font-mono text-[10px] uppercase tracking-wider text-clinical font-semibold hover:bg-surface-muted/60 transition-colors cursor-pointer"
                        >
                          <span>My Contribution &amp; Technical Approach</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-3 pb-3 pt-2 border-t border-hairline space-y-2 text-[11px] text-ink-secondary leading-relaxed">
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted block">
                                Problem
                              </span>
                              <p>{project.contribution.problem}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-signal block">
                                My Contribution
                              </span>
                              <p>{project.contribution.myContribution}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted block">
                                Scientific Methodology
                              </span>
                              <p>{project.contribution.scientificMethodology}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted block">
                                Technical Implementation
                              </span>
                              <p>{project.contribution.technicalImplementation}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted block">
                                Evidence
                              </span>
                              <p>{project.contribution.evidence}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-amber-signal block">
                                Limitations
                              </span>
                              <p>{project.contribution.limitations}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[9px] uppercase tracking-wider text-clinical block">
                                Future Improvements
                              </span>
                              <p>{project.contribution.futureImprovements}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-4 py-3 border-t border-hairline flex items-center justify-between gap-2 bg-surface-muted/20">
                    <button
                      type="button"
                      onClick={() => handleOpenSheet(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-clinical hover:underline cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-mono text-[11px] text-ink-muted hover:text-ink transition-colors"
                      >
                        Full Page
                      </Link>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} on GitHub`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-secondary hover:text-ink transition-colors"
                      >
                        <GitBranch className="w-3 h-3" />
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
