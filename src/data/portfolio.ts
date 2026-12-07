export type RecruiterLens = "all" | "comp-bio" | "clinical-pharma" | "ai-eval";

export type ProjectFilterCategory =
  | "All Projects"
  | "Bioinformatics"
  | "Computational Biology"
  | "Cheminformatics"
  | "Pharmaceutical R&D"
  | "Scientific Software";

export type ReproStatus = "CI/CD VERIFIED" | "IN DEVELOPMENT" | "ACTIVE R&D" | "DEPLOYED";

export type OperationalStatus =
  | "Operational"
  | "Partially Operational"
  | "Prototype"
  | "In Development"
  | "Research Architecture";

export type ProficiencyTier =
  | "Practical Experience"
  | "Project Experience"
  | "Familiarity / Currently Learning";

export interface ArchitectureNode {
  label: string;
  sublabel: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectContribution {
  problem: string;
  myContribution: string;
  scientificMethodology: string;
  technicalImplementation: string;
  evidence: string;
  limitations: string;
  futureImprovements: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  catalogId: string;
  stageNumber: string;
  stageTitle: string;
  name: string;
  fullName: string;
  repoUrl: string;
  primaryCategory: string;
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  reproStatus: ReproStatus;
  operationalStatus: OperationalStatus;
  featured: boolean;
  lenses: Exclude<RecruiterLens, "all">[];
  shortDescription: string;
  overview: string;
  motivation: string;
  objectives: string[];
  features: string[];
  engineeringDecisions: string[];
  architectureSteps: ArchitectureNode[];
  scientificConcepts: string[];
  techStack: string[];
  skillTags: string[];
  statusAndLimitations: string;
  contribution: ProjectContribution;
  screenshots: ProjectScreenshot[];
  schematicType?: "sutrix" | "synteny" | "bindlab" | "bioforge";
  cliTranscript?: string;
}

export interface LedgerEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  output: string;
  metricStamp: string;
  lenses: Exclude<RecruiterLens, "all">[];
  evidenceNote: string;
  verificationDetails: {
    classification: string;
    scope: string[];
    verificationStatus: string;
    attachmentSlot?: string;
  };
}

export interface CredentialCard {
  index: string;
  category: string;
  title: string;
  institution: string;
  detail: string;
  statusPill: string;
  lenses: Exclude<RecruiterLens, "all">[];
  verificationDetails: {
    issuer: string;
    identifiers: string[];
    areasCovered: string[];
    verificationNote: string;
    certificatePath: string | null;
  };
}

export interface SkillItem {
  name: string;
  kind: "Language" | "Technique" | "Framework" | "Library" | "Tool" | "Domain";
  proficiency: ProficiencyTier;
  projectSlugs: string[];
  lenses: Exclude<RecruiterLens, "all">[];
}

export interface SkillGroup {
  code: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface CareerInterestArea {
  code: string;
  title: string;
  summary: string;
  targetRoles: string[];
}

export interface LensConfig {
  id: RecruiterLens;
  label: string;
  shortLabel: string;
  description: string;
  resumeTitle: string;
  resumeSubtitle: string;
  resumePdfPath: string | null;
  resumeHighlights: string[];
}

export const SITE_URL = "https://arghya-portfolio-phi.vercel.app";

export const PROFILE = {
  name: "Arghya Ghosh",
  monographName: "ARGHYA GHOSH",
  handle: "arghyalabs",
  roleTitle: "Bioinformatics | Computational Biology | Scientific Computing",
  tagline: "Bridging Pharmaceutical Sciences and Computational Biology Through Code.",
  altTagline: "Bioinformatics | Computational Biology | Pharmaceutical Sciences | Scientific Software Development",
  heroSummary:
    "I build computational tools and data-driven workflows that connect pharmaceutical sciences, biological research and modern software engineering.",
  availabilityBadge: "OPEN TO ENTRY-LEVEL OPPORTUNITIES",
  location: "Howrah, West Bengal, India (Remote Ready)",
  languages: "English (Fluent Written & Verbal) • Bengali (Native) • Hindi (Proficient)",
  status: "Entry-level Professional / Fresher • B.Pharm Graduate (2022–2026)",
  githubUrl: "https://github.com/arghyalabs",
  linkedinUrl: "https://www.linkedin.com/in/arghya007/",
  email: "arghyag545@gmail.com" as string | null,
  aboutParagraphs: [
    "My academic foundation is in Pharmaceutical Sciences (B.Pharm, MAKAUT), complemented by practical exploration in Bioinformatics, Computational Biology and scientific software development.",
    "I enjoy exploring how computational techniques address biological and pharmaceutical problems—from DNA sequence analysis and molecular characterization to protein structure prediction, docking workflows and biomedical data interpretation.",
    "Through six independent scientific software repositories, I combine pharmaceutical domain knowledge with Python, Rust, FastAPI, RDKit, Biopython and TypeScript.",
    "I am seeking entry-level opportunities across bioinformatics analysis, cheminformatics, pharmaceutical R&D data analysis, scientific software engineering and biomedical AI evaluation.",
  ],
  aboutHighlights: [
    {
      code: "01",
      title: "Pharmaceutical Foundation",
      detail: "B.Pharm coursework in pharmacology, medicinal chemistry, biochemistry, microbiology and GMP QA exposure.",
    },
    {
      code: "02",
      title: "Computational Biology",
      detail: "Independent projects spanning DNA sequence analysis, protein folding pipelines, docking and biological kinetics.",
    },
    {
      code: "03",
      title: "Scientific Software Development",
      detail: "Reproducible analytical interfaces and scientific data pipelines across Python, Rust, FastAPI and React.",
    },
  ],
};

export const LENS_CONFIGS: Record<RecruiterLens, LensConfig> = {
  all: {
    id: "all",
    label: "ALL",
    shortLabel: "All",
    description: "Full Computational Monograph — Pharmaceutical foundation, 6 open-source repositories, QA exposure & AI evaluation.",
    resumeTitle: "Computational Biology & Pharmaceutical Sciences CV",
    resumeSubtitle: "Comprehensive overview across scientific software, B.Pharm coursework, QA training, and AI evaluation.",
    resumePdfPath: "/resume/arghya-ghosh-cv.pdf",
    resumeHighlights: [
      "Bachelor of Pharmacy (B.Pharm), Bharat Technology (MAKAUT), 2022–2026 — 8.19 CGPA (Provisional)",
      "6 public scientific software repositories on GitHub (arghyalabs) spanning Python, Rust, RDKit, Biopython & Next.js",
      "Supervised Quality Assurance Trainee at Gluconate Healthcare Limited (~150 Hrs GMP/BMR/IPQC exposure)",
      "Qualified Search Quality Evaluator — RWS TrainAI / Project Callisto (3/3 qualification exams passed)",
    ],
  },
  "comp-bio": {
    id: "comp-bio",
    label: "PYTHON & COMP-BIO",
    shortLabel: "Comp-Bio",
    description: "Highlights all 6 arghyalabs repositories, Python/Rust computational stack, and bioinformatics workflows.",
    resumeTitle: "Life Sciences & Computational Biology Resume",
    resumeSubtitle: "Focused on Bioinformatics, Cheminformatics, Scientific Data Engineering & Computational Modelling.",
    resumePdfPath: "/resume/arghya-ghosh-cv.pdf",
    resumeHighlights: [
      "SUTRIX: Chemical/toxicological dataset curation, RDKit/Mordred enrichment, RFE feature selection & CI/CD",
      "BioTool Pro: Biopython + FastAPI DNA sequence analyzer (GC%, Tm, ORFs, translation, primers & restriction sites)",
      "Pharmix.Analyzer: Biomedical NLP, Neo4j knowledge graphs, FAISS semantic retrieval & transcriptomic reversal",
      "Synteny, BindLab & BioForge: ESMFold/Vina DAG pipelines, 3D ligand studio, and Rust RK4 kinetics DSL",
    ],
  },
  "clinical-pharma": {
    id: "clinical-pharma",
    label: "CLINICAL & PHARMA",
    shortLabel: "Clinical",
    description: "Elevates B.Pharm (8.19 CGPA), WBPC pharmacist registration status, Gluconate QA training, and book chapter.",
    resumeTitle: "Clinical / Health Domain Expert Resume",
    resumeSubtitle: "Focused on Pharmaceutical Sciences, GMP Quality Assurance Exposure, Documentation & Biomedical Writing.",
    resumePdfPath: "/resume/arghya-ghosh-clinical-pharma.pdf",
    resumeHighlights: [
      "B.Pharm (2022–2026), Bharat Technology (MAKAUT) — 8.19 CGPA; WBPC Pharmacist Registration submitted (expected Feb–Mar 2027)",
      "Quality Assurance Trainee, Gluconate Healthcare Limited (Jan–Feb 2026, ~150 Hrs) — supervised exposure to BMR, IPQC & SOP compliance",
      "Co-Author, Biomedical Book Chapter (Apr 2026) — Sections 5 & 6 synthesized from 30+ primary sources (19 review corrections resolved)",
      "IIT NPTEL Certifications: Genome Editing & Engineering (Elite + Silver, noc25-bt52) and Computer Aided Drug Design (noc25-bt62)",
    ],
  },
  "ai-eval": {
    id: "ai-eval",
    label: "AI EVALUATION",
    shortLabel: "AI Eval",
    description: "Spotlights RWS TrainAI / Project Callisto qualification, rubric-based auditing, fact-checking, and scientific writing.",
    resumeTitle: "Scientific & AI Evaluation Specialist Resume",
    resumeSubtitle: "Focused on Rubric Auditing, Biomedical Fact Verification, Scientific Synthesis & Deterministic Evaluation.",
    resumePdfPath: "/resume/arghya-ghosh-ai-evaluation.pdf",
    resumeHighlights: [
      "Qualified Search Quality Evaluator — RWS TrainAI / Project Callisto (Dec 2026), passing 3/3 qualification exams + live language test",
      "Co-Author, Biomedical Book Chapter (Apr 2026) — rigorous citation verification across 30+ primary sources, 19 defects resolved",
      "Supervised QA Documentation Exposure — BMR & IPQC record review under GMP SOP frameworks",
      "Built Pharmix.Analyzer & SUTRIX with explicit provenance tracking, QSAR readiness diagnostics, and transparent fallback labeling",
    ],
  },
};

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All Projects",
  "Bioinformatics",
  "Computational Biology",
  "Cheminformatics",
  "Pharmaceutical R&D",
  "Scientific Software",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "biotool-pro",
    slug: "biotool-pro",
    catalogId: "01 / 06",
    stageNumber: "STAGE 01",
    stageTitle: "Sequence & Target Prep",
    name: "BioTool Pro",
    fullName: "BioTool Pro – Bioinformatics Toolkit",
    repoUrl: "https://github.com/arghyalabs/BioTool_Pro_Project",
    primaryCategory: "Bioinformatics",
    filterCategories: ["Bioinformatics", "Computational Biology", "Scientific Software"],
    reproStatus: "IN DEVELOPMENT",
    operationalStatus: "Partially Operational",
    featured: true,
    lenses: ["comp-bio"],
    shortDescription:
      "Full-stack bioinformatics toolkit addressing fragmented nucleotide utilities by combining Biopython sequence analysis, ORF translation, primer design, restriction mapping and structured reporting.",
    overview:
      "Developed a web-based bioinformatics toolkit enabling students and researchers to validate DNA sequences, compute GC% and melting temperature, extract ORFs, translate proteins, design PCR primers, and export structured Excel/PDF reports.",
    motivation:
      "Routine molecular biology checks—GC%, Tm, reverse complements, restriction sites, and batch FASTA parsing—are often scattered across legacy single-purpose tools. BioTool Pro consolidates these sequence workflows into one cohesive FastAPI + Next.js workspace.",
    objectives: [
      "Provide deterministic sequence validation and nucleotide metrics (length, GC%, Tm, reverse complement, motif search).",
      "Implement ORF identification and DNA-to-protein translation using Biopython.",
      "Support PCR primer parameter checks, restriction enzyme site mapping, and Excel/PDF export.",
    ],
    features: [
      "DNA sequence validation, length, GC-content, and melting-temperature calculation",
      "Reverse complement generation and motif position detection",
      "Open Reading Frame (ORF) identification and DNA-to-protein translation",
      "PCR primer design utilities and restriction enzyme site detection",
      "Batch FASTA processing with Excel (SheetJS) and PDF (jsPDF) report generation",
    ],
    engineeringDecisions: [
      "Separated Biopython sequence computation in FastAPI from the responsive Next.js/TypeScript client.",
      "Added client-side SheetJS and jsPDF export utilities so tabular and summary outputs can be saved directly.",
    ],
    architectureSteps: [
      { label: "FASTA / DNA Input", sublabel: "Validation & Sanitization" },
      { label: "FastAPI + Biopython", sublabel: "GC%, Tm, ORF, Translation" },
      { label: "Analysis Workspace", sublabel: "Primers & Restriction Sites" },
      { label: "Structured Export", sublabel: "XLSX & PDF Reports" },
    ],
    scientificConcepts: [
      "DNA Sequence Analysis",
      "GC Content & Melting Temperature",
      "Open Reading Frames (ORFs)",
      "Genetic Code & Translation",
      "PCR Primer Design",
      "Restriction Enzyme Mapping",
    ],
    techStack: ["Python", "FastAPI", "Biopython", "Next.js", "React", "TypeScript", "Tailwind CSS", "SheetJS", "jsPDF"],
    skillTags: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Biopython",
      "FASTA Processing",
      "Sequence Alignment",
      "Protein Sequence Analysis",
      "Next.js",
      "React",
      "FastAPI",
      "REST APIs",
    ],
    statusAndLimitations:
      "Partially operational local/self-hosted web application. Intended for exploratory sequence analysis and educational/research workflows rather than clinical diagnostics.",
    contribution: {
      problem: "Routine DNA analysis tasks (GC%, Tm, ORF calling, primer checks, restriction mapping) are split across disconnected legacy web tools.",
      myContribution: "Designed the full-stack Next.js frontend and FastAPI/Biopython endpoints, connecting sequence validation, multi-module navigation, and Excel/PDF exports.",
      scientificMethodology: "Nucleotide composition statistics, thermodynamic Tm estimation, six-frame reading analysis, codon translation, and restriction motif matching.",
      technicalImplementation: "Python, FastAPI, Biopython, Next.js, React, TypeScript, Tailwind CSS, SheetJS, jsPDF.",
      evidence: "3 UI screenshots in gallery (Dashboard, DNA Analyzer Results with 21 bp / 47.62% GC / 31.8°C output, and Sidebar) plus public GitHub repository.",
      limitations: "Designed for local execution without an attached hosted backend demo; intended for exploratory sequence analysis rather than clinical pipelines.",
      futureImprovements: "Add hosted demo deployment, automated unit test suite in CI, and multi-sequence alignment visualization.",
    },
    screenshots: [
      {
        src: "/images/projects/biotool-dashboard.png",
        alt: "BioTool Pro dashboard displaying DNA Analysis, Restriction Sites, Primer Design, and ORF Finder modules",
        caption: "BioTool Pro main toolkit dashboard.",
      },
      {
        src: "/images/projects/biotool-results.png",
        alt: "BioTool Pro DNA Sequence Analyzer showing length, GC content, melting temperature, reverse complement, and motif detection",
        caption: "DNA Sequence Analyzer output with Excel/PDF export controls.",
      },
      {
        src: "/images/projects/biotool-fullpage.png",
        alt: "BioTool Pro full navigation sidebar featuring DNA Analyzer, Restriction Finder, Primer Design, ORF Finder, Protein Translator, and Batch Analyzer",
        caption: "Full BioTool Pro module sidebar & DNA Analyzer workspace.",
      },
    ],
  },
  {
    id: "pharmix-analyzer",
    slug: "pharmix-analyzer",
    catalogId: "02 / 06",
    stageNumber: "STAGE 02",
    stageTitle: "Literature & Target Discovery",
    name: "Pharmix.Analyzer",
    fullName: "Pharmix.Analyzer – Biomedical Discovery Platform",
    repoUrl: "https://github.com/arghyalabs/pharmix.analyzer",
    primaryCategory: "Pharmaceutical R&D",
    filterCategories: ["Pharmaceutical R&D", "Bioinformatics", "Scientific Software"],
    reproStatus: "IN DEVELOPMENT",
    operationalStatus: "Prototype",
    featured: true,
    lenses: ["comp-bio", "ai-eval", "clinical-pharma"],
    shortDescription:
      "Biomedical discovery prototype addressing fragmented drug-repurposing signals by uniting literature mining, Neo4j knowledge graphs, FAISS semantic search and transcriptomic reversal.",
    overview:
      "Developed an exploratory biomedical research workspace uniting literature metadata extraction (PubMed, bioRxiv, ClinicalTrials.gov), entity/relation extraction, Neo4j knowledge graph exploration, FAISS semantic retrieval, and transcriptomic signature reversal.",
    motivation:
      "Drug repurposing hypotheses span disconnected modalities—unstructured biomedical abstracts, clinical trial registries, pathway graphs, and gene-expression perturbation signatures. Pharmix.Analyzer prototypes how those signals can be queried together.",
    objectives: [
      "Index scientific literature and clinical trial metadata for semantic retrieval with FAISS.",
      "Model drug–protein–pathway–disease relationships inside a queryable Neo4j knowledge graph.",
      "Prototype transcriptomic signature reversal comparing disease and compound perturbation profiles.",
    ],
    features: [
      "Biomedical literature metadata extraction across PubMed, bioRxiv, and ClinicalTrials.gov adapters",
      "Named-entity recognition and drug–protein–disease relationship extraction",
      "Neo4j knowledge graph construction with shortest-path and neighborhood exploration",
      "FAISS vector semantic search and transcriptomic signature reversal workspace",
    ],
    engineeringDecisions: [
      "Paired Neo4j graph traversal with FAISS vector search so relational pathway queries and semantic text retrieval complement one another.",
      "Explicitly surfaced sandbox/cached badges in the UI to distinguish pre-seeded demonstration records from live API fetches.",
    ],
    architectureSteps: [
      { label: "PubMed / bioRxiv / GEO", sublabel: "Literature & Trial Adapters" },
      { label: "Biomedical NLP", sublabel: "NER & Relation Extraction" },
      { label: "Neo4j + FAISS", sublabel: "Graph & Vector Indexing" },
      { label: "Discovery Workspace", sublabel: "Repurposing & Reversal" },
    ],
    scientificConcepts: [
      "Literature Mining & Biomedical NER",
      "Biomedical Knowledge Graphs",
      "Transcriptomic Signature Reversal",
      "Drug–Disease Associations",
      "Vector Semantic Retrieval",
      "Computational Drug Repurposing",
    ],
    techStack: ["Python", "FastAPI", "React", "TypeScript", "Neo4j", "FAISS", "NumPy", "HTTPX", "Pydantic"],
    skillTags: [
      "Python",
      "TypeScript",
      "NumPy",
      "React",
      "FastAPI",
      "Neo4j",
      "FAISS",
      "REST APIs",
    ],
    statusAndLimitations:
      "Prototype research platform: certain transcriptomic signatures and drug-repurposing evaluations use pre-seeded demonstration records for reproducible exploration. Not a clinically validated decision-support system.",
    contribution: {
      problem: "Drug-repurposing hypotheses are fragmented across biomedical abstracts, pathway graphs, trial registries, and gene-expression signatures.",
      myContribution: "Built the React/TypeScript discovery modules and FastAPI backend adapters integrating Neo4j graph queries, FAISS vector search, and transcriptomic signature workflows.",
      scientificMethodology: "Biomedical NER, multi-hop drug–target–disease knowledge graphs, dense vector similarity, and GEO/LINCS expression reversal.",
      technicalImplementation: "Python, FastAPI, React, TypeScript, Neo4j, FAISS, NumPy, HTTPX, Pydantic.",
      evidence: "5 UI screenshots in gallery (Repurpose Explorer, Transcriptomic Lab, Hypothesis Engine, Semantic Vector Search, Drug Analyzer) + repository.",
      limitations: "Pre-seeded demonstration records are used for offline sandbox evaluations; not clinically validated or intended for clinical decision support.",
      futureImprovements: "Add automated benchmark evaluation against curated DrugBank/RepoDB ground-truth datasets and live Neo4j container orchestration.",
    },
    screenshots: [
      {
        src: "/images/projects/pharmix-repurpose.png",
        alt: "Pharmix.Analyzer Repurpose Explorer showing confidence filters and Neo4j score profiles",
        caption: "Repurpose Explorer workspace with score profile selection.",
      },
      {
        src: "/images/projects/pharmix-transcriptomics.png",
        alt: "Pharmix.Analyzer Transcriptomic Reversal Lab comparing GEO disease signatures with LINCS compound profiles",
        caption: "Transcriptomic Reversal Lab parameter interface.",
      },
      {
        src: "/images/projects/pharmix-hypothesis.png",
        alt: "Pharmix.Analyzer Explainable AI Hypothesis Generation Engine showing confidence metrics and biological query composer",
        caption: "Hypothesis Generation Engine & biological query composer.",
      },
      {
        src: "/images/projects/pharmix-semantic.png",
        alt: "Pharmix.Analyzer Semantic Vector Search workspace over offline-first sentence embeddings for papers, targets, and pathways",
        caption: "Semantic Vector Search across literature, targets, and pathways.",
      },
      {
        src: "/images/projects/pharmix-analyzer.png",
        alt: "Pharmix.Analyzer Drug Analyzer interface for resolving molecular targets via live adapter or Neo4j graph",
        caption: "Drug Analyzer target-resolution search controls.",
      },
    ],
  },
  {
    id: "sutrix",
    slug: "sutrix",
    catalogId: "03 / 06",
    stageNumber: "STAGE 03",
    stageTitle: "Data Curation & QSAR Readiness",
    name: "SUTRIX",
    fullName: "SUTRIX – Scientific Data Orchestrator",
    repoUrl: "https://github.com/arghyalabs/SUTRIX",
    primaryCategory: "Cheminformatics",
    filterCategories: ["Cheminformatics", "Pharmaceutical R&D", "Scientific Software"],
    reproStatus: "CI/CD VERIFIED",
    operationalStatus: "Partially Operational",
    featured: true,
    lenses: ["comp-bio", "ai-eval"],
    shortDescription:
      "Scientific data-engineering platform addressing messy toxicological datasets through SMILES sanitization, RDKit/Mordred descriptor enrichment, statistical feature selection and QSAR readiness.",
    overview:
      "Developed a scientific data-processing platform tailored for chemical and toxicological datasets—automating schema mapping, SMILES parsing, molecular descriptor calculation, statistical quality checks, feature selection, and QSAR-readiness reporting.",
    motivation:
      "Toxicology and QSAR datasets frequently suffer from inconsistent column schemas, mixed concentration units, duplicate structures, and uncurated descriptors. SUTRIX standardizes pre-modelling curation before predictive modelling runs.",
    objectives: [
      "Ingest heterogeneous CSV/Excel chemical datasets and harmonize schemas deterministically.",
      "Enrich molecular entries with RDKit and Mordred physicochemical descriptors.",
      "Apply transparent statistical filtering and report dataset QSAR readiness.",
    ],
    features: [
      "CSV/Excel ingestion, scientific column mapping, and dataset harmonization",
      "SMILES validation and RDKit + Mordred molecular descriptor enrichment",
      "Hierarchical dataset segregation and missing-data quality diagnostics",
      "Feature selection via Variance filtering, Pearson correlation, Mutual Information, and RFE",
      "Rule-based QSAR-readiness diagnostics and WebSocket job progress streaming",
    ],
    engineeringDecisions: [
      "Backed analytical storage with DuckDB and Parquet for fast columnar transformations alongside SQLAlchemy metadata.",
      "Configured GitHub Actions CI workflows for both backend tests and frontend build verification.",
    ],
    architectureSteps: [
      { label: "CSV / Excel / SMILES", sublabel: "Ingestion & Mapping" },
      { label: "RDKit + Mordred", sublabel: "Descriptor Enrichment" },
      { label: "DuckDB + Scikit-learn", sublabel: "Variance, Pearson, MI, RFE" },
      { label: "QSAR Readiness Audit", sublabel: "Rule-Based Diagnostics" },
    ],
    scientificConcepts: [
      "Computational Toxicology",
      "SMILES Standardization",
      "Molecular Descriptor Calculation",
      "Variance & Correlation Filtering",
      "Mutual Information & RFE",
      "QSAR Dataset Readiness",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "Pandas",
      "NumPy",
      "RDKit",
      "Mordred",
      "Scikit-learn",
      "DuckDB",
      "Parquet",
      "Docker",
      "GitHub Actions",
    ],
    skillTags: [
      "Python",
      "Pandas",
      "NumPy",
      "SciPy",
      "Scikit-learn",
      "RDKit",
      "Mordred",
      "SMILES",
      "Molecular Descriptors",
      "QSAR Data Preparation",
      "FastAPI",
      "React",
      "DuckDB",
      "Docker",
      "GitHub Actions",
      "REST APIs",
    ],
    statusAndLimitations:
      "Partially operational platform with GitHub Actions CI/CD workflows verifying backend tests and frontend builds. Model recommendation logic is strictly rule-based for QSAR readiness—it does not claim to train or validate production predictive toxicology models.",
    contribution: {
      problem: "Chemical and ecotoxicological datasets often arrive with uncurated SMILES, mixed units, missingness, and collinearity that break QSAR pipelines.",
      myContribution: "Architected the end-to-end FastAPI/DuckDB backend and React workbench, implementing SMILES validation, RDKit/Mordred enrichment, feature-selection modules, and CI/CD workflows.",
      scientificMethodology: "Cheminformatics descriptor generation, variance/Pearson correlation pruning, Mutual Information, Recursive Feature Elimination (RFE), and rule-based QSAR diagnostics.",
      technicalImplementation: "Python, FastAPI, React, Vite, Pandas, NumPy, SciPy, Scikit-learn, RDKit, Mordred, DuckDB, Parquet, Docker, GitHub Actions.",
      evidence: "5 verified UI screenshots (Dashboard, QSAR Pipeline, Ecotoxicity Table Grid, Clinical Survival Workbench, Scatter Matrix) + GitHub Actions CI workflows.",
      limitations: "QSAR readiness recommendations are rule-based diagnostics; the platform does not claim validated production predictive toxicology models.",
      futureImprovements: "Add OECD QSAR Toolbox export alignment and automated applicability-domain (Williams plot) validation benchmarks.",
    },
    screenshots: [
      {
        src: "/images/projects/sutrix-dashboard.png",
        alt: "SUTRIX Scientific Operating Dashboard displaying ecotoxicity endpoint distribution, measurement units, completeness scan, and live diagnostics",
        caption: "SUTRIX Scientific Operating Dashboard & Live Diagnostics.",
      },
      {
        src: "/images/projects/sutrix-qsar.png",
        alt: "SUTRIX QSAR and Modeling Pipeline view showing pipeline progress, model parameters, and diagnostic recommendations",
        caption: "SUTRIX QSAR Readiness & Diagnostics Pipeline.",
      },
      {
        src: "/images/projects/sutrix-table.png",
        alt: "SUTRIX interactive data grid showing ecotoxicity dataset with SMILES strings, CAS numbers, species, and formula bar",
        caption: "Interactive Ecotoxicity Table Grid with SMILES & CAS curation.",
      },
      {
        src: "/images/projects/sutrix-clinical.png",
        alt: "SUTRIX Clinical Trial Survival Workbench displaying Cox forest hazard ratios and Kaplan-Meier survival curves",
        caption: "Clinical Trial Survival Workbench (Cox Forest Plot & Kaplan-Meier).",
      },
      {
        src: "/images/projects/sutrix-charts.png",
        alt: "SUTRIX Visualization Studio displaying bivariate correlation scatter matrix and Pearson statistical summary",
        caption: "Visualization Studio with Correlation Scatter Matrix & Pearson stats.",
      },
    ],
    schematicType: "sutrix",
  },
  {
    id: "synteny",
    slug: "synteny",
    catalogId: "04 / 06",
    stageNumber: "STAGE 04A",
    stageTitle: "Structure & Molecular Interaction",
    name: "Synteny",
    fullName: "Synteny – Computational Biology Workflow Platform",
    repoUrl: "https://github.com/arghyalabs/Synteny",
    primaryCategory: "Computational Biology",
    filterCategories: ["Computational Biology", "Bioinformatics", "Scientific Software"],
    reproStatus: "IN DEVELOPMENT",
    operationalStatus: "Prototype",
    featured: false,
    lenses: ["comp-bio"],
    shortDescription:
      "Visual DAG workflow prototype addressing fragmented structural pipelines by connecting FASTA validation, ESMFold inference, AutoDock Vina preparation, BLAST/MSA and job provenance.",
    overview:
      "Developed a visual directed acyclic graph (DAG) computational biology platform connecting sequence input, ESMFold structure prediction, pLDDT confidence inspection, binding-pocket detection, and AutoDock Vina docking under tracked pipeline provenance.",
    motivation:
      "End-to-end structural bioinformatics chains multiple file formats (FASTA, PDB, PDBQT) and external tools. Synteny models these steps as an explicit DAG with integrity checks and reproducible job orchestration.",
    objectives: [
      "Enable drag-and-drop DAG pipeline authoring using React Flow and NetworkX validation.",
      "Integrate real ESMFold API structure inference and extract per-residue pLDDT confidence scores.",
      "Orchestrate BLAST, Multiple Sequence Alignment, ligand/receptor prep, and AutoDock Vina docking asynchronously.",
    ],
    features: [
      "Visual DAG workflow builder (React Flow + NetworkX cycle/schema validation)",
      "Real ESMFold API connector with PDB handling and pLDDT confidence extraction",
      "AutoDock Vina docking pipeline with RDKit/Meeko ligand preparation and pocket detection",
      "BLAST search, Multiple Sequence Alignment, variant annotation, and batch FASTA processing",
      "Asynchronous Celery/Redis task execution with PostgreSQL provenance tracking",
    ],
    engineeringDecisions: [
      "Used Celery + Redis workers with PostgreSQL provenance records so multi-minute structural tasks execute asynchronously with traceable lineage.",
      "Built explicit scientific integrity validation between DAG nodes before execution begins.",
    ],
    architectureSteps: [
      { label: "FASTA / DAG Graph", sublabel: "React Flow + NetworkX" },
      { label: "ESMFold + Sequence", sublabel: "pLDDT, BLAST & MSA" },
      { label: "Prep & Pocket Detect", sublabel: "RDKit, Meeko & PDBQT" },
      { label: "Vina & Provenance", sublabel: "Docking / Sim Fallback" },
    ],
    scientificConcepts: [
      "Protein Structure Prediction (ESMFold)",
      "pLDDT Confidence Assessment",
      "Molecular Docking (AutoDock Vina)",
      "Binding-Pocket Detection",
      "Sequence Homology & MSA",
      "Workflow Provenance & Reproducibility",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Vite",
      "React Flow",
      "NetworkX",
      "ESMFold API",
      "AutoDock Vina",
      "RDKit",
      "Meeko",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Docker",
    ],
    skillTags: [
      "Python",
      "TypeScript",
      "FASTA Processing",
      "Sequence Alignment",
      "BLAST",
      "Protein Structure Analysis",
      "RDKit",
      "Molecular Docking",
      "React",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    statusAndLimitations:
      "Prototype workflow platform: the ESMFold connector executes live API calls, while real AutoDock Vina docking requires the Vina binary installed in the host environment—otherwise a deterministic simulation fallback runs and is clearly distinguished from physical docking.",
    contribution: {
      problem: "Structural bioinformatics requires chaining FASTA, PDB, and PDBQT steps manually with limited execution provenance.",
      myContribution: "Built the React Flow DAG canvas, NetworkX validation layer, ESMFold API connector, and Celery/Redis/PostgreSQL provenance pipeline.",
      scientificMethodology: "Protein folding confidence extraction (pLDDT), sequence homology alignment, binding-pocket estimation, and receptor–ligand docking orchestration.",
      technicalImplementation: "Python, FastAPI, React, TypeScript, React Flow, NetworkX, ESMFold API, RDKit, Meeko, AutoDock Vina, PostgreSQL, Redis, Celery, Docker.",
      evidence: "3 UI screenshots in gallery (Visual DAG Canvas, Completed Pipeline with 3D View/Contact Map/Console Logs, and Landing Overview) + GitHub repository.",
      limitations: "Physical AutoDock Vina execution requires host binary installation; deterministic fallback runs in sandboxed environments without Vina.",
      futureImprovements: "Bundle containerized Vina/fpocket workers and add full CIF/PDB batch benchmarking.",
    },
    screenshots: [
      {
        src: "/images/projects/synteny-dag.png",
        alt: "Synteny visual DAG workflow builder connecting Sequence Input, ESMFold, DiffDock, and Results Output nodes",
        caption: "Synteny Visual DAG Workflow Canvas.",
      },
      {
        src: "/images/projects/synteny-results.png",
        alt: "Synteny completed pipeline execution showing 3D View, residue alignment, contact map, pLDDT metrics, console output, and downloadable artifacts",
        caption: "Completed Pipeline Execution, 3D View, Contact Map & Provenance Logs.",
      },
      {
        src: "/images/projects/synteny-landing.png",
        alt: "Synteny landing page displaying the 5-stage computational biology workflow execution overview",
        caption: "Synteny Landing Hub & 5-Stage Computational Workflow Overview.",
      },
    ],
    schematicType: "synteny",
  },
  {
    id: "bindlab",
    slug: "bindlab",
    catalogId: "05 / 06",
    stageNumber: "STAGE 04B",
    stageTitle: "Structure & Molecular Interaction",
    name: "BindLab",
    fullName: "BindLab – Molecular Interaction Studio",
    repoUrl: "https://github.com/arghyalabs/BindLab",
    primaryCategory: "Cheminformatics",
    filterCategories: ["Cheminformatics", "Pharmaceutical R&D", "Scientific Software"],
    reproStatus: "IN DEVELOPMENT",
    operationalStatus: "Partially Operational",
    featured: false,
    lenses: ["comp-bio", "clinical-pharma"],
    shortDescription:
      "Interactive molecular design workspace addressing rapid ligand evaluation by combining RDKit WASM descriptors, Lipinski Rule of Five checks, Mol* 3D viewing and Vina docking workflows.",
    overview:
      "Developed an interactive molecular design and receptor–ligand workspace featuring client-side SMILES editing, RDKit molecular descriptor computation, Lipinski drug-likeness checks, 3D pose visualization, and AutoDock Vina docking workflows.",
    motivation:
      "Medicinal chemistry exploration benefits from immediate feedback: editing a ligand functional group, recalculating Lipinski parameters, and inspecting receptor–ligand geometry inside one unified browser studio.",
    objectives: [
      "Run instant 2D/SMILES property validation and Lipinski Rule of Five evaluation via RDKit and RDKit WASM.",
      "Prepare receptors and ligands using Open Babel and Meeko for AutoDock Vina docking.",
      "Render 3D macromolecular complexes and ligand conformations using Mol* (Molstar) and Three.js.",
    ],
    features: [
      "Interactive ligand editing, SMILES validation, and edit-history timeline",
      "RDKit molecular descriptor calculation and Lipinski Rule of Five assessment",
      "Receptor and ligand preparation via Open Babel and Meeko",
      "AutoDock Vina docking integration with Mol* and Three.js / R3F 3D visualization",
    ],
    engineeringDecisions: [
      "Combined RDKit WASM in the browser with Python/RDKit on FastAPI so basic physicochemical feedback stays responsive while heavy prep runs server-side.",
      "Managed complex studio UI and molecular history states cleanly via Zustand.",
    ],
    architectureSteps: [
      { label: "SMILES / Ligand Editor", sublabel: "RDKit WASM & History" },
      { label: "Drug-Likeness Engine", sublabel: "Lipinski & Descriptors" },
      { label: "Prep & Vina Docking", sublabel: "Open Babel + Meeko" },
      { label: "3D Pose Inspector", sublabel: "Mol* & Three.js Canvas" },
    ],
    scientificConcepts: [
      "Ligand-Based Drug Design",
      "SMILES & Structure Validation",
      "Lipinski's Rule of Five",
      "Physicochemical Descriptors",
      "Receptor–Ligand Docking",
      "3D Structural Visualization",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "RDKit",
      "RDKit WASM",
      "AutoDock Vina",
      "Meeko",
      "Open Babel",
      "Mol*",
      "Three.js",
      "Zustand",
    ],
    skillTags: [
      "Python",
      "TypeScript",
      "RDKit",
      "SMILES",
      "Molecular Descriptors",
      "Lipinski's Rule of Five",
      "Molecular Docking",
      "Molecular Modelling",
      "Protein Structure Analysis",
      "React",
      "FastAPI",
    ],
    statusAndLimitations:
      "Partially operational studio: RDKit descriptor computation and AutoDock Vina integration are implemented. Several interaction-analysis and molecular simulation panels currently use mock modules—no validated molecular dynamics or automated non-covalent interaction detection is claimed.",
    contribution: {
      problem: "Medicinal chemistry exploration requires toggling between 2D SMILES editors, descriptor calculators, and 3D PDB viewers.",
      myContribution: "Integrated RDKit WASM + Python RDKit descriptor evaluation, Mol* 3D rendering, Zustand edit-timeline state, and Vina preparation endpoints.",
      scientificMethodology: "SMILES validation, Lipinski Rule of Five physicochemical scoring (MW, LogP, TPSA, HBD/HBA), PDBQT ligand preparation, and 3D conformer inspection.",
      technicalImplementation: "Python, FastAPI, React, TypeScript, RDKit, RDKit WASM, AutoDock Vina, Meeko, Open Babel, Mol*, Three.js, Zustand.",
      evidence: "4 UI screenshots in gallery (3D Workspace, HIV-1 Protease 1HSG Mol* Controls, SMILES Ligand Designer, Ibuprofen Atom Map) + GitHub repository.",
      limitations: "Interaction-detection and molecular dynamics simulation tabs currently use mock modules rather than validated physical MD trajectories.",
      futureImprovements: "Replace mock interaction panels with PLIP/ProLIF non-covalent interaction profiling and real Vina pose scoring benchmarks.",
    },
    screenshots: [
      {
        src: "/images/projects/bindlab-3d.png",
        alt: "BindLab 3D molecular workspace rendering protein receptor cartoon ribbons and docked ligand conformations",
        caption: "BindLab 3D Protein-Ligand Visualization Workspace.",
      },
      {
        src: "/images/projects/bindlab-molstar.png",
        alt: "BindLab 3D Viewer showing HIV-1 Protease 1HSG with Molstar rendering settings and clipping controls",
        caption: "HIV-1 Protease (1HSG) 3D Viewer & Mol* Camera/Clipping Controls.",
      },
      {
        src: "/images/projects/bindlab-ligand.png",
        alt: "BindLab Ligand Designer showing SMILES entry, 2D chemical structure, and RDKit molecular descriptors (MW, LogP, TPSA, HBD/HBA)",
        caption: "BindLab SMILES Ligand Editor & Descriptor Telemetry.",
      },
      {
        src: "/images/projects/bindlab-ibuprofen.png",
        alt: "BindLab 2D structure canvas rendering Ibuprofen SMILES with interactive 15-atom molecular map",
        caption: "Interactive Atom Map & 2D Ligand Structure Canvas (Ibuprofen).",
      },
    ],
    schematicType: "bindlab",
  },
  {
    id: "bioforge",
    slug: "bioforge",
    catalogId: "06 / 06",
    stageNumber: "STAGE 05",
    stageTitle: "Mechanistic Simulation",
    name: "BioForge",
    fullName: "BioForge – Biological Simulation Framework",
    repoUrl: "https://github.com/arghyalabs/BioForge",
    primaryCategory: "Scientific Software",
    filterCategories: ["Scientific Software", "Computational Biology"],
    reproStatus: "ACTIVE R&D",
    operationalStatus: "Research Architecture",
    featured: false,
    lenses: ["comp-bio"],
    shortDescription:
      "Actively developing Rust biology-specific DSL and simulation engine addressing dimensional safety in mechanistic modelling via AST/HIR parsing, unit validation, RK4 ODEs and Velocity Verlet.",
    overview:
      "Developing a domain-specific programming language and numerical simulation runtime in Rust for modeling gene expression kinetics, biochemical reaction networks, and foundational molecular mechanics.",
    motivation:
      "General-purpose simulation scripts often lack compile-time dimensional and unit safety for biological concentrations and reaction rates. BioForge explores a dedicated biological DSL and typed compiler pipeline.",
    objectives: [
      "Design a custom lexer, recursive-descent parser, AST, and High-Level IR (HIR) with semantic unit checking.",
      "Implement deterministic numerical solvers including fourth-order Runge–Kutta (RK4) for ODE kinetics.",
      "Explore molecular mechanics integration (Velocity Verlet and thermostat foundations) with XYZ/OBJ/CSV/JSON outputs.",
    ],
    features: [
      "Custom lexical analyzer (Logos), recursive-descent parser, AST, HIR, and Ariadne diagnostics",
      "Unit-aware semantic validation for biological quantities and reaction rates",
      "Gene expression (transcription/translation) and reaction network ODE modelling via RK4",
      "Foundational molecular mechanics components with Velocity Verlet integration and thermostat",
      "CLI compiler interface (`bio parse | check | run`) outputting CSV/JSON trajectories and XYZ/OBJ geometry",
    ],
    engineeringDecisions: [
      "Selected Rust with Logos and Ariadne to deliver zero-overhead numerical integration alongside human-readable compiler diagnostics.",
      "Separated HIR semantic validation from solver backends to keep unit checking independent of integration schemes.",
    ],
    architectureSteps: [
      { label: "Biological DSL Source", sublabel: "Logos Lexer & Parser" },
      { label: "AST → HIR Validator", sublabel: "Semantic & Unit Checks" },
      { label: "Numerical Solvers", sublabel: "RK4 ODE & Velocity Verlet" },
      { label: "Trajectory Outputs", sublabel: "CSV, JSON, XYZ & OBJ" },
    ],
    scientificConcepts: [
      "Central Dogma Kinetics",
      "Reaction Network ODEs",
      "Fourth-Order Runge–Kutta (RK4)",
      "Velocity Verlet Integration",
      "Dimensional Unit Analysis",
      "Compiler Design (AST / HIR)",
    ],
    techStack: ["Rust", "Cargo", "Logos", "Ariadne", "Clap", "Serde", "AST / HIR", "RK4 ODE Solver"],
    skillTags: [
      "Rust",
      "Git",
    ],
    statusAndLimitations:
      "Research Architecture in active R&D: compiler stages (`parse`, `check`) and foundational numerical solvers (`run`) are implemented iteratively; planned multiscale biological simulation modules are not yet complete or experimentally validated.",
    contribution: {
      problem: "Biological kinetics scripts in general-purpose languages rarely enforce compile-time dimensional unit safety across concentrations, temperatures, and timesteps.",
      myContribution: "Designed and implemented the multi-crate Rust compiler architecture (lexer, recursive-descent parser, AST, HIR diagnostics, CLI) and RK4/Verlet simulation prototypes.",
      scientificMethodology: "Dimensional unit checking, deterministic RK4 ODE integration for reaction kinetics, and Velocity Verlet numerical integration.",
      technicalImplementation: "Rust, Cargo workspace, Logos, Ariadne, Clap, Serde.",
      evidence: "Verified `bio.exe check examples/enzyme_kinetics.bio` CLI output and `AlanineDynamics_measurements.csv` trajectory records + public repository.",
      limitations: "Early-stage research architecture under active development; multiscale tissue/organ modules are roadmap goals and not experimentally validated.",
      futureImprovements: "Complete benchmark validation suite against reference SBML kinetic models and expand trajectory visualization exporters.",
    },
    screenshots: [],
    schematicType: "bioforge",
    cliTranscript: `$ bio.exe check examples/enzyme_kinetics.bio
✓ No errors found.
experiment EnzymeCatalysis {
  protein kinase = load_structure("examples/tiny.pdb")
  environment { temperature = 310.15 K, pH = 7.4 }
  simulate { timestep = 1 fs, duration = 2 ps }
  measure: total_energy(), temperature()
}

# Verified output: AlanineDynamics_measurements.csv
time_ps,distance[Å],total_energy[kJ/mol],temperature[K]
0.0005,2.4924,23.8242,308.4529
0.0105,2.4825,24.7255,308.4529`,
  },
];

export const LEDGER_ENTRIES: LedgerEntry[] = [
  {
    id: "RES-01",
    role: "Undergraduate Life Sciences Researcher",
    organization: "Bharat Technology (MAKAUT), Uluberia",
    period: "2024 – 2026",
    output: "B.Pharm Thesis & Progress Reports",
    metricStamp: "8.19 CGPA • 0 REVISIONS",
    lenses: ["clinical-pharma", "comp-bio"],
    evidenceNote: "Validated therapeutic pathways, lab assay charts & quantitative data against peer-reviewed medicine literature.",
    verificationDetails: {
      classification: "Undergraduate Academic Research (B.Pharm Curriculum)",
      scope: [
        "Authored final-year B.Pharm thesis and academic progress deliverables without required faculty revisions.",
        "Cross-checked pharmacological mechanisms, assay charts, and quantitative tables against peer-reviewed literature.",
        "Applied foundational pharmacology, medicinal chemistry, and biochemistry coursework.",
      ],
      verificationStatus: "Backed by MAKAUT B.Pharm academic record (8.19 CGPA, Final-Year Provisional Certificate, subject to final transcript verification).",
    },
  },
  {
    id: "PUB-02",
    role: "Co-Author, Biomedical Book Chapter",
    organization: "4-Member Research Team, Remote",
    period: "Apr 2026",
    output: "Sections 5–6 (30+ peer-reviewed sources)",
    metricStamp: "19 DEFECTS RESOLVED",
    lenses: ["clinical-pharma", "ai-eval"],
    evidenceNote: "Authored technical sections from primary literature and resolved 19 factual, citation & diagram defects.",
    verificationDetails: {
      classification: "Collaborative Academic Writing & Scientific Review",
      scope: [
        "Co-authored Sections 5 and 6 in a 4-member collaborative team, synthesizing 30+ peer-reviewed primary sources.",
        "Identified and resolved 19 factual, citation, and conceptual diagram defects prior to submission.",
        "Publisher details, final publication status, and ISBN/DOI identifiers can be attached once finalized.",
      ],
      verificationStatus: "Co-author contribution verified; final publisher/DOI record pending upload.",
      attachmentSlot: "public/credentials/book-chapter-evidence.pdf",
    },
  },
  {
    id: "QA-03",
    role: "Quality Assurance Trainee (Supervised)",
    organization: "Gluconate Healthcare Limited, Kolkata",
    period: "Jan – Feb 2026 • ~150 Hrs",
    output: "GMP, SOP, BMR & IPQC Documentation Exposure",
    metricStamp: "SUPERVISED TRAINING • ~150 HRS",
    lenses: ["clinical-pharma", "ai-eval"],
    evidenceNote: "Supervised pharmaceutical QA training covering GMP workflows, SOP compliance, BMR documentation, and IPQC procedures.",
    verificationDetails: {
      classification: "Supervised Industrial Quality Assurance Training (Non-Employment)",
      scope: [
        "Completed approximately 150 hours of supervised QA training exposure at Gluconate Healthcare Limited, Kolkata.",
        "Observed and assisted with GMP Quality Assurance procedures, SOP review, Batch Manufacturing Record (BMR) documentation, and In-Process Quality Control (IPQC) checks.",
        "Supported identification and documentation of numerical and record discrepancies under supervisor oversight.",
      ],
      verificationStatus: "Training completion certificate record ready to attach (subject to certificate verification).",
      attachmentSlot: "public/credentials/gluconate-qa-certificate.pdf",
    },
  },
  {
    id: "EVAL-04",
    role: "Search Quality Evaluator (Qualified Contributor)",
    organization: "RWS TrainAI Community (Project Callisto), Remote",
    period: "Dec 2026",
    output: "Qualification Passed • Rubric & Accuracy Auditing",
    metricStamp: "3/3 EXAMS PASSED",
    lenses: ["ai-eval"],
    evidenceNote: "Passed 3/3 qualification exams + live language test (qualified contributor, not full-time employment).",
    verificationDetails: {
      classification: "Freelance Qualification Assessment (Not Full-Time Employment)",
      scope: [
        "Passed 3/3 multi-phase Project Callisto qualification exams plus a live English language evaluation.",
        "Demonstrated rubric interpretation, search relevance assessment, factual verification, and structured feedback writing.",
        "Evaluated ambiguous search and AI-assisted outputs against strict guideline criteria.",
      ],
      verificationStatus: "RWS TrainAI / Project Callisto qualification achieved (Dec 2026).",
    },
  },
];

export const CREDENTIALS: CredentialCard[] = [
  {
    index: "CRED-01",
    category: "Academic Standing",
    title: "Bachelor of Pharmacy (B.Pharm)",
    institution: "Bharat Technology • MAKAUT, West Bengal (2022–2026)",
    detail:
      "8.19 CGPA (Final-Year Provisional Certificate, subject to final transcript verification). Coursework spans pharmacology, medicinal chemistry, pathophysiology, biochemistry and microbiology.",
    statusPill: "8.19 CGPA",
    lenses: ["clinical-pharma", "comp-bio", "ai-eval"],
    verificationDetails: {
      issuer: "Maulana Abul Kalam Azad University of Technology (MAKAUT), West Bengal",
      identifiers: ["Institution: Bharat Technology, Uluberia", "Period: 2022 – 2026", "CGPA: 8.19 / 10 (Provisional)"],
      areasCovered: [
        "Pharmacology & Pathophysiology",
        "Pharmaceutical & Medicinal Chemistry",
        "Biochemistry & Microbiology",
        "Pharmaceutical Analysis & Quality Assurance",
      ],
      verificationNote: "Subject to final university transcript verification before final publication.",
      certificatePath: null,
    },
  },
  {
    index: "CRED-02",
    category: "Licensure Status",
    title: "WBPC Pharmacist Registration",
    institution: "West Bengal Pharmacy Council",
    detail:
      "Application submitted for Registered Pharmacist licensure following completion of B.Pharm academic requirements and industrial QA training.",
    statusPill: "EXPECTED FEB – MAR 2027",
    lenses: ["clinical-pharma"],
    verificationDetails: {
      issuer: "West Bengal Pharmacy Council (WBPC)",
      identifiers: ["Status: Application Submitted", "Expected Issuance: Feb – Mar 2027"],
      areasCovered: [
        "Registered Pharmacist Regulatory Eligibility",
        "Pharmaceutical Practice & Documentation Compliance",
      ],
      verificationNote: "Registration number will be added once the council issues the final certificate.",
      certificatePath: null,
    },
  },
  {
    index: "CRED-03",
    category: "Specialized Honors",
    title: "IIT NPTEL Certifications",
    institution: "NPTEL / IIT Academic Programs",
    detail:
      "Genome Editing & Engineering — Elite + Silver (noc25-bt52, 12-Week) and Computer Aided Drug Design (noc25-bt62) — verified coursework bridging molecular biology and in silico design.",
    statusPill: "ELITE + SILVER / CERTIFIED",
    lenses: ["comp-bio", "clinical-pharma"],
    verificationDetails: {
      issuer: "NPTEL (National Programme on Technology Enhanced Learning — IITs)",
      identifiers: [
        "Genome Editing & Engineering — Elite + Silver (Course ID: noc25-bt52, 12-Week)",
        "Computer Aided Drug Design — Certified (Course ID: noc25-bt62)",
      ],
      areasCovered: [
        "CRISPR/Cas & Genome Engineering Principles",
        "Structure-Based & Ligand-Based Drug Design",
        "Pharmacophore & Molecular Docking Foundations",
      ],
      verificationNote: "Click-to-open certificate verification slot ready once PDF/PNG scans are added to public/credentials/.",
      certificatePath: null,
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: "01",
    title: "Programming & Scientific Computing",
    subtitle: "Core implementation languages and numerical libraries",
    items: [
      { name: "Python", kind: "Language", proficiency: "Practical Experience", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio", "ai-eval"] },
      { name: "NumPy", kind: "Library", proficiency: "Project Experience", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny"], lenses: ["comp-bio"] },
      { name: "Pandas", kind: "Library", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "SciPy", kind: "Library", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "TypeScript", kind: "Language", proficiency: "Project Experience", projectSlugs: ["pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "JavaScript", kind: "Language", proficiency: "Project Experience", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "Rust", kind: "Language", proficiency: "Familiarity / Currently Learning", projectSlugs: ["bioforge"], lenses: ["comp-bio"] },
    ],
  },
  {
    code: "02",
    title: "Bioinformatics & Computational Biology",
    subtitle: "Sequence utilities, protein structure prediction and transcriptomics",
    items: [
      { name: "Biopython", kind: "Library", proficiency: "Project Experience", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "FASTA Processing", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["biotool-pro", "synteny"], lenses: ["comp-bio"] },
      { name: "BLAST", kind: "Tool", proficiency: "Project Experience", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Sequence Alignment", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["synteny", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "Protein Sequence Analysis", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["biotool-pro", "synteny"], lenses: ["comp-bio"] },
      { name: "Protein Structure Analysis", kind: "Domain", proficiency: "Project Experience", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "ESMFold", kind: "Tool", proficiency: "Project Experience", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Transcriptomics", kind: "Domain", proficiency: "Familiarity / Currently Learning", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "clinical-pharma"] },
    ],
  },
  {
    code: "03",
    title: "Cheminformatics & Drug Discovery",
    subtitle: "Molecular descriptors, QSAR preparation and docking workflows",
    items: [
      { name: "RDKit", kind: "Library", proficiency: "Project Experience", projectSlugs: ["sutrix", "synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Mordred", kind: "Library", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "SMILES", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["sutrix", "bindlab"], lenses: ["comp-bio"] },
      { name: "Molecular Descriptors", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["sutrix", "bindlab"], lenses: ["comp-bio"] },
      { name: "QSAR Data Preparation", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Lipinski's Rule of Five", kind: "Technique", proficiency: "Practical Experience", projectSlugs: ["bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Molecular Docking", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Molecular Modelling", kind: "Domain", proficiency: "Familiarity / Currently Learning", projectSlugs: ["bindlab", "bioforge"], lenses: ["comp-bio", "clinical-pharma"] },
    ],
  },
  {
    code: "04",
    title: "Software Engineering & Data Infrastructure",
    subtitle: "Web APIs, knowledge graphs, containers and version control",
    items: [
      { name: "FastAPI", kind: "Framework", proficiency: "Project Experience", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "React", kind: "Framework", proficiency: "Project Experience", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "Next.js", kind: "Framework", proficiency: "Project Experience", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "REST APIs", kind: "Technique", proficiency: "Project Experience", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "PostgreSQL", kind: "Tool", proficiency: "Project Experience", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Neo4j", kind: "Tool", proficiency: "Project Experience", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio"] },
      { name: "FAISS", kind: "Library", proficiency: "Project Experience", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "ai-eval"] },
      { name: "DuckDB", kind: "Tool", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Scikit-learn", kind: "Library", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Git", kind: "Tool", proficiency: "Practical Experience", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro", "bioforge"], lenses: ["comp-bio", "ai-eval"] },
      { name: "GitHub Actions", kind: "Tool", proficiency: "Project Experience", projectSlugs: ["sutrix"], lenses: ["comp-bio", "ai-eval"] },
      { name: "Docker", kind: "Tool", proficiency: "Familiarity / Currently Learning", projectSlugs: ["sutrix", "synteny"], lenses: ["comp-bio"] },
    ],
  },
];

export const CAREER_INTERESTS: CareerInterestArea[] = [
  {
    code: "TRACK 01",
    title: "Bioinformatics & Computational Biology",
    summary: "Applying sequence processing, structural workflows, and biological data pipelines to research questions.",
    targetRoles: [
      "Junior Bioinformatics Analyst",
      "Research Assistant",
      "Computational Biology Intern",
    ],
  },
  {
    code: "TRACK 02",
    title: "Pharmaceutical R&D & Cheminformatics",
    summary: "Bridging B.Pharm medicinal chemistry & QA rigor with descriptor curation, QSAR readiness, and docking tools.",
    targetRoles: [
      "Junior Cheminformatics Analyst",
      "Pharmaceutical Data Analyst",
      "Computational Drug Discovery Assistant",
    ],
  },
  {
    code: "TRACK 03",
    title: "Scientific Software Development",
    summary: "Building reproducible Python/TypeScript/Rust interfaces, data pipelines, and biomedical evaluation tools.",
    targetRoles: [
      "Scientific Software Developer",
      "Python Developer",
      "Biomedical Data Tools Developer",
    ],
  },
];

export const CURRENTLY_EXPLORING = [
  {
    code: "01",
    title: "AI-Assisted Drug Discovery",
    note: "Exploring generative & predictive ligand evaluation anchored in medicinal chemistry constraints.",
  },
  {
    code: "02",
    title: "Protein Structure & Molecular Interaction Analysis",
    note: "Inspecting pLDDT confidence bounds, binding-pocket estimation, and receptor–ligand poses.",
  },
  {
    code: "03",
    title: "Biomedical AI & Knowledge Graphs",
    note: "Connecting literature retrieval, entity extraction, and graph traversal for hypothesis building.",
  },
  {
    code: "04",
    title: "QSAR & Computational Toxicology",
    note: "Studying dataset harmonization, descriptor selection, and domain-of-applicability checks.",
  },
  {
    code: "05",
    title: "RNA-seq & Transcriptomic Analysis",
    note: "Learning differential gene-expression signature matching and perturbation reversal concepts.",
  },
];

export const PODCAST_NOTES = {
  moduleCode: "MOD-04",
  title: "Field Notes — Spoken Scientific Communication",
  showName: "BioBits & Bytes — Independent Science & Tech Podcast",
  featuredEpisodeTitle: "Synthetic and Systems Biology: Circuits, Computation, and Control",
  statusLabel: "Archive • Temporarily Paused — Returning Soon",
  summary:
    "Archived episodes exploring synthetic biology, molecular & cellular biology, biotechnology, and AI-driven computational drug discovery in natural spoken English.",
  spotifyUrl: "https://open.spotify.com/show/2Q4W0bwWtDC7F7mcLt6W2S",
  spotifyEmbedUrl: "https://open.spotify.com/embed/show/2Q4W0bwWtDC7F7mcLt6W2S?utm_source=oembed",
  appleUrl: null as string | null,
  audioClipUrl: null as string | null,
};
