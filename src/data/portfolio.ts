export type RecruiterLens = "all" | "comp-bio" | "clinical-pharma" | "ai-eval";

export type ProjectFilterCategory =
  | "All Projects"
  | "Bioinformatics"
  | "Computational Biology"
  | "Drug Discovery"
  | "Cheminformatics"
  | "Biomedical AI"
  | "Scientific Computing";

export type ReproStatus = "CI/CD VERIFIED" | "IN DEVELOPMENT" | "ACTIVE R&D" | "DEPLOYED";

export interface ArchitectureNode {
  label: string;
  sublabel: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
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
  skillTags: string[]; // Canonical skill labels matching SKILL_GROUPS items for live hover highlight
  statusAndLimitations: string;
  screenshots: ProjectScreenshot[]; // Real screenshots from repo/local workspace when available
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
}

export interface CredentialCard {
  index: string;
  category: string;
  title: string;
  institution: string;
  detail: string;
  statusPill: string;
  lenses: Exclude<RecruiterLens, "all">[];
}

export interface SkillItem {
  name: string;
  kind: "Language" | "Technique" | "Framework" | "Library" | "Tool" | "Domain";
  projectSlugs: string[];
  lenses: Exclude<RecruiterLens, "all">[];
}

export interface SkillGroup {
  code: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface LensConfig {
  id: RecruiterLens;
  label: string;
  shortLabel: string;
  description: string;
  resumeTitle: string;
  resumeSubtitle: string;
  resumePdfPath: string | null; // Set to "/resume/filename.pdf" once static PDF is added in public/resume/
  resumeHighlights: string[];
}

export const SITE_URL = "https://arghya-portfolio-phi.vercel.app";

export const PROFILE = {
  name: "Arghya Ghosh",
  monographName: "ARGHYA GHOSH",
  handle: "arghyalabs",
  roleTitle: "Bioinformatics & Computational Biology Enthusiast",
  tagline: "Bridging Pharmaceutical Sciences and Computational Biology Through Code.",
  altTagline: "Pharmaceutical Sciences | Bioinformatics | Computational Biology | Drug Discovery",
  heroSummary:
    "Exploring the intersection of biology, pharmaceuticals and computational science through the development of scientific software and bioinformatics tools.",
  location: "Howrah, West Bengal, India (Global – Remote Ready)",
  languages: "English (Fluent Written & Verbal) • Bengali (Native) • Hindi (Proficient)",
  status: "Entry-level Professional / Fresher • B.Pharm (2022–2026)",
  githubUrl: "https://github.com/arghyalabs",
  linkedinUrl: "https://www.linkedin.com/in/arghya007/",
  email: "arghyag545@gmail.com" as string | null, // Replace null with your professional email string when ready (e.g. "you@domain.com")
  aboutParagraphs: [
    "My academic foundation is in Pharmaceutical Sciences, complemented by a strong interest in Bioinformatics, Computational Biology and scientific programming.",
    "I enjoy exploring how computational techniques can solve biological and pharmaceutical problems, from DNA sequence analysis and molecular characterization to protein structure analysis, molecular docking and biomedical data interpretation.",
    "I develop independent scientific software projects to explore these concepts practically, combining biological knowledge with programming, analytical thinking and computational tools.",
    "My long-term objective is to contribute to research and innovation in biotechnology, pharmaceutical R&D, computational drug discovery and biomedical informatics.",
  ],
  aboutHighlights: [
    {
      code: "01",
      title: "Pharmaceutical Foundation",
      detail: "B.Pharm academic foundation in pharmacology, medicinal chemistry, biochemistry and GMP quality systems.",
    },
    {
      code: "02",
      title: "Computational Biology",
      detail: "Independent projects involving DNA sequence analysis, protein structure prediction, docking and biological modelling.",
    },
    {
      code: "03",
      title: "Scientific Software Development",
      detail: "Building practical, reproducible research workflows across Python, Rust, FastAPI, RDKit and TypeScript.",
    },
  ],
};

export const LENS_CONFIGS: Record<RecruiterLens, LensConfig> = {
  all: {
    id: "all",
    label: "ALL",
    shortLabel: "All",
    description: "Full Computational Monograph — Pharmaceutical foundation, 6 open-source repositories, QA & AI evaluation ledger.",
    resumeTitle: "Computational Biology & Pharmaceutical Sciences CV",
    resumeSubtitle: "Comprehensive overview across scientific software, B.Pharm coursework, QA training, and AI evaluation.",
    resumePdfPath: "/resume/arghya-ghosh-cv.pdf",
    resumeHighlights: [
      "Bachelor of Pharmacy (B.Pharm), Bharat Technology (MAKAUT), 2022–2026 — 8.19 CGPA (Provisional)",
      "6 public scientific software repositories on GitHub (arghyalabs) spanning Python, Rust, RDKit, FastAPI & Next.js",
      "Quality Assurance Trainee at Gluconate Healthcare Limited (150 Hrs, 40+ BMR & IPQC audits)",
      "Qualified Search Quality Evaluator — RWS TrainAI / Project Callisto (3/3 exams passed)",
    ],
  },
  "comp-bio": {
    id: "comp-bio",
    label: "PYTHON & COMP-BIO",
    shortLabel: "Comp-Bio",
    description: "Highlights all 6 arghyalabs repositories, Python/Rust computational stack, and bioinformatics workflows.",
    resumeTitle: "Life Sciences Research Expert Resume",
    resumeSubtitle: "Focused on Bioinformatics, Cheminformatics, Scientific Data Engineering & Computational Modelling.",
    resumePdfPath: "/resume/arghya-ghosh-cv.pdf",
    resumeHighlights: [
      "SUTRIX: Automated chemical/toxicological dataset curation, RDKit/Mordred enrichment, RFE feature selection & CI/CD",
      "Synteny & BindLab: ESMFold structure prediction, AutoDock Vina docking, Meeko/Open Babel ligand prep & DAG orchestration",
      "Pharmix.Analyzer: Biomedical NLP, Neo4j knowledge graphs, FAISS semantic search & transcriptomic reversal",
      "BioTool Pro & BioForge: DNA/primer toolkit (Biopython) and Rust DSL with RK4 ODE & Verlet kinetics simulation",
    ],
  },
  "clinical-pharma": {
    id: "clinical-pharma",
    label: "CLINICAL & PHARMA",
    shortLabel: "Clinical",
    description: "Elevates B.Pharm (8.19 CGPA), WBPC pharmacist registration status, Gluconate Healthcare QA traineeship, and book chapter.",
    resumeTitle: "Clinical / Health Domain Expert Resume",
    resumeSubtitle: "Focused on Pharmaceutical Sciences, GMP Quality Assurance, Regulatory Documentation & Biomedical Writing.",
    resumePdfPath: "/resume/arghya-ghosh-clinical-pharma.pdf",
    resumeHighlights: [
      "B.Pharm (2022–2026), Bharat Technology (MAKAUT) — 8.19 CGPA; WBPC Pharmacist Registration submitted (expected Feb–Mar 2027)",
      "Quality Assurance Trainee, Gluconate Healthcare Limited (Jan–Feb 2026, 150 Hrs) — 40+ BMR & IPQC audits, 100% SOP adherence, 25 flags closed",
      "Co-Author, Biomedical Book Chapter (Apr 2026) — Sections 5 & 6 synthesized from 30+ primary sources (19 defects resolved)",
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
      "Co-Author, Biomedical Book Chapter (Apr 2026) — rigorous citation verification across 30+ primary sources, 19 peer-review defects resolved",
      "QA Audit Rigor — 40+ Batch Manufacturing Records & IPQC inspections with 25 compliance flags systematically closed",
      "Built Pharmix.Analyzer & SUTRIX with explicit provenance tracking, QSAR readiness diagnostics, and transparent fallback labeling",
    ],
  },
};

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All Projects",
  "Bioinformatics",
  "Computational Biology",
  "Drug Discovery",
  "Cheminformatics",
  "Biomedical AI",
  "Scientific Computing",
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
    filterCategories: ["Bioinformatics", "Computational Biology"],
    reproStatus: "IN DEVELOPMENT",
    featured: false,
    lenses: ["comp-bio"],
    shortDescription:
      "Web-based bioinformatics toolkit for DNA sequence analysis, GC/Tm calculation, ORF detection, protein translation, primer design and restriction mapping.",
    overview:
      "Developed a full-stack web bioinformatics toolkit enabling molecular biologists and students to inspect nucleotide sequences, compute physicochemical parameters, design PCR primers, identify ORFs, and export structured reports.",
    motivation:
      "Routine sequence checks—GC%, melting temperature, reverse complements, restriction sites, and batch FASTA summaries—often require switching across fragmented legacy web utilities. BioTool Pro consolidates these utilities behind a unified FastAPI + Next.js interface.",
    objectives: [
      "Provide deterministic sequence validation and core nucleotide metrics (GC%, Tm, reverse complement, motif search).",
      "Automate six-frame / reading-frame ORF identification and DNA-to-protein translation via Biopython.",
      "Support PCR primer evaluation, restriction enzyme site mapping, and structured Excel/PDF reporting.",
    ],
    features: [
      "DNA sequence input validation, length, GC-content, and melting-temperature calculation",
      "Reverse complement generation and exact motif position detection",
      "Open Reading Frame (ORF) identification and DNA-to-protein translation",
      "PCR primer design utilities and restriction enzyme site detection",
      "Batch FASTA sequence processing with Excel (SheetJS) and PDF (jsPDF) export",
    ],
    engineeringDecisions: [
      "Separated compute-heavy sequence routines in Python/FastAPI with Biopython from the responsive Next.js/TypeScript client.",
      "Added client-side SheetJS and jsPDF generators so researchers can archive tabular and report outputs directly.",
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
      "DNA Sequence Analysis",
      "FASTA Processing",
      "Next.js",
      "React",
      "FastAPI",
      "Tailwind CSS",
      "REST APIs",
    ],
    statusAndLimitations:
      "Implemented as an independent local/self-hosted full-stack toolkit. Intended for exploratory sequence analysis and educational/research workflows rather than clinical diagnostics.",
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
    primaryCategory: "Biomedical AI",
    filterCategories: ["Biomedical AI", "Drug Discovery", "Bioinformatics"],
    reproStatus: "IN DEVELOPMENT",
    featured: true,
    lenses: ["comp-bio", "ai-eval", "clinical-pharma"],
    shortDescription:
      "Biomedical discovery platform integrating literature mining, biomedical NLP, Neo4j knowledge graphs, FAISS semantic search and transcriptomic signature reversal.",
    overview:
      "Developed an exploratory biomedical research workspace uniting literature ingestion (PubMed, bioRxiv, ClinicalTrials.gov), entity/relation extraction, Neo4j graph exploration, vector similarity search, and transcriptomic signature reversal.",
    motivation:
      "Drug repurposing hypotheses span disconnected modalities—unstructured biomedical abstracts, structured trial registries, pathway graphs, and differential gene-expression signatures. Pharmix.Analyzer models how those signals can be queried together.",
    objectives: [
      "Index scientific literature and clinical trial metadata for semantic retrieval with FAISS.",
      "Represent drug–protein–pathway–disease relationships inside a queryable Neo4j knowledge graph.",
      "Prototype transcriptomic signature reversal workflows comparing disease and compound perturbation profiles.",
    ],
    features: [
      "Biomedical literature metadata extraction across PubMed, bioRxiv, and ClinicalTrials.gov adapters",
      "Named-entity recognition and drug–protein–disease relationship extraction",
      "Neo4j knowledge graph construction with shortest-path and neighborhood exploration",
      "FAISS vector-based semantic search and transcriptomic signature reversal workspace",
    ],
    engineeringDecisions: [
      "Paired Neo4j graph traversal with FAISS vector search so relational pathway queries and semantic text retrieval complement one another.",
      "Explicitly surfaced sandbox/cached indicators in the UI to distinguish pre-seeded demonstration datasets from live API fetches.",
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
      "Biomedical NLP",
      "Literature Mining",
      "Named-Entity Recognition",
      "Knowledge Graphs",
      "Semantic Search",
      "Vector Search",
      "FAISS",
      "Neo4j",
      "Transcriptomics",
      "Gene Expression Analysis",
      "Transcriptomic Signature Analysis",
      "Drug Repurposing",
      "React",
      "FastAPI",
      "NumPy",
      "REST APIs",
    ],
    statusAndLimitations:
      "Prototype research platform: certain transcriptomic signatures and drug-repurposing evaluations use pre-seeded demonstration records for reproducible exploration. Not a clinically validated decision-support system.",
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
    filterCategories: ["Cheminformatics", "Scientific Computing", "Drug Discovery"],
    reproStatus: "CI/CD VERIFIED",
    featured: true,
    lenses: ["comp-bio", "ai-eval"],
    shortDescription:
      "Scientific data-engineering platform for chemical and toxicological datasets featuring SMILES normalization, RDKit/Mordred enrichment, feature selection and QSAR readiness.",
    overview:
      "Developed a scientific data-processing platform tailored for chemical and toxicological datasets—automating schema mapping, SMILES parsing, molecular descriptor calculation, statistical quality checks, feature selection, and QSAR-readiness reporting.",
    motivation:
      "Toxicology and QSAR datasets frequently suffer from inconsistent column schemas, duplicate structures, missing measurements, and uncurated descriptors. SUTRIX standardizes pre-modelling data curation before any ML pipeline runs.",
    objectives: [
      "Ingest heterogeneous CSV/Excel chemical datasets and harmonize columns deterministically.",
      "Enrich molecular entries with RDKit and Mordred physicochemical descriptors.",
      "Apply transparent statistical filtering and report dataset QSAR readiness.",
    ],
    features: [
      "CSV/Excel ingestion, scientific column mapping, and dataset harmonization",
      "SMILES structure validation and RDKit + Mordred molecular descriptor enrichment",
      "Hierarchical dataset segregation and missing-data quality diagnostics",
      "Feature selection via Variance filtering, Pearson correlation, Mutual Information, and RFE",
      "Rule-based QSAR-readiness assessment and real-time WebSocket progress streaming",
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
      "SQLAlchemy",
      "WebSockets",
      "Docker",
      "GitHub Actions",
    ],
    skillTags: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "Pandas",
      "NumPy",
      "RDKit",
      "Mordred",
      "SMILES",
      "Molecular Descriptors",
      "QSAR Data Preparation",
      "Scikit-learn",
      "DuckDB",
      "Parquet",
      "SQLAlchemy",
      "Feature Engineering",
      "Feature Selection",
      "Statistical Analysis",
      "Data Cleaning",
      "Data Normalization",
      "Dataset Harmonization",
      "WebSockets",
      "Docker",
      "GitHub Actions",
      "SciPy",
    ],
    statusAndLimitations:
      "Includes GitHub Actions CI/CD pipelines for backend tests and frontend builds. Note: the model recommendation layer is strictly rule-based for QSAR readiness—it does not claim to train or validate production predictive toxicology models.",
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
    filterCategories: ["Computational Biology", "Bioinformatics", "Drug Discovery"],
    reproStatus: "IN DEVELOPMENT",
    featured: true,
    lenses: ["comp-bio"],
    shortDescription:
      "Visual DAG bioinformatics workflow platform integrating ESMFold protein structure prediction, AutoDock Vina docking, BLAST, MSA and provenance tracking.",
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
      "Multiple Sequence Alignment",
      "ESMFold",
      "Protein Structure Analysis",
      "PDB Processing",
      "RDKit",
      "Molecular Docking",
      "AutoDock Vina",
      "Meeko",
      "Ligand Preparation",
      "Protein-Ligand Docking",
      "React",
      "Vite",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Docker",
    ],
    statusAndLimitations:
      "The ESMFold connector executes live API calls. Actual AutoDock Vina docking requires the Vina binary to be installed in the host environment; otherwise, a deterministic simulation fallback runs and is clearly distinguished from real physical docking.",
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
    primaryCategory: "Drug Discovery",
    filterCategories: ["Drug Discovery", "Cheminformatics", "Computational Biology"],
    reproStatus: "IN DEVELOPMENT",
    featured: false,
    lenses: ["comp-bio", "clinical-pharma"],
    shortDescription:
      "Interactive molecular design and docking studio combining RDKit WASM descriptor evaluation, Lipinski Rule of Five checks, Mol* 3D visualization and Vina docking.",
    overview:
      "Developed an interactive molecular design and receptor–ligand workspace featuring client-side SMILES editing, RDKit molecular descriptor computation, Lipinski drug-likeness checks, 3D pose visualization, and AutoDock Vina docking workflows.",
    motivation:
      "Medicinal chemistry exploration benefits from rapid iteration: modifying a ligand functional group, immediately recalculating Lipinski properties, and inspecting docked poses inside a unified browser studio.",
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
      "Molecular Property Analysis",
      "Molecular Docking",
      "AutoDock Vina",
      "Meeko",
      "Open Babel",
      "Protein-Ligand Docking",
      "Ligand Preparation",
      "PDB Processing",
      "React",
      "FastAPI",
      "Scientific Data Visualization",
    ],
    statusAndLimitations:
      "RDKit descriptor computation and AutoDock Vina integration are implemented. Several interaction-analysis and molecular simulation panels currently rely on mock modules—no validated molecular dynamics or automated non-covalent interaction detection is claimed.",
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
    primaryCategory: "Scientific Computing",
    filterCategories: ["Scientific Computing", "Computational Biology"],
    reproStatus: "ACTIVE R&D",
    featured: false,
    lenses: ["comp-bio"],
    shortDescription:
      "Actively developing Rust-based biology-specific programming language and simulation engine with custom AST/HIR compiler, unit validation, RK4 ODEs and Velocity Verlet.",
    overview:
      "Developing a domain-specific programming language and numerical simulation runtime in Rust for modeling gene expression kinetics, biochemical reaction networks, and foundational molecular mechanics.",
    motivation:
      "General-purpose scripts often lack compile-time dimensional/unit safety for biological concentrations and rate constants. BioForge explores how a dedicated biological DSL and typed compiler pipeline can make mechanistic simulations safer and faster.",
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
      "CLI compiler interface outputting CSV/JSON trajectories and XYZ/OBJ geometry",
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
      "Biological Modelling",
      "Numerical Simulation",
      "Gene Expression Analysis",
      "Git",
      "GitHub",
    ],
    statusAndLimitations:
      "Active R&D framework under ongoing development. Compiler stages and foundational numerical solvers are implemented iteratively; planned multiscale biological simulation modules are not yet complete or experimentally validated.",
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
  },
  {
    id: "QA-03",
    role: "Quality Assurance Trainee",
    organization: "Gluconate Healthcare Limited, Kolkata",
    period: "Jan – Feb 2026 • 150 Hrs",
    output: "40+ BMR & IPQC Audits",
    metricStamp: "100% SOP • 25 FLAGS CLOSED",
    lenses: ["clinical-pharma", "ai-eval"],
    evidenceNote: "Audited 40+ Batch Manufacturing & IPQC records; closed 25 numerical & documentation discrepancies on time.",
  },
  {
    id: "EVAL-04",
    role: "Search Quality Evaluator (Qualified)",
    organization: "RWS TrainAI Community (Project Callisto), Remote",
    period: "Dec 2026",
    output: "Rubric & Accuracy Evaluation",
    metricStamp: "3/3 EXAMS PASSED",
    lenses: ["ai-eval"],
    evidenceNote: "Passed 3/3 qualification exams + live language test; audited ambiguous AI/search outputs for accuracy & rubric adherence.",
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
  },
  {
    index: "CRED-02",
    category: "Licensure Status",
    title: "WBPC Pharmacist Registration",
    institution: "West Bengal Pharmacy Council",
    detail:
      "Application submitted for Registered Pharmacist licensure following completion of B.Pharm academic requirements and 150-hour GMP QA training.",
    statusPill: "EXPECTED FEB – MAR 2027",
    lenses: ["clinical-pharma"],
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
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: "A",
    title: "Programming Languages",
    subtitle: "Core implementation languages across pipelines & compilers",
    items: [
      {
        name: "Python",
        kind: "Language",
        projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"],
        lenses: ["comp-bio", "ai-eval"],
      },
      {
        name: "Rust",
        kind: "Language",
        projectSlugs: ["bioforge"],
        lenses: ["comp-bio"],
      },
      {
        name: "TypeScript",
        kind: "Language",
        projectSlugs: ["pharmix-analyzer", "synteny", "bindlab", "biotool-pro"],
        lenses: ["comp-bio"],
      },
      {
        name: "JavaScript",
        kind: "Language",
        projectSlugs: ["biotool-pro"],
        lenses: ["comp-bio"],
      },
    ],
  },
  {
    code: "B",
    title: "Bioinformatics & Computational Biology",
    subtitle: "Sequence analysis, structure prediction & simulation",
    items: [
      { name: "DNA Sequence Analysis", kind: "Technique", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "FASTA Processing", kind: "Technique", projectSlugs: ["biotool-pro", "synteny"], lenses: ["comp-bio"] },
      { name: "Sequence Alignment", kind: "Technique", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "BLAST", kind: "Tool", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Multiple Sequence Alignment", kind: "Technique", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Biopython", kind: "Library", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "ESMFold", kind: "Tool", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "AlphaFold Server", kind: "Tool", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Neurosnap", kind: "Tool", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Protein Structure Analysis", kind: "Domain", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "PDB Processing", kind: "Technique", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio"] },
      { name: "Gene Expression Analysis", kind: "Technique", projectSlugs: ["pharmix-analyzer", "bioforge"], lenses: ["comp-bio"] },
      { name: "Transcriptomics", kind: "Domain", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Biological Modelling", kind: "Domain", projectSlugs: ["bioforge"], lenses: ["comp-bio"] },
      { name: "Numerical Simulation", kind: "Technique", projectSlugs: ["bioforge"], lenses: ["comp-bio"] },
    ],
  },
  {
    code: "C",
    title: "Cheminformatics & Drug Discovery",
    subtitle: "Molecular descriptors, docking & QSAR preparation",
    items: [
      { name: "RDKit", kind: "Library", projectSlugs: ["sutrix", "synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Mordred", kind: "Library", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "SMILES", kind: "Technique", projectSlugs: ["sutrix", "bindlab"], lenses: ["comp-bio"] },
      { name: "Molecular Descriptors", kind: "Technique", projectSlugs: ["sutrix", "bindlab"], lenses: ["comp-bio"] },
      { name: "Lipinski's Rule of Five", kind: "Technique", projectSlugs: ["bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Molecular Property Analysis", kind: "Technique", projectSlugs: ["bindlab", "sutrix"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Molecular Docking", kind: "Technique", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "AutoDock Vina", kind: "Tool", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio"] },
      { name: "Meeko", kind: "Tool", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio"] },
      { name: "Open Babel", kind: "Tool", projectSlugs: ["bindlab"], lenses: ["comp-bio"] },
      { name: "Protein-Ligand Docking", kind: "Domain", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "QSAR Data Preparation", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Ligand Preparation", kind: "Technique", projectSlugs: ["synteny", "bindlab"], lenses: ["comp-bio"] },
    ],
  },
  {
    code: "D",
    title: "Biomedical AI & Data Science",
    subtitle: "NLP, knowledge graphs, retrieval & statistical selection",
    items: [
      { name: "Biomedical NLP", kind: "Domain", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "ai-eval"] },
      { name: "Literature Mining", kind: "Technique", projectSlugs: ["pharmix-analyzer"], lenses: ["ai-eval", "clinical-pharma"] },
      { name: "Named-Entity Recognition", kind: "Technique", projectSlugs: ["pharmix-analyzer"], lenses: ["ai-eval", "comp-bio"] },
      { name: "Knowledge Graphs", kind: "Technique", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "ai-eval"] },
      { name: "Semantic Search", kind: "Technique", projectSlugs: ["pharmix-analyzer"], lenses: ["ai-eval", "comp-bio"] },
      { name: "Vector Search", kind: "Technique", projectSlugs: ["pharmix-analyzer"], lenses: ["ai-eval"] },
      { name: "FAISS", kind: "Library", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "ai-eval"] },
      { name: "Neo4j", kind: "Tool", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio"] },
      { name: "Transcriptomic Signature Analysis", kind: "Technique", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio"] },
      { name: "Drug Repurposing", kind: "Domain", projectSlugs: ["pharmix-analyzer"], lenses: ["comp-bio", "clinical-pharma"] },
      { name: "Feature Engineering", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio", "ai-eval"] },
      { name: "Feature Selection", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Statistical Analysis", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio", "ai-eval"] },
    ],
  },
  {
    code: "E",
    title: "Web Development & Frameworks",
    subtitle: "Research interfaces, APIs & real-time telemetry",
    items: [
      { name: "React", kind: "Framework", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "Next.js", kind: "Framework", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "FastAPI", kind: "Framework", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "REST APIs", kind: "Technique", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro"], lenses: ["comp-bio"] },
      { name: "WebSockets", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Tailwind CSS", kind: "Framework", projectSlugs: ["biotool-pro"], lenses: ["comp-bio"] },
      { name: "Vite", kind: "Tool", projectSlugs: ["sutrix", "synteny"], lenses: ["comp-bio"] },
    ],
  },
  {
    code: "F",
    title: "Scientific Data Processing",
    subtitle: "Data curation, columnar analytics & visualization",
    items: [
      { name: "Pandas", kind: "Library", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "NumPy", kind: "Library", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny"], lenses: ["comp-bio"] },
      { name: "SciPy", kind: "Library", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Scikit-learn", kind: "Library", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "DuckDB", kind: "Tool", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Parquet", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "SQLAlchemy", kind: "Library", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Data Cleaning", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio", "ai-eval"] },
      { name: "Data Normalization", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Dataset Harmonization", kind: "Technique", projectSlugs: ["sutrix"], lenses: ["comp-bio"] },
      { name: "Scientific Data Visualization", kind: "Technique", projectSlugs: ["bindlab", "pharmix-analyzer", "biotool-pro"], lenses: ["comp-bio"] },
    ],
  },
  {
    code: "G",
    title: "Databases & Infrastructure",
    subtitle: "Persistence, queues, containers & version control",
    items: [
      { name: "PostgreSQL", kind: "Tool", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Redis", kind: "Tool", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Docker", kind: "Tool", projectSlugs: ["sutrix", "synteny"], lenses: ["comp-bio"] },
      { name: "Celery", kind: "Library", projectSlugs: ["synteny"], lenses: ["comp-bio"] },
      { name: "Git", kind: "Tool", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro", "bioforge"], lenses: ["comp-bio"] },
      { name: "GitHub", kind: "Tool", projectSlugs: ["sutrix", "pharmix-analyzer", "synteny", "bindlab", "biotool-pro", "bioforge"], lenses: ["comp-bio"] },
      { name: "GitHub Actions", kind: "Tool", projectSlugs: ["sutrix"], lenses: ["comp-bio", "ai-eval"] },
    ],
  },
];

export const EXPLORE_DIRECTIONS = [
  { code: "01", title: "AI-Assisted Drug Discovery", note: "Generative & predictive workflows anchored in medicinal chemistry constraints." },
  { code: "02", title: "Protein Structure Prediction", note: "Language-model folding confidence analysis and target pocket validation." },
  { code: "03", title: "Molecular Docking & Binding Analysis", note: "Reproducible receptor–ligand pose evaluation and scoring." },
  { code: "04", title: "Computational Toxicology", note: "Automated ADMET & toxicological dataset harmonization." },
  { code: "05", title: "QSAR Modelling", note: "Transparent descriptor selection and domain-of-applicability pipelines." },
  { code: "06", title: "Biomedical Knowledge Graphs", note: "Multi-hop entity linking across literature, pathways, and clinical trials." },
  { code: "07", title: "Transcriptomic Data Analysis", note: "Differential expression signature matching and perturbation reversal." },
  { code: "08", title: "Biological System Simulation", note: "Unit-safe ODE kinetics and numerical solvers in Rust." },
  { code: "09", title: "Scientific Data Engineering", note: "Columnar storage, provenance tracking, and CI-verified curation." },
  { code: "10", title: "Computational Pharmacology", note: "Connecting pharmacokinetic math with mechanistic simulation." },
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
  appleUrl: null as string | null, // Add verified Apple Podcasts URL only when live (previous directory link returned 404)
  audioClipUrl: null as string | null, // Optional local MP3 clip in public/audio/
};
