export type ProjectStatus = "in-progress" | "research" | "experimental";

export const profile = {
  name: "Kaiser Ahmed",
  email: "kaiserahmed2001@gmail.com",
  location: "Bangladesh · UTC+6",
  availability: "Open to thoughtful collaborations",
  github: "https://github.com/kaiser-ahmed-siyam",
  linkedin: "https://www.linkedin.com/in/kaiser-ahmed-siyam",
};

export interface Project {
  slug: string;
  index: string;
  title: string;
  accentTitle?: string;
  category: string;
  description: string;
  year: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  overview: string;
  problem: string;
  methodology: string;
  learnings: string[];
  architecture: string[];
  metrics?: Array<{ label: string; value: string; note?: string }>;
}

export const projects: Project[] = [
  {
    slug: "trafficvision-ai",
    index: "01",
    title: "TrafficVision",
    accentTitle: "AI",
    category: "Computer vision",
    description: "Vehicle detection, tracking, and traffic analysis for real-world video.",
    year: "In progress",
    technologies: ["Python", "YOLO", "OpenCV", "Streamlit"],
    status: "in-progress",
    featured: true,
    overview: "An intelligent traffic analysis system designed to turn roadside video into useful, interpretable signals.",
    problem: "Manual traffic monitoring is slow and error-prone. The system explores a more consistent workflow for detecting, tracking, and counting vehicles across changing scenes.",
    methodology: "Video frames move through object detection, tracking, counting, and a lightweight analytics layer. The emphasis is on a practical pipeline that can be inspected and improved at each stage.",
    architecture: ["Video input", "Frame processing", "Vehicle detection", "Tracking & counting", "Analytics dashboard"],
    learnings: ["Real-world video introduces noise and occlusions.", "Tracking consistency matters as much as detector accuracy.", "Model optimization is essential for usable near-real-time performance."],
  },
  {
    slug: "research-scientist-copilot",
    index: "02",
    title: "Research Scientist",
    accentTitle: "Copilot",
    category: "NLP · RAG",
    description: "An AI research assistant for navigating papers, questions, and evidence.",
    year: "Exploration",
    technologies: ["Python", "LLMs", "RAG", "Vector search"],
    status: "research",
    featured: true,
    overview: "A research workflow experiment focused on helping people move from a question to grounded, traceable understanding.",
    problem: "Reading across a growing body of literature can make it difficult to preserve context, compare methods, and return to the evidence behind a conclusion.",
    methodology: "The concept combines document ingestion, retrieval, structured prompts, and citation-aware responses. The design prioritizes clarity about what was found, where it came from, and what remains uncertain.",
    architecture: ["Paper ingestion", "Chunking & indexing", "Semantic retrieval", "Prompted synthesis", "Evidence review"],
    learnings: ["Good retrieval is a prerequisite for useful synthesis.", "Research tools should expose uncertainty instead of hiding it.", "A clear review loop is more valuable than a one-shot answer."],
  },
  {
    slug: "lstm-vs-arima",
    index: "03",
    title: "LSTM vs ARIMA",
    category: "Time series",
    description: "An empirical comparison of forecasting approaches across time-series data.",
    year: "Academic research",
    technologies: ["Python", "R", "LSTM", "ARIMA"],
    status: "research",
    featured: true,
    overview: "A thesis-driven comparison of statistical and deep learning approaches to time-series forecasting.",
    problem: "Model comparisons can become misleading when evaluation choices, baselines, and data preparation are not made explicit.",
    methodology: "The study frames forecasting as an empirical question: prepare comparable inputs, establish statistical baselines, train neural models, and evaluate them with consistent error measures.",
    architecture: ["Data preparation", "Stationarity analysis", "ARIMA baseline", "LSTM model", "Comparative evaluation"],
    learnings: ["A stronger model is not automatically a better decision.", "Transparent baselines make results easier to trust.", "Forecasting performance depends on the structure of the series and the evaluation design."],
  },
];

export const skills = [
  "Machine learning",
  "Deep learning",
  "Computer vision",
  "Natural language processing",
  "Time-series analysis",
  "Statistics",
  "Generative AI",
  "Research engineering",
];

export const education = {
  period: "2020 — 2024",
  degree: "B.Sc. in Statistics",
  institution: "Noakhali Science and Technology University",
  details: [
    "Statistical modeling and machine learning",
    "Thesis on time-series forecasting with LSTM and ARIMA",
    "Research-led academic projects",
  ],
};

export const research = {
  title: "Beyond Accuracy: An Empirical Comparison of LSTM and ARIMA for Time Series Forecasting",
  year: "2024",
  type: "Undergraduate thesis",
  description: "A research project investigating how model choice, data structure, and evaluation design shape forecasting conclusions.",
};

export interface ResearchEntry {
  slug: string;
  title: string;
  year: string;
  type: string;
  description: string;
  abstract: string;
  themes: string[];
}

export const researchEntries: ResearchEntry[] = [
  {
    slug: "beyond-accuracy",
    title: research.title,
    year: research.year,
    type: research.type,
    description: research.description,
    abstract: "This study examines how statistical and deep learning approaches behave under a shared forecasting workflow. It treats model comparison as a question of evidence: what was measured, how the data was prepared, and which conclusions remain defensible.",
    themes: ["Forecasting", "Model evaluation", "Statistical learning"],
  },
];

export interface WritingEntry {
  slug: string;
  title: string;
  type: string;
  description: string;
  readTime: string;
}

export const writingEntries: WritingEntry[] = [
  {
    slug: "making-model-comparisons-useful",
    title: "Making model comparisons useful",
    type: "Notes on research practice",
    description: "A practical framework for comparing models without hiding the assumptions that shape the result.",
    readTime: "5 min read",
  },
  {
    slug: "from-video-to-traffic-signal",
    title: "From video frames to traffic signals",
    type: "Engineering notes",
    description: "What a computer vision pipeline needs to become an interpretable system instead of a demo.",
    readTime: "7 min read",
  },
];
