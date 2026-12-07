# Arghya Ghosh — Computational Biology & Pharmaceutical Sciences Portfolio

Personal scientific portfolio for **Arghya Ghosh** (`arghyalabs`), built with **Next.js**, **TypeScript**, and **Tailwind CSS** in an editorial monograph design (`[ PAPER ]` and `[ LAB DARK ]` themes).

> **Note:** While developing locally, if another app is already using port `3000`, run this portfolio on a dedicated port such as `3100` (`npx next start -p 3100` or `npx next dev -p 3100`) and open `http://localhost:3100`.

## Key Modules

- **Recruiter Lens Switcher**: `[ ALL ]`, `[ PYTHON & COMP-BIO ]`, `[ CLINICAL & PHARMA ]`, and `[ AI EVALUATION ]` dynamically highlight matching evidence and tailored CV PDFs.
- **MOD-01 — In Silico R&D Pipeline**: 5-stage connected showcase of all 6 public `arghyalabs` repositories (*BioTool Pro*, *Pharmix.Analyzer*, *SUTRIX*, *Synteny*, *BindLab*, and *BioForge*) with category filters, hover-to-trace skill illumination, architecture diagrams, real UI screenshots / CLI telemetry, and dedicated `/projects/[slug]` pages.
- **MOD-02 — Verified Audit & Research Ledger**: GMP/scientific batch verification records (`RES-01`, `PUB-02`, `QA-03`, `EVAL-04`).
- **MOD-03 — Credentials & Licensing Strip**: B.Pharm (MAKAUT, `8.19 CGPA`), WBPC Pharmacist Registration status, and IIT NPTEL certifications (`noc25-bt52`, `noc25-bt62`).
- **MOD-04 — Field Notes**: *BioBits & Bytes* podcast showcase with embedded Spotify player.
- **MOD-05 — Contact & Resume**: Direct GitHub, LinkedIn, `mailto:` composer, and lens-specific downloadable PDF resumes in `public/resume/`.

## Local Development

```bash
npm install
npm run lint
npm run build
npx next start -p 3100
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel deployment, custom domain setup, and content update instructions.
