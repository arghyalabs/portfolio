import React from "react";
import { ArrowDown, ArrowRight, BarChart3, Cpu, Dna, FlaskConical } from "lucide-react";

const WORKFLOW_NODES = [
  {
    step: "01",
    title: "Pharmaceutical & Biological Sciences",
    subtitle: "B.Pharm Foundation • Pharmacology, Medicinal Chemistry, Genetics & GMP QA",
    tags: ["MAKAUT 8.19 CGPA", "NPTEL CADD & Genome Editing", "Gluconate QA"],
    icon: FlaskConical,
  },
  {
    step: "02",
    title: "Computational Methods & Data Analysis",
    subtitle: "Sequence Statistics, Molecular Descriptors, Knowledge Graphs & Numerical ODEs",
    tags: ["Biopython", "RDKit / Mordred", "QSAR Prep & RK4"],
    icon: Dna,
  },
  {
    step: "03",
    title: "Scientific Software & Applications",
    subtitle: "Full-Stack Research Tools, DAG Orchestration & Typed Simulation DSLs",
    tags: ["BioTool Pro", "Pharmix.Analyzer", "SUTRIX • Synteny • BindLab • BioForge"],
    icon: Cpu,
  },
  {
    step: "04",
    title: "Research & Data-Driven Solutions",
    subtitle: "Reproducible Analysis, Curated Datasets, Docking Hypotheses & Evaluation",
    tags: ["CI/CD Verified Pipelines", "Traceable Outputs", "Transparent Limitations"],
    icon: BarChart3,
  },
];

export function ScientificWorkflowInfographic() {
  return (
    <section aria-labelledby="workflow-infographic-heading" className="border-b border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-hairline pb-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-widest text-clinical font-semibold">
              MULTIDISCIPLINARY METHODOLOGY
            </span>
            <h2 id="workflow-infographic-heading" className="font-serif text-3xl text-ink tracking-tight">
              From Pharmaceutical Sciences to Scientific Software
            </h2>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            PHARMA × COMPUTATIONAL BIOLOGY × ENGINEERING
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 items-stretch">
          {WORKFLOW_NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <div key={node.step} className="flex flex-col lg:flex-row items-stretch gap-3">
                <div className="flex-1 border border-hairline bg-canvas p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold text-emerald-signal">
                        PHASE {node.step}
                      </span>
                      <Icon className="w-4 h-4 text-clinical" />
                    </div>
                    <h3 className="font-serif text-xl text-ink leading-snug">{node.title}</h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">{node.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2 border-t border-hairline">
                    {node.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 border border-hairline bg-surface font-mono text-[9px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {idx < WORKFLOW_NODES.length - 1 && (
                  <div className="flex items-center justify-center text-emerald-signal shrink-0 py-1 lg:py-0">
                    <ArrowRight className="hidden lg:block w-4 h-4" />
                    <ArrowDown className="lg:hidden w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
