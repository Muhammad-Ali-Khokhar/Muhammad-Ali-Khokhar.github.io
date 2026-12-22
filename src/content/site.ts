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

/** Per-case-study share image (src/app/og/[file]/route.tsx). */
export function caseStudyOgImage(slug: string, alt: string) {
  return { ...OG_IMAGE, url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/og/${slug}.png`, alt };
}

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
  /** The same story for a reader with no technical background. */
  plain: string;
  facts: { label: string; value: string }[];
  problem: string;
  /** How it works, one step per stage. */
  flow: { title: string; text: string }[];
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
    plain:
      "When someone buys a house, the law firm receives a thick pack of mortgage and ID papers. Staff used to read every page and type the details into the firm's system by hand. Now the AI reads the pack, fills in the details and shows where each one was found, so staff only check and approve. It all runs on the firm's own computers, so private files never leave the office.",
    facts: [
      { label: "Client", value: "Real-estate law firm, Canada" },
      { label: "My role", value: "AI architect and engineer" },
      { label: "Status", value: "Live in production" },
      { label: "Hosting", value: "Self-hosted, 2 GPUs" },
    ],
    problem:
      "Each deal comes with 50 to 70 pages of mortgage and identity documents. Clerks typed the same details into the firm's systems by hand: slow, error-prone and a poor use of trained staff. The documents are sensitive, so sending them to a public AI service was not an option.",
    flow: [
      {
        title: "Files arrive",
        text: "The mortgage and ID documents for a deal: 50 to 70 pages, often scanned.",
      },
      {
        title: "Pages are read",
        text: "Tesseract and an LLM-based OCR turn every page, scans included, into text.",
      },
      {
        title: "Details are found",
        text: "A self-hosted LLM pulls out more than 100 fields from the pages.",
      },
      {
        title: "Each value gets its source",
        text: "Every value is linked to the place in the file it came from.",
      },
      {
        title: "A clerk checks",
        text: "The review screen shows each value next to its source to confirm or correct.",
      },
      { title: "Ready to use", text: "The approved data is ready for the firm's systems, with no retyping." },
    ],
    flowResult: 5,
    built: [
      "Private AI servers: the models run on the firm's own two RTX 5090 GPUs, so documents never go to an outside AI service. I moved serving from Ollama to vLLM so many people can use it at the same time, with Qwen3.5-35B and Qwen3.5-9B.",
      "Document reading for scans and digital files (Tesseract plus LLM-based OCR) and a review screen where every value links back to its place in the file.",
      "Assistants that answer questions about the user manual (with screenshots) and about each file, only from what that person may see, plus AI email replies and summaries that follow rules the admin can edit.",
      "Now: an agent that audits deal files and asks a person before acting (LangGraph, FastMCP, Langfuse).",
    ],
    results: [
      { value: "100+", label: "fields extracted from each 50–70-page file set" },
      { value: "Private", label: "models run on the firm's own GPU servers" },
      { value: "Clerks", label: "moved from data entry to higher-value work" },
    ],
    stack: [
      "Python",
      "vLLM",
      "Ollama",
      "Qwen3.5-35B",
      "Qwen3.5-9B",
      "2× RTX 5090 GPUs",
      "Tesseract",
      "LLM-based OCR",
      "RAG",
      "Permission-aware search",
      "LangGraph",
      "FastMCP",
      "Langfuse",
    ],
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
    plain:
      "Think of asking a question the way you would ask a colleague, and getting the answer from the company's own documents, with the exact source to check. It works in Arabic and English, reads scanned papers, and only uses documents the person is allowed to see. The data and the AI models stay inside Saudi Arabia, as the rules there require.",
    facts: [
      { label: "Client", value: "Enterprise platform, Saudi market" },
      { label: "My role", value: "AI engineer (the AI layer)" },
      { label: "Status", value: "Delivered" },
      { label: "Hosting", value: "OCI, in Saudi Arabia" },
    ],
    problem:
      "Company knowledge lived in Arabic and English documents, many of them scanned. People needed answers they could trust and check, and the platform had to respect data residency and each document's classification.",
    flow: [
      { title: "Documents come in", text: "Arabic and English files, many of them scanned." },
      { title: "Scans become text", text: "OCR reads both languages, so scanned pages can be searched too." },
      {
        title: "Each file is labelled",
        text: "An LLM plus rules classifies every document, and the label decides who may see it.",
      },
      {
        title: "Split into passages",
        text: "Text is cut along headings and sections, so each passage keeps its context.",
      },
      {
        title: "Search in two ways",
        text: "Keyword search (BM25) and meaning search (vectors in Qdrant), only over allowed documents.",
      },
      { title: "Best passages first", text: "Cohere reranking puts the most relevant passages on top." },
      { title: "Answer with sources", text: "Command A writes the answer and cites the passages it used." },
    ],
    flowResult: 6,
    built: [
      "Reading Arabic and English documents, scans included (OCR), labelling each one with an LLM plus rules, and splitting them along their structure so passages keep their meaning.",
      "Hybrid search: keyword matching (BM25) and meaning-based vectors in Qdrant, then Cohere reranking, so the right passage is found even when the question uses different words.",
      "Access control by document label: an answer only uses what the person asking is allowed to see.",
      "Compared self-hosted Qwen, Gemini and Cohere on long Arabic and English context, and chose Cohere Command A on OCI in Saudi Arabia for answer quality and data residency.",
    ],
    results: [
      { value: "2", label: "languages, Arabic and English, in one search" },
      { value: "In-country", label: "models and data stay in Saudi Arabia" },
      { value: "Reused", label: "now the base layer for further client projects" },
    ],
    stack: [
      "Python",
      "OCR (Arabic + English)",
      "LLM + rule-based classification",
      "Structure-aware chunking",
      "Qdrant",
      "BM25",
      "Dense vectors",
      "Hybrid search",
      "Cohere Rerank",
      "Cohere Command A",
      "OCI Generative AI",
      "Qwen",
      "Gemini",
      "Access control",
    ],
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
    plain:
      "A personal wellness coach inside an app. It first gets to know the person through a friendly chat, checks their health details for anything unsafe, and then builds a personal plan. It can update the plan or take actions for the person, but only after they say yes.",
    facts: [
      { label: "Client", value: "Supplement company, US/Canada" },
      { label: "My role", value: "Sole architect" },
      { label: "Status", value: "Delivered" },
      { label: "Cloud", value: "AWS Bedrock" },
    ],
    problem:
      "Generic wellness advice ignores what matters most: a person's medical history, medications and what they already take. The brand needed personal guidance that stays safe, recommends only its own catalogue and never acts without consent.",
    flow: [
      {
        title: "Getting to know you",
        text: "A conversational onboarding asks about goals, health history, medications and current supplements.",
      },
      { title: "A personal profile", text: "The answers become a profile the coach remembers over time." },
      {
        title: "Safety checks",
        text: "Medical history, medications, injuries and supplements are checked before any advice.",
      },
      { title: "A personal plan", text: "A plan across six wellness pillars, food first, as a PDF report." },
      {
        title: "Only the brand's products",
        text: "Recommendations come only from the admin-managed catalogue, through MCP tools.",
      },
      {
        title: "Daily check-ins",
        text: "Check-ins suggest profile updates, which the user approves or rejects.",
      },
      { title: "Actions with approval", text: "The chat agent acts only after the user agrees." },
    ],
    flowResult: 3,
    built: [
      "A team of AI agents (LangGraph, FastMCP, AWS Bedrock) that onboard the user in a chat, write a personal plan across six wellness pillars with a PDF report, and run a chat agent that acts only with approval.",
      "Memory that improves over time: daily check-ins suggest updates to the user's profile, which they approve or reject, kept in Redis and Postgres.",
      "Safety in several layers: checks on medical history, medications, injuries and current supplements, food-first advice, and product suggestions limited to the brand's own catalogue.",
      "Fast, standard and reasoning AI models matched to each subscription level, with every step traced in Langfuse and tested alongside a QA team.",
    ],
    results: [
      { value: "6", label: "wellness pillars in every personal plan" },
      { value: "Approval", label: "required before the agent changes anything" },
      { value: "3 tiers", label: "of models, matched to the subscription" },
    ],
    stack: [
      "Python",
      "LangGraph",
      "Multi-agent",
      "FastMCP",
      "MCP tools",
      "AWS Bedrock",
      "Model tiers",
      "Redis",
      "PostgreSQL",
      "Checkpointing",
      "PDF reports",
      "Langfuse",
      "Human approval",
    ],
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
    plain:
      "A drone flies high, so people, cars and other objects look like a few dots on the screen. I trained AI models to spot these tiny objects in the video and draw a box around each one, fast enough to keep up while the drone is still in the air.",
    facts: [
      { label: "Client", value: "Client project via NCAI" },
      { label: "My role", value: "ML engineer (CV models)" },
      { label: "Status", value: "Delivered" },
      { label: "Focus", value: "Real-time inference" },
    ],
    problem:
      "From a drone's height the objects that matter are tiny, often partly hidden and easy to confuse with the background. Detectors trained on everyday photos miss most of them, and the result is needed while the drone is still flying.",
    flow: [
      {
        title: "Drone footage",
        text: "Video taken from altitude, where targets are only a few pixels wide.",
      },
      { title: "Images prepared", text: "Frames are prepared for small-object detection." },
      {
        title: "Two models trained",
        text: "YOLOv11 and RetinaNet, two detector families, trained on the aerial images.",
      },
      { title: "Models compared", text: "Speed and accuracy weighed against each other for this task." },
      { title: "Made fast", text: "The models are optimised for real-time inference." },
      { title: "Boxes on live video", text: "Objects are marked while the drone is still flying." },
    ],
    flowResult: 5,
    built: [
      "Prepared aerial images for small-object detection, where a target can be only a few pixels wide.",
      "Trained and compared YOLOv11 and RetinaNet: one is built for speed, the other is strong on small and hard objects.",
      "Optimised the models for real-time inference, so detections keep pace with the live video.",
    ],
    results: [
      { value: "2", label: "detector families compared: YOLOv11 and RetinaNet" },
      { value: "Small", label: "objects only a few pixels wide, from altitude" },
      { value: "Real-time", label: "inference, optimised for live video" },
    ],
    stack: [
      "Python",
      "PyTorch",
      "YOLOv11",
      "RetinaNet",
      "OpenCV",
      "Object detection",
      "Small-object detection",
      "Real-time inference",
    ],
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
    plain:
      "Doctors and farmers need help spotting disease in images: brain scans, tissue samples under a microscope and photos of leaves. Labelled examples are scarce, so instead of starting from zero I took AI models already trained on millions of everyday photos and taught them these specialist images.",
    facts: [
      { label: "Client", value: "Healthcare and agriculture, via NCAI" },
      { label: "My role", value: "ML engineer (deep learning)" },
      { label: "Status", value: "Delivered" },
      { label: "Method", value: "Transfer learning" },
    ],
    problem:
      "Medical and agricultural images are expensive to label, so there is never as much data as deep learning would like. Training from scratch overfits; the work is choosing and adapting the right pre-trained network for each kind of image.",
    flow: [
      { title: "Specialist images", text: "Brain MRI scans, breast tissue slides and crop leaf photos." },
      { title: "Prepared per type", text: "Each kind of image gets its own pre-processing." },
      { title: "A head start", text: "Start from networks already trained on millions of everyday photos." },
      {
        title: "Fine-tuned",
        text: "InceptionV3, ResNet, DenseNet, VGG16 and MobileNet adapted to each task.",
      },
      { title: "Best model chosen", text: "The five architectures are compared for each kind of image." },
      { title: "A diagnosis class", text: "Each image gets a class with a confidence score." },
    ],
    flowResult: 5,
    built: [
      "Classifiers for Alzheimer's disease from brain MRI, breast cancer from tissue slides, and diseases on crop leaves.",
      "Transfer learning: fine-tuned and compared InceptionV3, ResNet, DenseNet, VGG16 and MobileNet for each task, because training from scratch overfits on small medical datasets.",
      "Pre-processing matched to each kind of image (brain scans, stained tissue slides, leaf photos) before fine-tuning.",
    ],
    results: [
      { value: "3", label: "image domains: brain MRI, tissue slides, crop leaves" },
      { value: "5", label: "pre-trained architectures compared" },
      { value: "2", label: "sectors served: healthcare and agriculture" },
    ],
    stack: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Transfer learning",
      "CNNs",
      "InceptionV3",
      "ResNet",
      "DenseNet",
      "VGG16",
      "MobileNet",
      "Image classification",
    ],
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
    plain:
      "Point a phone camera at someone using sign language and the app shows what they are saying as text and reads it out loud. It looks at the whole movement, not just one still picture, because signs are gestures.",
    facts: [
      { label: "Type", value: "Research and mobile app" },
      { label: "My role", value: "First author, ML engineer" },
      { label: "Status", value: "Published, IEEE ICIC 2024" },
      { label: "App", value: "Flutter" },
    ],
    problem:
      "Most people don't know sign language, so deaf and hard-of-hearing people often need an interpreter for everyday conversations. Signs are movements, not still poses, so a single-frame image classifier is not enough.",
    flow: [
      { title: "The camera watches", text: "The phone records the person signing." },
      { title: "Frames", text: "The video is split into a sequence of frames." },
      {
        title: "Each frame is read",
        text: "InceptionV3 picks out the hand shapes and positions in every frame.",
      },
      { title: "The movement is read", text: "An LSTM follows the frames in order to recognise the sign." },
      { title: "Words on screen", text: "The recognised sign is shown as text." },
      { title: "Spoken aloud", text: "The phone says the words." },
    ],
    flowResult: 4,
    built: [
      "A custom video dataset of signs, recorded for the project.",
      "A two-stage model: InceptionV3 reads each frame, and an LSTM reads the movement across frames, because a sign is a gesture, not a pose.",
      "A Flutter mobile app that turns signs into text and speech in real time.",
    ],
    results: [
      { value: "99%", label: "accuracy on the custom video dataset" },
      { value: "IEEE", label: "published at ICIC 2024" },
      { value: "Real-time", label: "text and speech on a phone" },
    ],
    stack: [
      "Python",
      "TensorFlow",
      "InceptionV3",
      "LSTM",
      "Custom video dataset",
      "Flutter",
      "Text-to-speech",
    ],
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
    plain:
      "Upload a bill, receipt or contract and Sourcely fills in a form with its details: who, what, how much and when. Every detail comes with a highlight on the page where it was found, so a person can check it in one click instead of reading the whole document.",
    facts: [
      { label: "Type", value: "Demo app and REST API" },
      { label: "My role", value: "Built it end to end" },
      { label: "Code", value: "Private, shown on request" },
      { label: "Stack", value: "FastAPI + Next.js" },
    ],
    problem:
      "Most document AI demos show values with no way to check them. Reviewers then re-read the whole document anyway. Sourcely shows where each value came from, how sure it is and why, so a person checks only what needs a look.",
    flow: [
      { title: "Upload", text: "An invoice, receipt or contract, as a PDF or a photo." },
      { title: "Read the page", text: "The PDF's own text, or OCR (Tesseract) for scans and photos." },
      { title: "Know the type", text: "Invoice, receipt or contract is detected automatically." },
      { title: "Extract", text: "An LLM fills a typed form and cites the lines it read." },
      {
        title: "Check",
        text: "Code confirms each value is in the cited line, draws its box and scores confidence.",
      },
      { title: "Review", text: "A person sees every value highlighted on the page, corrects and approves." },
      { title: "Export", text: "JSON or CSV, or sent to another system by webhook." },
    ],
    flowResult: 5,
    built: [
      "The model points to the lines it read instead of copying text; code then checks each value is really there and draws its box on the page.",
      "A confidence score per value with plain reasons, plus cross-checks (totals, line items, dates) and a vision model that re-reads faded scans.",
      "Automatic document type, custom document types, batch upload, a JSON view and signed webhooks.",
      "Typed, tested and measured: unit, API and browser tests, an evaluation set, Docker, and free to run with fallback across AI providers.",
    ],
    results: [
      { value: "99.5%", label: "field accuracy on its 15-document test set" },
      { value: "0%", label: "made-up values in the same evaluation" },
      { value: "15 / 15", label: "document types detected automatically" },
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "SQLModel",
      "Alembic",
      "LiteLLM",
      "Groq",
      "Gemini",
      "OpenRouter",
      "Vision LLM",
      "PyMuPDF",
      "Tesseract",
      "Langfuse",
      "Next.js 16",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "pytest",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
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
      "Ask your company's documents and spreadsheets in English, Urdu or Arabic and get cited answers, filtered by each person's role.",
    tags: ["RAG", "Hybrid search", "Citations", "English · Urdu · Arabic"],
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
    text: "Chat with manuals, policies and files, with citations and permissions per user. Hybrid search, reranking, English, Arabic and Urdu.",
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
    "I'm the only dedicated AI/ML engineer at a Canada-registered software company. I work directly with clients to understand the problem, then design, build and deploy the AI system that solves it, and I lead the AI work across our engineering team.",
    "I started with deep learning and computer vision, so I care about data, measurement and what a model gets wrong. Today that shows in LLM systems that cite their sources, ask before they act and run on the client's own servers when privacy demands it.",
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
  certifications: [
    "Anthropic: Claude Code in Action",
    "Anthropic: Building with the Claude API",
    "Anthropic: Introduction to Model Context Protocol",
    "Anthropic: Introduction to Agent Skills",
    "Dataiku: Core, ML, Advanced, NLP and MLOps",
    "Coursera: Supervised Machine Learning: Regression and Classification",
  ],
  publication:
    'Khokhar, M. A., et al. "EchoSign: A Mobile Application for Sign Language Recognition and Translation." IEEE 5th International Conference on Innovative Computing (ICIC 2024).',
};

export const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];
