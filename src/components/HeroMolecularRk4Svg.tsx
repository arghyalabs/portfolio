import React from "react";

export function HeroMolecularRk4Svg() {
  return (
    <div className="relative border border-hairline bg-surface p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-hairline pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-signal animate-signal-dot" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            FIG. 01 — LIGAND TOPOLOGY → RK4 KINETIC SOLVER
          </span>
        </div>
        <span className="font-mono text-[10px] text-clinical">h = 0.05 • O(h⁴)</span>
      </div>

      <svg
        viewBox="0 0 540 280"
        className="w-full h-auto block"
        role="img"
        aria-label="Scientific illustration showing a molecular graph structure transitioning into a Runge-Kutta fourth-order kinetic integration curve"
      >
        <defs>
          <pattern id="lab-minor-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Subtle Coordinate Grid */}
        <rect x="0" y="0" width="540" height="280" fill="url(#lab-minor-grid)" className="text-ink" />

        {/* Left Panel Label */}
        <text x="18" y="24" className="fill-current text-ink-muted font-mono" fontSize="9" letterSpacing="1.2">
          CHEMINFORMATICS GRAPH (SMILES / RDKIT)
        </text>
        <text x="305" y="24" className="fill-current text-ink-muted font-mono" fontSize="9" letterSpacing="1.2">
          RK4 ODE TRAJECTORY (BIOFORGE)
        </text>

        {/* Vertical divider hairline */}
        <line x1="258" y1="36" x2="258" y2="245" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" className="text-ink" />

        {/* Molecular Scaffold (Benzene ring + fused heterocycle/substituents) */}
        <g stroke="var(--accent-clinical)" strokeWidth="1.6" fill="none">
          {/* Aromatic hexagon centered at (110, 140), r=46 */}
          <polygon points="110,94 150,117 150,163 110,186 70,163 70,117" />
          {/* Inner aromatic resonance dashed ring */}
          <circle cx="110" cy="140" r="27" strokeDasharray="4 4" strokeOpacity="0.55" />
          {/* Substituent bonds */}
          <line x1="110" y1="94" x2="110" y2="62" />
          <line x1="70" y1="117" x2="40" y2="100" />
          <line x1="70" y1="163" x2="42" y2="182" />
          <line x1="150" y1="117" x2="186" y2="98" />
          <line x1="186" y1="98" x2="216" y2="115" stroke="var(--accent-emerald)" />
          <line x1="150" y1="163" x2="188" y2="180" />
          <line x1="188" y1="180" x2="220" y2="162" />
        </g>

        {/* Transition bridge from Molecular Graph to RK4 ODE */}
        <path
          d="M 216 115 C 245 115, 255 170, 290 198"
          fill="none"
          stroke="var(--accent-emerald)"
          strokeWidth="1.5"
          className="animate-rk4-flow"
        />

        {/* Atom Nodes */}
        <g>
          {[
            { cx: 110, cy: 94, r: 4, label: "C" },
            { cx: 150, cy: 117, r: 4, label: "C" },
            { cx: 150, cy: 163, r: 4, label: "C" },
            { cx: 110, cy: 186, r: 4, label: "C" },
            { cx: 70, cy: 163, r: 4, label: "C" },
            { cx: 70, cy: 117, r: 4, label: "C" },
          ].map((n, idx) => (
            <circle key={idx} cx={n.cx} cy={n.cy} r={n.r} fill="var(--bg-surface)" stroke="var(--accent-clinical)" strokeWidth="1.6" />
          ))}

          {/* Heteroatom highlights */}
          <circle cx="110" cy="60" r="9" fill="var(--bg-surface)" stroke="var(--accent-clinical)" strokeWidth="1.4" />
          <text x="110" y="63.5" textAnchor="middle" fontSize="9" className="font-mono fill-current text-clinical font-semibold">
            N
          </text>

          <circle cx="38" cy="99" r="9" fill="var(--bg-surface)" stroke="var(--accent-clinical)" strokeWidth="1.4" />
          <text x="38" y="102.5" textAnchor="middle" fontSize="9" className="font-mono fill-current text-clinical font-semibold">
            O
          </text>

          <circle cx="216" cy="115" r="5" fill="var(--accent-emerald)" className="animate-signal-dot" />
          <circle cx="188" cy="180" r="4" fill="var(--bg-surface)" stroke="var(--accent-clinical)" strokeWidth="1.4" />
          <circle cx="220" cy="162" r="4" fill="var(--bg-surface)" stroke="var(--accent-clinical)" strokeWidth="1.4" />
        </g>

        {/* Right Side: RK4 Kinetic Plot Axes */}
        <g stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" className="text-ink">
          <line x1="290" y1="54" x2="290" y2="228" />
          <line x1="290" y1="228" x2="516" y2="228" />
        </g>

        {/* Reference Asymptote */}
        <line x1="290" y1="84" x2="512" y2="84" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="2 4" className="text-ink" />
        <text x="458" y="78" fontSize="8.5" className="font-mono fill-current text-ink-muted">
          C_ss plateau
        </text>

        {/* Secondary Substrate Curve */}
        <path
          d="M 290 95 C 325 102, 355 148, 395 178 C 435 206, 475 214, 512 216"
          fill="none"
          stroke="var(--accent-clinical)"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeDasharray="4 3"
        />

        {/* Primary RK4 Response Curve */}
        <path
          d="M 290 198 C 320 195, 345 142, 385 112 C 425 84, 465 86, 512 85"
          fill="none"
          stroke="var(--accent-emerald)"
          strokeWidth="2.2"
        />

        {/* RK4 Sampled Integration Nodes k1..k4 */}
        {[
          { x: 290, y: 198, tag: "y₀" },
          { x: 342, y: 152, tag: "k₁" },
          { x: 385, y: 112, tag: "k₂" },
          { x: 438, y: 90, tag: "k₃" },
          { x: 492, y: 85, tag: "k₄" },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="3.6" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
            <text x={pt.x - 4} y={pt.y - 9} fontSize="8.5" className="font-mono fill-current text-ink-muted">
              {pt.tag}
            </text>
          </g>
        ))}

        {/* Axis Captions */}
        <text x="290" y="244" fontSize="8.5" className="font-mono fill-current text-ink-muted">
          t = 0
        </text>
        <text x="488" y="244" fontSize="8.5" className="font-mono fill-current text-ink-muted">
          t (s)
        </text>
        <text x="275" y="142" fontSize="8.5" transform="rotate(-90 275 142)" textAnchor="middle" className="font-mono fill-current text-ink-muted">
          [COMPLEX]
        </text>

        {/* Bottom Monograph Telemetry Strip */}
        <text x="18" y="268" fontSize="8.5" className="font-mono fill-current text-ink-muted">
          MOL: C₁₁H₁₃NO • MW: 175.23 • LOGP: 1.84 (LIPINSKI PASS)
        </text>
        <text x="305" y="268" fontSize="8.5" className="font-mono fill-current text-emerald-signal">
          d[P]/dt = k₁[E][S] − k₂[P]
        </text>
      </svg>
    </div>
  );
}
