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
  location: "Mohali, Punjab",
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

/** Headline achievement shown at the top of the hero. */
export const headline = {
  label: "Winner, IBM National Hackathon",
  project: "RoadSafe AI",
  href: "#roadsafe-ai",
};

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
/* Experience (internships, newest first)                              */
/* ------------------------------------------------------------------ */

export type Internship = {
  role: string;
  org: string;
  dates: string;
  location: string;
  points: string[];
};

export const experience: Internship[] = [
  {
    role: "Intern",
    org: "Infosys Springboard",
    dates: "Aug 2026 to present",
    location: "Remote",
    points: ["Internship in IT infrastructure and IT management."],
  },
  {
    role: "Machine Learning Intern",
    org: "Yuva Intern",
    dates: "Jul 2026 to Sep 2026",
    location: "Remote",
    points: [
      "Built an agribusiness dataset of 15,000+ data points and improved its data quality by 18%.",
      "Used exploratory analysis in Python to link weather anomalies to crop productivity.",
      "Built and tuned an ML pipeline that forecasts crop yields with 92.4% accuracy.",
    ],
  },
  {
    role: "Research Intern",
    org: "TBI GEU",
    dates: "Jun 2026 to Aug 2026",
    location: "Dehradun, remote",
    points: [
      "Led a 10-week capstone research project on practical applications of generative AI.",
      "Designed the end-to-end methodology for a publishable research question.",
      "Drafted and revised academic manuscripts through structured mentor feedback.",
    ],
  },
  {
    role: "Virtual Intern, Artificial Intelligence",
    org: "Cisco Networking Academy",
    dates: "Jun 2026 to Aug 2026",
    location: "Remote",
    points: [
      "Completed the Cisco AICTE Virtual Internship Program 2026 in artificial intelligence.",
    ],
  },
  {
    role: "Intern",
    org: "IEEE Robotics and Automation Society",
    dates: "Aug 2025 to Sep 2025",
    location: "Remote",
    points: [
      "Three-week hands-on internship in embedded systems, IoT and PCB design.",
      "Designed and analysed PCB schematics and layouts.",
      "Wrote ESP32 firmware that interfaces sensors and communication modules, with IoT connectivity for real-time monitoring.",
    ],
  },
  {
    role: "AI/ML Intern",
    org: "IBM",
    dates: "Jun 2025 to Aug 2025",
    location: "Remote",
    points: [
      "Built and trained a CNN in TensorFlow/Keras for dog vs cat image classification.",
      "Added preprocessing and augmentation (flips, rotation, normalisation) to make the model more robust.",
      "Tuned hyperparameters and used dropout and batch normalisation to reduce overfitting.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Teachnook",
    dates: "Oct 2024 to Nov 2024",
    location: "Remote",
    points: ["Data analysis in Python."],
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

export type Role = {
  role: string;
  org: string;
  dates: string;
  detail?: string;
  note?: string;
};

export const leadership: Role[] = [
  {
    role: "Vice President",
    org: "CodeChef Student Chapter, Chandigarh University",
    dates: "Oct 2026 to present",
    note: "TODO: one line on what you run or organise",
  },
  {
    role: "IBM SkillsBuild Student Ambassador",
    org: "Student Ambassador Program with IBM SkillsBuild",
    dates: "Sep 2026 to present",
    detail:
      "Selected through a competitive process. Ran 5+ workshops and onboarded 250+ students to free technology and career learning. Community Leader of the Month, Oct 2026.",
  },
  {
    role: "Joint Secretary",
    org: "TechTatva Club, Chandigarh University",
    dates: "Jul 2026 to present",
  },
  {
    role: "Class Representative",
    org: "Chandigarh University",
    dates: "Jan 2026 to May 2026",
  },
  {
    role: "Webmaster",
    org: "IEEE Chandigarh University",
    dates: "Mar 2025 to Jun 2026",
  },
  {
    role: "Member",
    org: "IEEE Chandigarh University",
    dates: "Jan 2025 to present",
  },
];

export const awards = [
  "Winner, IBM National Hackathon",
  "Aspire Institute Seed Fund, Round 2 grantee",
];

/* ------------------------------------------------------------------ */
/* Certifications                                                      */
/* ------------------------------------------------------------------ */

export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  /** Verification link; "TODO:" values are hidden on the page. */
  href: string;
};

const TODO_LINK = "TODO: credential link";

/** Shown as cards, strongest first. */
export const featuredCertifications: Certification[] = [
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    issued: "Sep 2025",
    expires: "Sep 2027",
    credentialId: "FC0F6FA1C1492AB50BC41D2112AD5EAC7C334D6555EE5811CE8793B04FB760DC",
    href: TODO_LINK,
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    issued: "Sep 2025",
    expires: "Sep 2027",
    credentialId: "7CFBCAA067D5CE2C8C25DD83277F53D1C18A3E7ADBA5F5F88D1E0A3B4C70FAA1",
    href: TODO_LINK,
  },
  {
    name: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    issued: "Jul 2025",
    credentialId: "Ay_4bmePSB2d13a1RjNSZg",
    href: TODO_LINK,
  },
  {
    name: "Generative AI for Software Developers Specialization",
    issuer: "IBM",
    issued: "Sep 2026",
    credentialId: "OOFN59S9DVY0",
    href: TODO_LINK,
  },
  {
    name: "Neo4j Certified Professional",
    issuer: "Neo4j",
    issued: "Jun 2025",
    credentialId: "2de7fd3a-a896-4a20-99ce-331d0f80c9df",
    href: TODO_LINK,
  },
  {
    name: "Machine Learning I",
    issuer: "Columbia+",
    issued: "Aug 2025",
    credentialId: "157708146",
    href: TODO_LINK,
  },
  {
    name: "Prompt Engineering Specialization",
    issuer: "Vanderbilt University",
    issued: "Feb 2026",
    credentialId: "WIDYSRBO3UCU",
    href: TODO_LINK,
  },
  {
    name: "Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    issued: "Jul 2026",
    href: TODO_LINK,
  },
];

/** Shown in a collapsible list, newest first. */
export const moreCertifications: Certification[] = [
  {
    name: "Networking Academy Learn-A-Thon 2025",
    issuer: "Cisco",
    issued: "Jul 2026",
    href: TODO_LINK,
  },
  {
    name: "Aspire Leader Program 2025",
    issuer: "Aspire Institute",
    issued: "Dec 2025",
    href: TODO_LINK,
  },
  {
    name: "McKinsey.org Forward Program",
    issuer: "McKinsey & Company",
    issued: "Dec 2025",
    href: TODO_LINK,
  },
  {
    name: "Java Fundamentals",
    issuer: "Chandigarh University",
    issued: "Nov 2025",
    credentialId: "d2168d897294462abb3f9953876e9497",
    href: TODO_LINK,
  },
  {
    name: "PBEL Equivalent to Virtual Internship, AI",
    issuer: "IBMMooc",
    issued: "Jul 2025",
    credentialId: "159cfb9c36494886bec01978a348551b",
    href: TODO_LINK,
  },
  {
    name: "Deloitte Australia Data Analytics Job Simulation",
    issuer: "Forage",
    issued: "Jun 2025",
    credentialId: "tJXLQBnBEjaTDYxPs",
    href: TODO_LINK,
  },
  {
    name: "Exploratory Data Analysis for Machine Learning",
    issuer: "IBM",
    issued: "May 2025",
    credentialId: "EPAMFUBA8JRP",
    href: TODO_LINK,
  },
  {
    name: "Getting Started with Git and GitHub",
    issuer: "IBM",
    issued: "Apr 2025",
    credentialId: "13GOHK7PZR8V",
    href: TODO_LINK,
  },
  {
    name: "Software Foundation Course (C)",
    issuer: "Chandigarh University",
    issued: "Apr 2025",
    credentialId: "b29f67fa445746c18271cd1ccdc4a7f9",
    href: TODO_LINK,
  },
  {
    name: "Neo4j Fundamentals",
    issuer: "Neo4j",
    issued: "Apr 2025",
    credentialId: "20a56200-c9ed-4a6e-8653-33486124ed5b",
    href: TODO_LINK,
  },
  {
    name: "Excel Basics for Data Analysis",
    issuer: "IBM",
    issued: "Mar 2025",
    credentialId: "JIBLLKA6R2NX",
    href: TODO_LINK,
  },
  {
    name: "Simple Linear Regression for the Absolute Beginner",
    issuer: "Coursera",
    issued: "Mar 2025",
    credentialId: "TSQUNF5XLCSC",
    href: TODO_LINK,
  },
  {
    name: "People and Soft Skills for Professional and Personal Success Specialization",
    issuer: "IBM",
    issued: "Mar 2025",
    credentialId: "2L5TSWM7LUQL",
    href: TODO_LINK,
  },
  {
    name: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM",
    issued: "Feb 2025",
    credentialId: "UUW1D84K23YQ",
    href: TODO_LINK,
  },
  {
    name: "Foundations of AI and Machine Learning",
    issuer: "Microsoft",
    issued: "Feb 2025",
    credentialId: "WOGJRL36CL0Q",
    href: TODO_LINK,
  },
  {
    name: "Introduction to Data Analytics",
    issuer: "IBM",
    issued: "Jan 2025",
    credentialId: "QAA5OF0NCNCM",
    href: TODO_LINK,
  },
  {
    name: "Data Analytics",
    issuer: "Teachnook",
    issued: "Dec 2024",
    credentialId: "TNCCDA-241012",
    href: TODO_LINK,
  },
  {
    name: "Introduction to Front-End Development",
    issuer: "Meta",
    issued: "Dec 2024",
    credentialId: "LBM9536WBHYW",
    href: TODO_LINK,
  },
  {
    name: "AWS APAC Solutions Architecture Job Simulation",
    issuer: "Forage",
    issued: "Dec 2024",
    credentialId: "74batTQpjYDHvaTXE",
    href: TODO_LINK,
  },
];

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

export const timeline: TimelineEntry[] = [
  {
    date: "Aug 2024",
    event: "Joined Chandigarh University (B.E. CSE, AI/ML specialisation with IBM)",
  },
  { date: "Oct 2024", event: "First internship: data analyst intern at Teachnook" },
  { date: "Jun 2025", event: "AI/ML intern at IBM" },
  { date: "TODO: date", event: "IBM National Hackathon winner (RoadSafe AI)" },
  { date: "Jun 2026", event: "Research intern at TBI GEU" },
  { date: "Jul 2026", event: "Microsoft AZ-900; machine learning intern at Yuva Intern" },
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
  { label: "Experience", href: "#experience" },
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
  { id: "experience", title: "Experience", tone: "mist" },
  { id: "research", title: "Research & Publications", tone: "clay" },
  { id: "competitive-programming", title: "Competitive Programming", tone: "sage" },
  { id: "leadership", title: "Leadership & Community", tone: "plum" },
  { id: "certifications", title: "Certifications", tone: "mist" },
  { id: "timeline", title: "Timeline", tone: "paper" },
  { id: "notes", title: "Notes", tone: "paper" },
  { id: "contact", title: "Contact", tone: "ink" },
] as const satisfies readonly { id: string; title: string; tone: Tone }[];

/* ------------------------------------------------------------------ */
/* Gallery (floating button, opens a modal)                            */
/* ------------------------------------------------------------------ */

export type GalleryPhoto = {
  /** Path under /public, e.g. "/gallery/ibm-hackathon-1.jpg". "TODO:" shows a placeholder frame. */
  src: string;
  alt: string;
  caption?: string;
};

export type GalleryEvent = {
  event: string;
  date: string;
  photos: GalleryPhoto[];
};

/**
 * Add photos to public/gallery/ and list them here. Placeholders show until
 * every "TODO:" src is replaced.
 */
export const gallery: GalleryEvent[] = [
  {
    event: "IBM National Hackathon",
    date: "TODO: date",
    photos: [
      { src: "TODO: /gallery/ibm-hackathon-1.jpg", alt: "TODO: describe the photo" },
      { src: "TODO: /gallery/ibm-hackathon-2.jpg", alt: "TODO: describe the photo" },
      { src: "TODO: /gallery/ibm-hackathon-3.jpg", alt: "TODO: describe the photo" },
    ],
  },
  {
    event: "IEEE IC2E3-2026, NIT Uttarakhand",
    date: "2026",
    photos: [
      { src: "TODO: /gallery/ic2e3-1.jpg", alt: "TODO: describe the photo" },
      { src: "TODO: /gallery/ic2e3-2.jpg", alt: "TODO: describe the photo" },
    ],
  },
  {
    event: "IBM SkillsBuild workshops",
    date: "TODO: date",
    photos: [
      { src: "TODO: /gallery/skillsbuild-1.jpg", alt: "TODO: describe the photo" },
      { src: "TODO: /gallery/skillsbuild-2.jpg", alt: "TODO: describe the photo" },
    ],
  },
  {
    event: "CodeChef CU events",
    date: "TODO: date",
    photos: [{ src: "TODO: /gallery/codechef-cu-1.jpg", alt: "TODO: describe the photo" }],
  },
];
