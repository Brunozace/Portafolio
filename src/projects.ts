export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  context: string;
  role: string;
  challenge: string;
  result: string;
  limits: string;
  flow: string[];
  repo?: string;
  docs?: string;
  images?: [string, string][];
};
const gh = "https://github.com/Brunozace/";
export const projects: Project[] = [
  {
    id: "job-search",
    title: "AI Job Search Automation",
    category: "Workflow automation",
    description:
      "A connected workflow for finding roles, evaluating fit, and tailoring résumés.",
    stack: ["n8n", "OpenAI", "Apify", "Google Docs", "Google Sheets"],
    context:
      "Job seekers repeat the same steps across listings, documents and application trackers. This project connects those steps in a single n8n workflow.",
    role: "I designed the n8n workflow, connected the external APIs, and mapped each listing through relevance scoring, tailored résumé generation and tracking.",
    challenge:
      "Each generated document needs to stay associated with the listing that prompted it. The design pairs a Google Sheets record with a job-specific Google Doc.",
    result:
      "The workflow brings job records and tailored documents into Google tools for review before applying.",
    limits:
      "The original workflow export, screenshots and run history are unavailable. The diagram illustrates the workflow described in my résumé.",
    flow: [
      "Collect listings",
      "Evaluate fit",
      "Generate résumé",
      "Track application",
    ],
  },
  {
    id: "mern-estate",
    title: "MERN Estate",
    category: "Full-stack application",
    description:
      "A property platform for finding a home and managing owner listings.",
    stack: [
      "React",
      "Express",
      "MongoDB",
      "Node.js",
      "Firebase",
      "Redux Toolkit",
    ],
    context:
      "Renters and buyers need to narrow down listings, while owners need a place to publish and maintain property details.",
    role: "I built property search, accounts, Google sign-in and owner listing tools. My technical résumé also records work on administrative moderation and integration tests.",
    challenge:
      "Listing changes need ownership checks. The update and delete controllers compare the authenticated user with the stored listing owner. Creation also checks images and discount prices.",
    result:
      "Visitors can filter by offer, transaction type, furnishing and parking. Owners can create, edit and remove listings through the application.",
    limits:
      "The screenshots show the local client. Live authentication, inventory and administrative moderation have not been verified.",
    flow: ["React client", "Express routes", "MongoDB listings"],
    repo: gh + "mern-estate",
    images: [
      ["estate-home", "Local MERN Estate homepage in Spanish"],
      ["estate-account", "MERN Estate account sign-in screen"],
    ],
  },
  {
    id: "devpilots",
    title: "DevPilot 2026",
    category: "Academic group project",
    description:
      "An AI code-review workspace that checks implementation drafts against a team’s coding guidelines.",
    stack: ["LangGraph", "FAISS", "GraphQL", "React", "Apollo Gateway", "Module Federation", "MongoDB", "Zod"],
    context:
      "Developers need to know which guideline supports a review comment. In this COMP308 lab, a reviewer selects a versioned draft and can trace suggestions back to the internal documents used to generate them.",
    role:
      "On the academic team, I developed micro-frontends, integrated GraphQL services and contributed to the retrieval-augmented code-review workflow.",
    challenge:
      "An initial search can return weak evidence. The LangGraph workflow evaluates the guideline passages retrieved by FAISS and retries when evidence is weak and attempts remain. It checks citation IDs against the retrieved passages. A second model pass examines the review for unsupported claims and adjusts its confidence.",
    result:
      "The review screen presents findings by severity alongside suggestions, citations, confidence and reflection notes. MongoDB stores reviews so the team can revisit feedback on a draft.",
    limits:
      "The gallery shows the lab’s pipeline diagram and local sign-in screen. A live model-backed review requires a configured provider and running backend services.",
    flow: ["Select a draft", "Retrieve guidelines", "Check evidence and retry", "Generate cited review", "Reflect and save"],
    repo: "https://github.com/rdsingh120/EvelynHuang_COMP308Lab4/tree/a7309d45489e7d1b948aa29e9ba63d92b0d48577",
    images: [
      ["devpilots", "Lab 4 AI review pipeline, including evidence checks, retries and reflection"],
      ["devpilots-auth", "DevPilots sign-in screen from the Lab 4 React shell"],
    ],
  },
  {
    id: "dearwork",
    title: "Dearwork",
    category: "AI product studio",
    description:
      "A research-to-ebook workspace with editable drafts, checkpoints, and PDF export.",
    stack: ["Python", "JavaScript", "OpenAI", "Apify"],
    context:
      "Creators need a way to take a researched idea through an outline, editable pages and a printable manuscript.",
    role: "I built the browser-based research and ebook workflow and integrated Instantly and Whop. The repository includes the local Python helper, PDF utilities and a sample export.",
    challenge:
      "A failed generation step can interrupt a long manuscript. The workflow saves completed units and allows individual pages to be regenerated before export.",
    result:
      "The repository includes a working local demo and a sample ebook PDF. The live workspace adds optional provider-backed research and writing.",
    limits:
      "Live generation requires configured providers. The linked Pages site presents the project documentation.",
    flow: ["Research", "Review outline", "Draft & revise", "Export PDF"],
    repo: gh + "product-suite",
    docs: "https://brunozace.github.io/product-suite/",
    images: [
      ["dearwork", "Dearwork local demo workspace"],
      ["book", "Sample ebook cover exported by Dearwork"],
    ],
  },
];
