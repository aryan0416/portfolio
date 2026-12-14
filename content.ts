/**
 * Site content: the single source of truth.
 * Edit this file to update the site; components only read from it.
 *
 * Any value that starts with "TODO:" is a placeholder to fill before launch.
 * Components hide TODO links and show TODO text in a muted style.
 */

export type Link = {
  label: string;
  href: string;
};

export type FeaturedProject = {
  slug: string;
  title: string;
  context?: string;
  status?: "Work in progress";
  problem: string;
  built: string;
  decision: string;
  outcome: string;
  stack: string[];
  links: Link[];
  /** Pipeline diagram: ordered boxes, drawn left-to-right. Empty = no figure yet. */
  diagram: { caption: string; steps: string[] };
};

export type MoreWorkItem = {
  title: string;
  summary: string;
  stack: string[];
  links: Link[];
  note?: string;
};

export type Publication = {
  title: string;
  venue: string;
  status: string;
  contribution: string;
  link: string;
};

export type TimelineEntry = {
  date: string;
  event: string;
};

export const isTodo = (value: string) => value.trim().startsWith("TODO");

/* ------------------------------------------------------------------ */
/* Basics                                                              */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Aryan Dahiya",
  role: "CS (AI/ML) undergrad who builds ML systems and ships products",
  location: "Sonipat, Haryana, India",
  university: "Chandigarh University",
  degree: "B.E. Computer Science & Engineering (AI & ML)",
  year: "3rd year",
  cgpa: "9.13",
  graduation: "TODO: expected graduation",
  tagline:
    "I build ML systems that are honest about what they don't know, and products people actually use.",
  email: "aryandahiya0416@gmail.com",
  resume: "TODO: resume PDF (put it in /public and use the path, e.g. /resume.pdf)",
  photo: "TODO: photo (optional)",
  url: "https://aryan-dahiya.netlify.app",
  builtYear: "2026",
} as const;

export const socials: Link[] = [
  { label: "GitHub", href: "https://github.com/aryan0416" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aryan-dahiya/" },
  { label: "LeetCode", href: "https://leetcode.com/u/aryan_dahiya_0416" },
  { label: "Codeforces", href: "https://codeforces.com/profile/Aryan_Dahiya_04" },
  { label: "CodeChef", href: "https://www.codechef.com/users/dcpd_cc_260" },
];

/* ------------------------------------------------------------------ */
/* Selected projects (full case studies)                               */
/* ------------------------------------------------------------------ */

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "roadsafe-ai",
    title: "RoadSafe AI",
    context: "Winner, IBM National Hackathon",
    problem: "TODO: problem",
    built: "TODO: what I built",
    decision: "TODO: key technical decision",
    outcome: "Won the IBM National Hackathon. TODO: other metrics",
    stack: ["TODO: stack"],
    links: [{ label: "GitHub", href: "TODO: link" }],
    diagram: { caption: "TODO: system diagram", steps: [] },
  },
  {
    slug: "reefcatch-cp",
    title: "ReefCatch-CP",
    context: "Fish species classification with conformal prediction",
    status: "Work in progress",
    problem:
      "Fisheries electronic-monitoring cameras produce huge volumes of on-deck images; a classifier that gives one confident label can be wrong in ways reviewers can't see.",
    built:
      "A fish species classifier that outputs conformal prediction sets (a set of species with a guaranteed coverage level) instead of a single guess, on TNC Fishnet Open Images, plus a robustness study under image-setting shifts.",
    decision:
      "Conformal prediction for distribution-free, statistically guaranteed uncertainty; testing whether the guarantee holds when the camera setting shifts.",
    outcome: "TODO: coverage %, average set size, accuracy",
    stack: ["Python", "PyTorch (TODO: confirm)", "Conformal prediction"],
    links: [{ label: "GitHub", href: "https://github.com/aryan0416/reefcatch-cp_project" }],
    diagram: {
      caption: "From a single label to a calibrated prediction set",
      steps: [
        "On-deck image",
        "Species classifier",
        "Calibration set",
        "Conformal threshold",
        "Prediction set",
      ],
    },
  },
  {
    slug: "olist-pyspark",
    title: "Olist E-Commerce Analytics with PySpark",
    context: "~100k orders of Brazilian e-commerce data (Olist, Kaggle)",
    problem:
      "Understand customer retention, customer value and delivery performance across ~100k orders of Brazilian e-commerce data.",
    built:
      "An end-to-end PySpark pipeline: explicit-schema ingestion to Parquet, cleaning, an order-grain fact table with a row-count integrity check, monthly cohort retention, RFM customer segmentation, delivery lateness and review-impact analysis, and time-split Spark MLlib models (logistic regression, random forest) for late-delivery prediction. Runs locally or on Databricks; has tests.",
    decision:
      "Spark for all heavy work, pandas only for small aggregate tables; a time-based train/test split to avoid leakage.",
    outcome:
      "TODO: repeat-purchase rate, late-delivery %, model AUC (from `python run_pipeline.py`)",
    stack: ["PySpark", "Spark MLlib", "Parquet", "pandas", "matplotlib", "Databricks"],
    links: [{ label: "GitHub", href: "https://github.com/aryan0416/ecommerce-spark-insights" }],
    diagram: {
      caption: "PySpark pipeline, raw CSVs to reports",
      steps: [
        "CSV",
        "Ingestion (Parquet)",
        "Cleaning",
        "Fact table",
        "Cohort, RFM, delivery",
        "MLlib",
        "Reports",
      ],
    },
  },
  {
    slug: "doculinguaai",
    title: "DocuLinguaAI",
    context: "Multilingual document intelligence platform",
    problem:
      "Insights are trapped in multilingual PDFs, Word files and scans, and sending confidential documents to public cloud translators is a privacy risk.",
    built:
      "A FastAPI platform with OCR (Tesseract), PII detection and redaction (Microsoft Presidio + spaCy), offline neural machine translation (ArgosTranslate, 11+ languages), LLM summaries, context-grounded Q&A and auto-generated quizzes (Groq LLaMA-3 70B), streaming text-to-speech, and per-user document history.",
    decision:
      "Local-first: translation and PII redaction run offline, so raw sensitive text never leaves the server.",
    outcome: "TODO: outcome",
    stack: [
      "Python",
      "FastAPI",
      "Tesseract OCR",
      "Presidio",
      "spaCy",
      "ArgosTranslate",
      "Groq LLaMA-3",
      "Tailwind",
    ],
    links: [{ label: "GitHub", href: "https://github.com/aryan0416/doculinguaai" }],
    diagram: {
      caption: "Local-first flow: OCR, PII redaction and translation run on the server",
      steps: [
        "Upload",
        "OCR",
        "PII redaction",
        "Offline translation",
        "Summary, Q&A, quiz",
        "Text-to-speech",
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* More work (compact list)                                            */
/* ------------------------------------------------------------------ */

export const moreWork: MoreWorkItem[] = [
  {
    title: "Burnout & Stress Prediction from HRV",
    summary:
      "Full-stack app built on my IEEE IC2E3-2026 paper: an XGBoost model on heart-rate-variability features (WESAD) served via a FastAPI /predict endpoint, a React + Tailwind dashboard, and LLM-generated coaching.",
    stack: ["Python", "XGBoost", "scikit-learn", "FastAPI", "React (Vite)", "Tailwind"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/aryan0416/Predictive-Burnout-Detection-Using-Heart-Rate-Variability-and-Machine-Learning-Models-app",
      },
    ],
    note: "TODO: accuracy / F1 from the paper",
  },
  {
    title: "UPI Transaction Anomaly Detection",
    summary:
      "Unsupervised Isolation Forest on 250,000 UPI transactions with time-based features and one-hot merchant categories; flagged ~12.5k anomalies (5% contamination) and evaluated against true fraud labels.",
    stack: ["Python", "pandas", "scikit-learn"],
    links: [{ label: "GitHub", href: "https://github.com/aryan0416/UPI-Anomaly-Detection" }],
    note: "TODO: precision / recall on the fraud class (not overall accuracy)",
  },
  {
    title: "EduDigest AI",
    summary:
      "Turns a YouTube lecture into a study guide: a core-concept summary, key terms and a 3-question quiz built from the transcript. Chunks transcripts longer than an hour to fit LLM context limits; strict output format via prompt design.",
    stack: ["Python", "Streamlit", "youtube-transcript-api", "Groq (Llama 3)"],
    links: [
      { label: "GitHub", href: "https://github.com/aryan0416/edu-digest-ai" },
      { label: "Live demo", href: "TODO: live demo link" },
    ],
  },
  {
    title: "Vessel Performance Analytics",
    summary:
      "Streamlit dashboard that parses messy ship noon-report Excel files, classifies daily operation state (steaming / maneuvering / idle), compares speed and fuel use against Charter Party warranties, recomputes fuel remaining on board, simulates weather-optimised routes, and exports PDF reports.",
    stack: ["Python", "pandas", "Streamlit", "Plotly (TODO: confirm)"],
    links: [{ label: "GitHub", href: "https://github.com/aryan0416/vessel_performance" }],
  },
  {
    title: "Accessibility Compliance Index (ACI)",
    summary:
      "A weighted score of how accessible Indian university websites are, built on WCAG 2.1 (POUR principles). Scanned ~17 university homepages with axe DevTools; pilot on 4 to 5 sites, then ~20 universities. Won the Aspire Institute Seed Fund (Round 2, 2026), a $500 research grant. Mentor: Dr. Ranjan Walia (AIT-CSE, Chandigarh University).",
    stack: ["WCAG 2.1", "axe DevTools"],
    links: [],
    note: "TODO: results / findings",
  },
  {
    title: "Cloud Storage & Backup Management Simulator",
    summary: "Built for the university Industrial Internship (AZ-900 track).",
    stack: ["Python", "Streamlit", "SQLite"],
    links: [{ label: "GitHub", href: "https://github.com/aryan0416/cloud-storage-simulator" }],
  },
];

/* ------------------------------------------------------------------ */
/* Research & publications                                             */
/* ------------------------------------------------------------------ */

export const publications: Publication[] = [
  {
    title: "Predictive Burnout Detection Using Heart Rate Variability and Machine Learning Models",
    venue: "IEEE IC2E3-2026, NIT Uttarakhand",
    status: "Published, oral presentation",
    contribution: "TODO: one-line contribution",
    link: "TODO: paper link",
  },
  {
    title: "Black-Box Hallucination Detection in LLMs via Ensemble Uncertainty Estimation",
    venue: "First author (TBI GEU)",
    status: "TODO: status",
    contribution:
      "A training-free, black-box score combining self-consistency, semantic entropy and ROUGE-L variance; evaluated on TruthfulQA, HaluEval and FaithDial against SelfCheckGPT and entropy baselines across three open-weight models.",
    link: "TODO: link",
  },
  {
    title: "Quantum Computing and XAI: Accelerating Interpretable AI Systems",
    venue: "Book chapter (Ch. 09, EXAI edited book), with Dr. Raghav Mehra",
    status: "Revision submitted, Dec 2026",
    contribution: "TODO: one-line contribution",
    link: "TODO: link",
  },
  {
    title: "Conformal prediction for tabular classifiers",
    venue: "IEEE conference (target)",
    status: "In progress",
    contribution: "TODO: one-line contribution",
    link: "TODO: link",
  },
];

/* ------------------------------------------------------------------ */
/* Competitive programming                                             */
/* ------------------------------------------------------------------ */

export const competitiveProgramming = {
  language: "C++",
  profiles: [
    {
      platform: "LeetCode",
      detail: "Knight, rating 1865, 500+ problems solved",
      href: "https://leetcode.com/u/aryan_dahiya_0416",
    },
    {
      platform: "Codeforces",
      detail: "Pupil",
      href: "https://codeforces.com/profile/Aryan_Dahiya_04",
    },
    {
      platform: "CodeChef",
      detail: "TODO: rating",
      href: "https://www.codechef.com/users/dcpd_cc_260",
    },
  ],
  sideProject: {
    label: "Codeforces contest tracker",
    href: "https://codeforces-contest-tracker.netlify.app/",
  },
  note: "TODO: short note on how I use C++",
};

/* ------------------------------------------------------------------ */
/* Leadership & community                                              */
/* ------------------------------------------------------------------ */

export const leadership: { role: string; detail: string; note?: string }[] = [
  {
    role: "IBM SkillsBuild Student Ambassador",
    detail: "5+ workshops, 250+ students onboarded; Community Leader of the Month (Oct 2026).",
  },
  {
    role: "Vice President, CodeChef CU",
    detail: "Chandigarh University.",
    note: "TODO: one line on what you run or organise",
  },
];

export const certifications = [
  "Microsoft AZ-900 (Azure Fundamentals)",
  "Winner, IBM National Hackathon",
  "Aspire Institute Seed Fund, Round 2 grantee",
];

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

export const timeline: TimelineEntry[] = [
  { date: "TODO: date", event: "Joined Chandigarh University (B.E. CSE AI/ML)" },
  { date: "TODO: date", event: "IBM National Hackathon winner (RoadSafe AI)" },
  { date: "Jul 2026", event: "Microsoft AZ-900" },
  { date: "2026", event: "IEEE IC2E3 paper (oral presentation)" },
  {
    date: "Oct 2026",
    event: "Aspire Seed Fund; IBM SkillsBuild Community Leader of the Month",
  },
  { date: "Nov 2026", event: "LeetCode Knight" },
  { date: "Dec 2026", event: "Book chapter revision submitted; ReefCatch-CP started" },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skills = {
  languages: ["C++", "Python", "Java", "JavaScript/TypeScript", "SQL"],
  mlData: [
    "scikit-learn",
    "XGBoost",
    "PySpark + Spark MLlib",
    "pandas",
    "Conformal prediction",
    "Uncertainty estimation",
    "LLM apps (Groq / Llama 3)",
    "spaCy",
    "Presidio",
    "OCR (Tesseract)",
  ],
  webBackend: ["FastAPI", "React", "Streamlit", "Tailwind"],
  cloudTools: ["Azure (AZ-900)", "Databricks", "Git"],
};

/* ------------------------------------------------------------------ */
/* Notes (optional)                                                    */
/* ------------------------------------------------------------------ */

export const notes: { title: string; date: string; href: string }[] = [
  { title: "TODO: note title", date: "TODO: date", href: "TODO: link" },
];

/* ------------------------------------------------------------------ */
/* Navigation & section order                                          */
/* ------------------------------------------------------------------ */

export const nav: Link[] = [
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/**
 * Colour tone per section. As a section reaches the middle of the screen,
 * the page background and accent ease to its tone (defined in app/globals.css).
 */
export type Tone = "paper" | "clay" | "sage" | "plum" | "mist" | "ink";

/** Numbered sections, in page order. The hero (#about) sits above these. */
export const sections = [
  { id: "projects", title: "Selected Projects", tone: "paper" },
  { id: "research", title: "Research & Publications", tone: "clay" },
  { id: "competitive-programming", title: "Competitive Programming", tone: "sage" },
  { id: "leadership", title: "Leadership & Community", tone: "plum" },
  { id: "timeline", title: "Timeline", tone: "mist" },
  { id: "notes", title: "Notes", tone: "paper" },
  { id: "contact", title: "Contact", tone: "ink" },
] as const satisfies readonly { id: string; title: string; tone: Tone }[];
