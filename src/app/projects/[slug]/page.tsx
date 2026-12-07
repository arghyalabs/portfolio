import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, CheckCircle2, ExternalLink, FileCode2, GitBranch } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ProjectSchematicSvg } from "@/components/ProjectSchematicSvg";
import { ProjectScreenshotGallery } from "@/components/ProjectScreenshotGallery";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found | Arghya Ghosh" };
  }

  return {
    title: `${project.name} — ${project.primaryCategory} | ${PROFILE.name}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.fullName} | ${PROFILE.name}`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-hairline bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <Link
            href="/#pipeline"
            className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio Monograph</span>
          </Link>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline-strong bg-canvas hover:border-clinical font-mono text-xs text-ink"
          >
            <GitBranch className="w-3.5 h-3.5 text-clinical" />
            <span>arghyalabs/{project.name}</span>
            <ExternalLink className="w-3 h-3 text-ink-muted" />
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Title & Metadata */}
        <div className="border-b border-hairline pb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
            <span className="text-clinical font-semibold">{project.stageNumber}</span>
            <span>•</span>
            <span>{project.catalogId}</span>
            <span>•</span>
            <span>{project.primaryCategory}</span>
            <span>•</span>
            <span className="text-emerald-signal">{project.reproStatus}</span>
            <span>•</span>
            <span>{project.operationalStatus}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink tracking-tight">{project.fullName}</h1>
          <p className="text-base text-ink-secondary max-w-3xl leading-relaxed">{project.shortDescription}</p>
        </div>

        {/* Architecture Diagram */}
        <ArchitectureDiagram steps={project.architectureSteps} projectName={project.name} />

        {/* Real Screenshots Gallery or Honest Architectural Schematic + CLI Transcript */}
        {project.screenshots.length > 0 ? (
          <ProjectScreenshotGallery
            screenshots={project.screenshots}
            projectName={project.name}
          />
        ) : project.schematicType ? (
          <ProjectSchematicSvg type={project.schematicType} />
        ) : null}

        {project.cliTranscript && (
          <section className="border border-hairline bg-surface p-5 space-y-2">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-emerald-signal font-semibold">
              Verified CLI Execution &amp; Trajectory Output (bio.exe)
            </h2>
            <pre className="font-mono text-xs leading-relaxed text-ink-secondary overflow-x-auto whitespace-pre bg-canvas p-4 border border-hairline">
              {project.cliTranscript}
            </pre>
          </section>
        )}

        {/* Overview & Motivation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="border border-hairline bg-surface p-5 space-y-2">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-clinical font-semibold">
              01. Project Overview
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">{project.overview}</p>
          </section>
          <section className="border border-hairline bg-surface p-5 space-y-2">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-clinical font-semibold">
              02. Problem &amp; Research Motivation
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">{project.motivation}</p>
          </section>
        </div>

        {/* Objectives & Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="border border-hairline bg-surface p-5 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              03. Objectives
            </h2>
            <ul className="space-y-2">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2 text-sm text-ink-secondary leading-relaxed">
                  <span className="font-mono text-clinical">→</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-hairline bg-surface p-5 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              04. Key Implemented Features
            </h2>
            <ul className="space-y-2">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-sm text-ink-secondary leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-signal shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Engineering Decisions */}
        <section className="border border-hairline bg-surface p-5 space-y-3">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
            05. Technical Architecture &amp; Engineering Decisions
          </h2>
          <ul className="space-y-2">
            {project.engineeringDecisions.map((dec) => (
              <li key={dec} className="flex items-start gap-2 text-sm text-ink-secondary leading-relaxed">
                <FileCode2 className="w-4 h-4 text-clinical shrink-0 mt-0.5" />
                <span>{dec}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* My Contribution & Technical Approach */}
        <section className="border border-emerald-signal/35 bg-surface p-5 space-y-3">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-emerald-signal font-semibold">
            My Contribution &amp; Technical Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-ink-secondary leading-relaxed">
            <div>
              <span className="font-mono text-[10px] uppercase text-ink-muted block mb-1">My Contribution</span>
              <p>{project.contribution.myContribution}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-ink-muted block mb-1">Scientific Methodology</span>
              <p>{project.contribution.scientificMethodology}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-ink-muted block mb-1">Evidence</span>
              <p>{project.contribution.evidence}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-ink-muted block mb-1">Future Improvements</span>
              <p>{project.contribution.futureImprovements}</p>
            </div>
          </div>
        </section>

        {/* Concepts & Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <section className="border border-hairline bg-surface p-5 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              06. Scientific Concepts
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.scientificConcepts.map((c) => (
                <span key={c} className="px-2.5 py-1 border border-hairline bg-canvas text-xs text-ink-secondary">
                  {c}
                </span>
              ))}
            </div>
          </section>

          <section className="border border-hairline bg-surface p-5 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              07. Technology Stack
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <span key={t} className="px-2.5 py-1 border border-hairline-strong bg-surface-muted font-mono text-xs text-ink">
                  {t}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Status & Limitations */}
        <section className="border border-amber-signal/40 bg-amber-soft p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-signal shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-amber-signal font-semibold">
              08. Implementation Status &amp; Limitations
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">{project.statusAndLimitations}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
