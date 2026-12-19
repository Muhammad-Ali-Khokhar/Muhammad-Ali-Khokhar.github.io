/** All site copy lives here. */

export type Contact = {
  email: string;
  /** International format without "+" or spaces, as wa.me links need it. */
  whatsapp: string;
  phoneDisplay: string;
  linkedin: string;
  github: string;
  /** Path of the CV PDF in public/, or null until the owner adds one (the buttons then hide). */
  cv: string | null;
};

export const PROFILE = {
  name: "Muhammad Ali Khokhar",
  shortName: "Ali",
  initials: "MA",
  role: "AI/ML Engineer",
  location: "Lahore, working remotely",
  headline: "I build AI systems that work in production, not only in demos.",
  intro:
    "AI/ML engineer shipping document AI, RAG assistants and AI agents with human approval for clients in Canada, Saudi Arabia and the US, backed by deep learning and computer vision work.",
  rolling: ["document AI", "RAG assistants", "approval-based agents", "computer vision models"],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhammad-ali-khokhar.github.io",
} as const;

/** Link-preview image (src/app/og.png/route.tsx). */
export const OG_IMAGE = {
  url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/og.png`,
  width: 1200,
  height: 630,
  alt: `${PROFILE.name} · ${PROFILE.role}`,
};

export const CONTACT: Contact = {
  email: "mali.sm.khokhar@gmail.com",
  whatsapp: "923217989537",
  phoneDisplay: "+92 321 7989537",
  linkedin: "https://www.linkedin.com/in/m-ali-khokhar",
  github: "https://github.com/Muhammad-Ali-Khokhar",
  cv: "/Muhammad-Ali-Khokhar-CV.pdf",
};

export type Stat =
  | { value: number; decimals?: number; suffix: string; label: string }
  | { text: string; label: string; live?: boolean };

export const STATS: Stat[] = [
  { value: 2.5, decimals: 1, suffix: "+ yrs", label: "hands-on AI/ML engineering" },
  { value: 3, suffix: " markets", label: "clients in Canada, Saudi Arabia and the US" },
  { text: "Live", live: true, label: "self-hosted LLMs on GPU servers" },
  { text: "IEEE", label: "published research (ICIC 2024)" },
];

export type CaseStudy = {
  slug: string;
  icon: "document" | "chat" | "agents" | "sourcely" | "vision" | "medical" | "sign";
  /** genai: LLM systems in production; ml: deep learning and computer vision. */
  group: "genai" | "ml";
  status: string;
  title: string;
  /** One line for the card. */
  summary: string;
  /** The page's headline: what changed, in plain words. */
  outcome: string;
  lead: string;
  facts: { label: string; value: string }[];
  problem: string;
  flow: string[];
  /** Index in `flow` of the step that is the result. */
  flowResult: number;
  built: string[];
  results: { value: string; label: string }[];
  stack: string[];
  /** Links shown at the end, for open projects. */
  links?: { label: string; href: string }[];
  /** A short captioned screen recording, shown under the header (files in `public/videos/`). */
  video?: { src: string; poster: string; caption: string };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "document-ai-law-firm",
    icon: "document",
    group: "genai",
    status: "Live in production",
    title: "Document AI for a Canadian real-estate law firm",
    summary:
      "Extracts 100+ fields from mortgage and ID files on self-hosted LLMs. Clerks moved from data entry to higher-value work.",
    outcome: "Clerks stopped retyping mortgage files",
    lead: "An AI platform for a Canadian real-estate law firm: document extraction with a source-linked review screen, private assistants and AI email help, all on the firm's own servers.",
    facts: [
      { label: "Client", value: "Real-estate law firm, Canada" },
      { label: "My role", value: "AI architect and engineer" },
      { label: "Status", value: "Live in production" },
      { label: "Hosting", value: "Self-hosted, 2 GPUs" },
    ],
    problem:
      "Each deal comes with 50 to 70 pages of mortgage and identity documents. Clerks typed the same details into the firm's systems by hand: slow, error-prone and a poor use of trained staff. The documents are sensitive, so sending them to a public AI service was not an option.",
    flow: [
      "Scanned files",
      "OCR + LLM reading",
      "100+ fields, each with its source",
      "Clerk reviews and approves",
    ],
    flowResult: 2,
    built: [
      "Self-hosted LLM infrastructure for strict data privacy: moved the stack from Ollama to vLLM for concurrent use, serving Qwen3.5-35B and Qwen3.5-9B on two RTX 5090 GPUs.",
      "Document processing with Tesseract and LLM-based OCR, and a review screen that links every value to its place in the file.",
      "Permission-aware assistants for the user manual (with screenshots) and for questions about each file, plus AI email replies and summaries under rules the admin can edit.",
      "Now: an approval-based agent that audits deal files (LangGraph, FastMCP, Langfuse).",
    ],
    results: [
      { value: "100+", label: "fields extracted from each 50–70-page file set" },
      { value: "Private", label: "models run on the firm's own GPU servers" },
      { value: "Clerks", label: "moved from data entry to higher-value work" },
    ],
    stack: ["vLLM", "Qwen", "Ollama", "Tesseract", "LLM OCR", "RAG", "LangGraph", "FastMCP", "Langfuse"],
  },
  {
    slug: "bilingual-knowledge-platform",
    icon: "chat",
    group: "genai",
    status: "Delivered",
    title: "Bilingual knowledge platform for the Saudi market",
    summary:
      "Arabic and English documents, hybrid search with reranking, cited answers and access by classification, inside Saudi data residency.",
    outcome: "Cited answers from Arabic and English documents, inside Saudi Arabia",
    lead: "The AI layer of an enterprise knowledge platform that must keep data in the country: reading Arabic and English documents, finding the right passages and answering with citations, only from what each person may see.",
    facts: [
      { label: "Client", value: "Enterprise platform, Saudi market" },
      { label: "My role", value: "AI engineer (the AI layer)" },
      { label: "Status", value: "Delivered" },
      { label: "Hosting", value: "OCI, in Saudi Arabia" },
    ],
    problem:
      "Company knowledge lived in Arabic and English documents, many of them scanned. People needed answers they could trust and check, and the platform had to respect data residency and each document's classification.",
    flow: [
      "Arabic / English files",
      "OCR, classification, chunking",
      "Hybrid search + reranking",
      "Cited answer, by access level",
    ],
    flowResult: 3,
    built: [
      "Arabic/English OCR, document classification (LLM plus rules) and structure-aware chunking.",
      "Hybrid retrieval: BM25 and dense vectors in Qdrant, with Cohere reranking and cited answers.",
      "Access control by document classification, so answers only use what the person may see.",
      "Benchmarked self-hosted Qwen, Gemini and Cohere on long bilingual context; chose Cohere Command A on OCI in Saudi Arabia for quality and residency.",
    ],
    results: [
      { value: "2", label: "languages, Arabic and English, in one search" },
      { value: "In-country", label: "models and data stay in Saudi Arabia" },
      { value: "Reused", label: "now the base layer for further client projects" },
    ],
    stack: ["Qdrant", "BM25", "Cohere rerank", "Command A", "OCI", "OCR", "Python"],
  },
  {
    slug: "ai-health-coach",
    icon: "agents",
    group: "genai",
    status: "Delivered",
    title: "Multi-agent AI health coach for a US/Canada brand",
    summary:
      "Personal plans across six wellness pillars, actions only with user approval, layered safety checks and model tiers by plan.",
    outcome: "A coach that plans, checks safety and asks before it acts",
    lead: "A multi-agent AI coach for a supplement company in the US and Canada, from conversational onboarding to personal plans and a chat agent that takes actions only after the user approves.",
    facts: [
      { label: "Client", value: "Supplement company, US/Canada" },
      { label: "My role", value: "Sole architect" },
      { label: "Status", value: "Delivered" },
      { label: "Cloud", value: "AWS Bedrock" },
    ],
    problem:
      "Generic wellness advice ignores what matters most: a person's medical history, medications and what they already take. The brand needed personal guidance that stays safe, recommends only its own catalogue and never acts without consent.",
    flow: [
      "Onboarding chat",
      "Profile + safety checks",
      "Plan across 6 pillars",
      "Actions with user approval",
    ],
    flowResult: 2,
    built: [
      "A multi-agent coach (LangGraph, FastMCP, AWS Bedrock): conversational onboarding, personal plans across six wellness pillars with PDF reports, and a chat agent that acts only with approval.",
      "Long-term personalisation: daily check-ins suggest profile updates that users approve or reject, with Redis memory and Postgres checkpointing.",
      "Layered safety: checks on medical history, medications, injuries and current supplements; food-first logic; recommendations limited to the admin-managed catalogue through MCP tools.",
      "Fast, standard and reasoning model tiers by subscription level, traced and debugged with Langfuse alongside a QA team.",
    ],
    results: [
      { value: "6", label: "wellness pillars in every personal plan" },
      { value: "Approval", label: "required before the agent changes anything" },
      { value: "3 tiers", label: "of models, matched to the subscription" },
    ],
    stack: ["LangGraph", "FastMCP", "AWS Bedrock", "Redis", "PostgreSQL", "Langfuse"],
  },
  {
    slug: "aerial-object-detection",
    icon: "vision",
    group: "ml",
    status: "Delivered",
    title: "Small-object detection on aerial drone imagery",
    summary:
      "YOLOv11 and RetinaNet models that find small objects in drone footage, optimised for real-time inference.",
    outcome: "Small objects found in drone footage, in real time",
    lead: "Client computer vision work delivered at the National Centre of AI (UET Lahore): detecting small objects in aerial drone images, where targets are only a few pixels wide and the model has to keep up with live video.",
    facts: [
      { label: "Client", value: "Client project via NCAI" },
      { label: "My role", value: "ML engineer (CV models)" },
      { label: "Status", value: "Delivered" },
      { label: "Focus", value: "Real-time inference" },
    ],
    problem:
      "From a drone's height the objects that matter are tiny, often partly hidden and easy to confuse with the background. Detectors trained on everyday photos miss most of them, and the result is needed while the drone is still flying.",
    flow: ["Drone frames", "Pre-processing", "YOLOv11 / RetinaNet", "Boxes on live video"],
    flowResult: 3,
    built: [
      "Prepared aerial imagery for small-object detection, where targets are only a few pixels wide.",
      "Trained and compared YOLOv11 and RetinaNet, two detector families with different speed and accuracy trade-offs.",
      "Optimised the models for real-time inference so detections keep pace with the video.",
    ],
    results: [
      { value: "2", label: "detector families compared: YOLOv11 and RetinaNet" },
      { value: "Small", label: "objects only a few pixels wide, from altitude" },
      { value: "Real-time", label: "inference, optimised for live video" },
    ],
    stack: ["YOLOv11", "RetinaNet", "PyTorch", "OpenCV", "Python"],
  },
  {
    slug: "medical-and-crop-imaging",
    icon: "medical",
    group: "ml",
    status: "Delivered",
    title: "Deep learning for medical and crop images",
    summary:
      "Transfer-learning classifiers for Alzheimer's MRI, breast-cancer histopathology and crop leaf disease, five architectures compared.",
    outcome: "One method, three kinds of images: brain scans, tissue slides and leaves",
    lead: "Healthcare and agriculture client projects at the National Centre of AI (UET Lahore): image classifiers built with transfer learning, so strong models could be trained from limited, specialist data.",
    facts: [
      { label: "Client", value: "Healthcare and agriculture, via NCAI" },
      { label: "My role", value: "ML engineer (deep learning)" },
      { label: "Status", value: "Delivered" },
      { label: "Method", value: "Transfer learning" },
    ],
    problem:
      "Medical and agricultural images are expensive to label, so there is never as much data as deep learning would like. Training from scratch overfits; the work is choosing and adapting the right pre-trained network for each kind of image.",
    flow: [
      "MRI / slides / leaves",
      "Pre-processing",
      "Pre-trained CNNs, fine-tuned",
      "Class with confidence",
    ],
    flowResult: 3,
    built: [
      "Classifiers for Alzheimer's disease from brain MRI, breast cancer from histopathology slides, and crop leaf diseases.",
      "Fine-tuned and compared InceptionV3, ResNet, DenseNet, VGG16 and MobileNet for each task.",
      "Pre-processing matched to each kind of image (brain scans, stained tissue slides, leaf photos) before fine-tuning.",
    ],
    results: [
      { value: "3", label: "image domains: brain MRI, tissue slides, crop leaves" },
      { value: "5", label: "pre-trained architectures compared" },
      { value: "2", label: "sectors served: healthcare and agriculture" },
    ],
    stack: ["TensorFlow", "PyTorch", "InceptionV3", "ResNet", "DenseNet", "MobileNet"],
  },
  {
    slug: "echosign-sign-language",
    icon: "sign",
    group: "ml",
    status: "IEEE published",
    title: "EchoSign: sign language to text and speech",
    summary:
      "A mobile app that translates sign language in real time. 99% accuracy on a custom video dataset; published at IEEE ICIC 2024.",
    outcome: "Signs turned into words and speech, on a phone",
    lead: "A research project turned into a working app: the camera watches a person signing and the phone shows and speaks the words. Published at the IEEE 5th International Conference on Innovative Computing (ICIC 2024).",
    facts: [
      { label: "Type", value: "Research and mobile app" },
      { label: "My role", value: "First author, ML engineer" },
      { label: "Status", value: "Published, IEEE ICIC 2024" },
      { label: "App", value: "Flutter" },
    ],
    problem:
      "Most people don't know sign language, so deaf and hard-of-hearing people often need an interpreter for everyday conversations. Signs are movements, not still poses, so a single-frame image classifier is not enough.",
    flow: ["Camera video", "InceptionV3 per frame", "LSTM over the sequence", "Text and speech"],
    flowResult: 3,
    built: [
      "A custom video dataset of signs, built for the project.",
      "A two-stage model: InceptionV3 reads each frame, an LSTM reads the movement across frames.",
      "A Flutter app that turns signs into text and speech in real time.",
    ],
    results: [
      { value: "99%", label: "accuracy on the custom video dataset" },
      { value: "IEEE", label: "published at ICIC 2024" },
      { value: "Real-time", label: "text and speech on a phone" },
    ],
    stack: ["TensorFlow", "InceptionV3", "LSTM", "Flutter"],
  },
  {
    slug: "sourcely",
    icon: "sourcely",
    group: "genai",
    status: "Demo video",
    title: "Sourcely: every extracted value, traced to its source",
    summary:
      "Invoices, receipts and contracts into verified data, every value linked to where it is on the page. 99.5% field accuracy on its test set.",
    outcome: "Extracted data you can check in one click",
    video: {
      src: "/videos/sourcely-demo.webm",
      poster: "/videos/sourcely-demo.webp",
      caption: "A one-minute walk through Sourcely with a built-in sample (recorded from the app).",
    },
    lead: "A demo of the approach I use with clients: upload an invoice, receipt or contract and get structured data where every value is linked to the exact place on the page it came from, ready to review, correct and approve.",
    facts: [
      { label: "Type", value: "Demo app and REST API" },
      { label: "My role", value: "Built it end to end" },
      { label: "Code", value: "Private, shown on request" },
      { label: "Stack", value: "FastAPI + Next.js" },
    ],
    problem:
      "Most document AI demos show values with no way to check them. Reviewers then re-read the whole document anyway. Sourcely shows where each value came from, how sure it is and why, so a person checks only what needs a look.",
    flow: [
      "PDF or scan",
      "Text layer or OCR",
      "LLM cites the lines it read",
      "Checked values with boxes on the page",
    ],
    flowResult: 3,
    built: [
      "The model cites line ids instead of copying text; code then checks each value is really there and draws its box on the page.",
      "Confidence per value with plain reasons, rules and cross-checks (totals, line items, dates), and a vision check that re-reads faded scans.",
      "Automatic document type, custom types, batch upload, a JSON view and signed webhooks.",
      "Typed, tested and measured: unit, API and browser tests, an evaluation set, Docker, free to run with provider fallback.",
    ],
    results: [
      { value: "99.5%", label: "field accuracy on its 15-document test set" },
      { value: "0%", label: "made-up values in the same evaluation" },
      { value: "15 / 15", label: "document types detected automatically" },
    ],
    stack: ["FastAPI", "Pydantic", "LiteLLM", "Tesseract", "Vision LLM", "Next.js", "Playwright"],
  },
];

export type Demo = {
  name: string;
  status: "live" | "soon";
  pitch: string;
  tags: string[];
  caseStudy?: string;
  /** Filled in once deployed; the buttons appear only when set. */
  demoUrl?: string;
  codeUrl?: string;
};

export const DEMOS: Demo[] = [
  {
    name: "Sourcely",
    status: "live",
    pitch:
      "Invoices, receipts and contracts into verified data, every value linked to where it is on the page. 99.5% field accuracy on its test set.",
    tags: ["FastAPI", "Next.js", "OCR", "Vision LLM"],
    caseStudy: "sourcely",
    demoUrl: process.env.NEXT_PUBLIC_SOURCELY_URL || undefined,
    codeUrl: process.env.NEXT_PUBLIC_SOURCELY_CODE_URL || undefined,
  },
  {
    name: "Corpus AI",
    status: "soon",
    pitch:
      "Ask your company's documents in English or Urdu and get cited answers, filtered by each person's role.",
    tags: ["RAG", "Hybrid search", "Citations"],
  },
  {
    name: "Agens AI",
    status: "soon",
    pitch: "An AI agent that works in your CRM and always asks before it changes anything.",
    tags: ["Agents", "MCP", "Approvals"],
  },
];

export const SERVICES = [
  {
    icon: "extract",
    title: "Document AI and data extraction",
    text: "Invoices, contracts, forms and scans into clean data, with a review screen your team trusts. OCR, LLM extraction, source links, export to your systems.",
  },
  {
    icon: "search",
    title: "RAG knowledge assistants",
    text: "Chat with manuals, policies and files, with citations and permissions per user. Hybrid search, reranking, Arabic and English.",
  },
  {
    icon: "bot",
    title: "AI agents with human approval",
    text: "Agents that draft, check and act in your tools, and ask before anything important. LangGraph, MCP, full tracing.",
  },
  {
    icon: "eye",
    title: "Custom ML and computer vision",
    text: "Prediction, classification and detection models, from data to deployment. YOLO, transfer learning, scikit-learn, PyTorch.",
  },
] as const;

export const PROCESS = [
  {
    title: "Discovery call",
    text: "We look at your documents, data and goal. You get an honest view of what AI can and can't do here.",
  },
  {
    title: "Prototype on your data",
    text: "A working version on real examples, measured, so decisions rest on numbers, not demos.",
  },
  {
    title: "Production build",
    text: "Tests, monitoring, cost control and privacy, self-hosted or in your cloud.",
  },
  {
    title: "Handover and support",
    text: "Documentation, training for your team, and improvements as you use it.",
  },
];

export const TOOLS: [string[], string[]] = [
  [
    "Python",
    "FastAPI",
    "LangGraph",
    "LangChain",
    "MCP",
    "vLLM",
    "Ollama",
    "AWS Bedrock",
    "OCI",
    "Gemini",
    "OpenAI",
    "Qdrant",
  ],
  [
    "OpenSearch",
    "pgvector",
    "PostgreSQL",
    "Redis",
    "Tesseract",
    "PaddleOCR",
    "PyTorch",
    "TensorFlow",
    "YOLOv11",
    "OpenCV",
    "Docker",
    "Langfuse",
  ],
];

export const ABOUT = {
  title: "I build AI that people can check, trust and use every day.",
  paragraphs: [
    "I'm the only dedicated AI/ML engineer at a Canada-registered software company. I take AI systems from architecture to deployment, lead the AI work across the engineering team and represent it in client meetings.",
    "I started with deep learning and computer vision, so I care about data, measurement and what a model gets wrong. Today that shows in LLM systems that cite their sources, ask before they act and run on the client's own servers when privacy demands it.",
  ],
  /** Short facts pinned to the photo. */
  pins: [
    { text: "Live in production", live: true },
    { text: "IEEE published", live: false },
  ],
  timeline: [
    {
      when: "May 2025 – now",
      title: "AI/ML Engineer, Canada-registered software company",
      text: "Document AI, RAG and agents for clients in Canada, Saudi Arabia and the US, from architecture to deployment.",
    },
    {
      when: "Aug 2024 – now",
      title: "Freelance ML engineer",
      text: "Classification, prediction and detection models for international clients, with repeat engagements.",
    },
    {
      when: "Jan – Mar 2025",
      title: "AI Engineer Intern, The Hexaa",
      text: "A lead-generation system that verifies businesses with AI voice calls and ranks them with ML, and a heart-risk prediction pipeline on 70K+ patient records, deployed with Docker.",
    },
    {
      when: "Aug – Dec 2024",
      title: "AI/ML Engineer Intern, National Centre of AI (UET Lahore)",
      text: "Client computer vision projects: real-time small-object detection on drone imagery (YOLOv11, RetinaNet) and medical and crop image classifiers.",
    },
    {
      when: "2020 – 2024",
      title: "BS Computer Science, UMT Lahore",
      text: "EchoSign, my sign-language translation app, was published at IEEE ICIC 2024.",
    },
  ],
  badges: [
    "Anthropic: Claude Code, Claude API, MCP, Agent Skills",
    "Dataiku: ML, NLP, MLOps",
    "IEEE ICIC 2024",
  ],
};

export const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];
