import React from "react";
import { ArrowRight } from "lucide-react";
import { ArchitectureNode } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  steps: ArchitectureNode[];
  projectName: string;
}

export function ArchitectureDiagram({ steps, projectName }: ArchitectureDiagramProps) {
  return (
    <div className="border border-hairline bg-canvas p-4">
      <div className="flex items-center justify-between border-b border-hairline pb-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
          SYSTEM ARCHITECTURE — {projectName.toUpperCase()}
        </span>
        <span className="font-mono text-[10px] text-emerald-signal">DATA FLOW</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {steps.map((node, index) => (
          <div key={node.label} className="flex items-stretch gap-2">
            <div className="flex-1 border border-hairline-strong bg-surface p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[9px] text-clinical font-semibold">
                  0{index + 1}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-signal/80" />
              </div>
              <div>
                <p className="text-xs font-semibold text-ink leading-snug">{node.label}</p>
                <p className="font-mono text-[10px] text-ink-muted mt-0.5 leading-tight">
                  {node.sublabel}
                </p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="hidden lg:flex items-center text-ink-muted shrink-0">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
