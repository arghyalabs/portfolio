import React from "react";

interface ProjectSchematicSvgProps {
  type: "sutrix" | "synteny" | "bindlab" | "bioforge";
  compact?: boolean;
}

export function ProjectSchematicSvg({ type, compact = false }: ProjectSchematicSvgProps) {
  return (
    <div className={`border border-hairline bg-canvas ${compact ? "p-2.5" : "p-4"}`}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[9px] uppercase tracking-widest text-ink-muted">
          ARCHITECTURAL SCHEMATIC (NOT A UI SCREENSHOT)
        </span>
        <span className="font-mono text-[9px] text-clinical uppercase">{type}</span>
      </div>

      <svg
        viewBox="0 0 360 140"
        className="w-full h-auto block"
        role="img"
        aria-label={`${type} scientific architecture schematic`}
      >
        <rect x="0" y="0" width="360" height="140" fill="var(--bg-surface)" stroke="var(--border-hairline)" />

        {type === "sutrix" && (
          <g>
            {/* Tabular data curation -> RDKit/Mordred -> Feature filtering -> QSAR Matrix */}
            <rect x="16" y="24" width="74" height="92" fill="var(--bg-canvas)" stroke="var(--border-hairline-strong)" />
            <line x1="24" y1="42" x2="82" y2="42" stroke="var(--accent-clinical)" strokeWidth="1.4" />
            <line x1="24" y1="58" x2="72" y2="58" stroke="currentColor" strokeOpacity="0.3" />
            <line x1="24" y1="74" x2="78" y2="74" stroke="currentColor" strokeOpacity="0.3" />
            <line x1="24" y1="90" x2="66" y2="90" stroke="currentColor" strokeOpacity="0.3" />
            <text x="53" y="108" textAnchor="middle" fontSize="7.5" className="font-mono fill-current text-ink-muted">
              RAW CSV/SMILES
            </text>

            <path d="M 94 70 L 122 70" stroke="var(--accent-emerald)" strokeWidth="1.5" />
            <rect x="126" y="34" width="96" height="72" fill="var(--bg-canvas)" stroke="var(--accent-clinical)" />
            <text x="174" y="56" textAnchor="middle" fontSize="8" className="font-mono fill-current text-ink font-semibold">
              RDKit + Mordred
            </text>
            <text x="174" y="72" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              Var • Pearson • MI
            </text>
            <text x="174" y="86" textAnchor="middle" fontSize="7" className="font-mono fill-current text-emerald-signal">
              RFE Feature Audit
            </text>

            <path d="M 226 70 L 254 70" stroke="var(--accent-emerald)" strokeWidth="1.5" />
            <rect x="258" y="24" width="86" height="92" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" />
            <text x="301" y="48" textAnchor="middle" fontSize="8" className="font-mono fill-current text-emerald-signal font-semibold">
              QSAR READY
            </text>
            <rect x="272" y="60" width="58" height="8" fill="var(--accent-emerald-soft)" />
            <rect x="272" y="74" width="44" height="8" fill="var(--accent-clinical-soft)" />
            <rect x="272" y="88" width="52" height="8" fill="var(--accent-emerald-soft)" />
          </g>
        )}

        {type === "synteny" && (
          <g>
            {/* DAG Nodes */}
            <g stroke="var(--accent-clinical)" strokeWidth="1.3" fill="none">
              <path d="M 88 45 C 115 45, 115 70, 142 70" />
              <path d="M 88 95 C 115 95, 115 70, 142 70" />
              <path d="M 222 70 L 258 70" stroke="var(--accent-emerald)" />
            </g>
            <rect x="20" y="28" width="68" height="34" fill="var(--bg-canvas)" stroke="var(--border-hairline-strong)" />
            <text x="54" y="48" textAnchor="middle" fontSize="7.5" className="font-mono fill-current text-ink">
              FASTA / SEQ
            </text>

            <rect x="20" y="78" width="68" height="34" fill="var(--bg-canvas)" stroke="var(--border-hairline-strong)" />
            <text x="54" y="98" textAnchor="middle" fontSize="7.5" className="font-mono fill-current text-ink">
              LIGAND SDF
            </text>

            <rect x="142" y="44" width="80" height="52" fill="var(--bg-canvas)" stroke="var(--accent-clinical)" />
            <text x="182" y="64" textAnchor="middle" fontSize="8" className="font-mono fill-current text-clinical font-semibold">
              ESMFold DAG
            </text>
            <text x="182" y="80" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              pLDDT + MSA
            </text>

            <rect x="258" y="38" width="84" height="64" fill="var(--bg-canvas)" stroke="var(--accent-emerald)" />
            <text x="300" y="60" textAnchor="middle" fontSize="8" className="font-mono fill-current text-emerald-signal font-semibold">
              VINA / POCKET
            </text>
            <text x="300" y="76" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              Celery Provenance
            </text>
          </g>
        )}

        {type === "bindlab" && (
          <g>
            {/* Hexagon ligand -> Lipinski matrix -> Docking box */}
            <g stroke="var(--accent-clinical)" strokeWidth="1.5" fill="none">
              <polygon points="58,42 82,56 82,84 58,98 34,84 34,56" />
              <circle cx="58" cy="70" r="13" strokeDasharray="3 3" />
              <line x1="82" y1="56" x2="106" y2="46" />
            </g>
            <circle cx="106" cy="46" r="4" fill="var(--accent-emerald)" />
            <text x="64" y="118" textAnchor="middle" fontSize="7.5" className="font-mono fill-current text-ink-muted">
              RDKIT WASM
            </text>

            <line x1="118" y1="70" x2="144" y2="70" stroke="var(--accent-emerald)" strokeWidth="1.4" />

            <rect x="148" y="34" width="90" height="72" fill="var(--bg-canvas)" stroke="var(--border-hairline-strong)" />
            <text x="193" y="54" textAnchor="middle" fontSize="7.5" className="font-mono fill-current text-ink font-semibold">
              LIPINSKI RO5
            </text>
            <text x="193" y="70" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              MW • LogP • TPSA
            </text>
            <text x="193" y="86" textAnchor="middle" fontSize="7" className="font-mono fill-current text-emerald-signal">
              HBD / HBA PASS
            </text>

            <line x1="238" y1="70" x2="262" y2="70" stroke="var(--accent-emerald)" strokeWidth="1.4" />
            <rect x="266" y="34" width="78" height="72" fill="var(--bg-canvas)" stroke="var(--accent-clinical)" strokeDasharray="3 2" />
            <text x="305" y="64" textAnchor="middle" fontSize="8" className="font-mono fill-current text-clinical font-semibold">
              MOL* 3D
            </text>
            <text x="305" y="80" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              Vina Pose Box
            </text>
          </g>
        )}

        {type === "bioforge" && (
          <g>
            {/* DSL -> AST/HIR -> RK4 curve */}
            <rect x="16" y="32" width="84" height="76" fill="var(--bg-canvas)" stroke="var(--border-hairline-strong)" />
            <text x="58" y="54" textAnchor="middle" fontSize="7.5" className="font-mono fill-current text-ink font-semibold">
              RUST COMPILER
            </text>
            <text x="58" y="70" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              Logos → AST
            </text>
            <text x="58" y="84" textAnchor="middle" fontSize="7" className="font-mono fill-current text-emerald-signal">
              HIR Unit Check
            </text>

            <line x1="100" y1="70" x2="128" y2="70" stroke="var(--accent-emerald)" strokeWidth="1.5" />

            <rect x="132" y="24" width="212" height="92" fill="var(--bg-canvas)" stroke="var(--accent-clinical)" />
            <line x1="150" y1="98" x2="328" y2="98" stroke="currentColor" strokeOpacity="0.25" />
            <line x1="150" y1="40" x2="150" y2="98" stroke="currentColor" strokeOpacity="0.25" />
            <path
              d="M 150 92 C 180 90, 205 56, 238 48 C 272 42, 300 44, 326 44"
              fill="none"
              stroke="var(--accent-emerald)"
              strokeWidth="2"
            />
            <path
              d="M 150 48 C 185 52, 215 74, 250 86 C 285 95, 305 95, 326 95"
              fill="none"
              stroke="var(--accent-clinical)"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
            <text x="242" y="110" textAnchor="middle" fontSize="7" className="font-mono fill-current text-ink-muted">
              RK4 ODE &amp; VELOCITY VERLET SOLVERS
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
