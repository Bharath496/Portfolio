export type CaseStudy = {
  context: string;
  objective: string;
  architecture: string[];
  implementation: string[];
  evidence: string[];
  boundaries: string[];
  learning: string[];
};

export const projectCaseStudies: Record<string, CaseStudy> = {
  "ai-chatbot": {
    context: "A lightweight conversational web experience built to connect a Python interface with a hosted generative-AI model.",
    objective: "Allow a visitor to submit a prompt through a simple chat interface and receive a model-generated response without building a language model from scratch.",
    architecture: [
      "Visitor enters a message in the chat interface",
      "Streamlit collects the prompt and prepares the request",
      "Python sends a REST API request to Gemini 1.5 Flash",
      "The response is passed back to the application",
      "The chat interface displays the returned text"
    ],
    implementation: [
      "Python provides the application logic",
      "Streamlit provides the browser-facing interface",
      "Gemini 1.5 Flash is accessed through its REST API",
      "Prompt engineering is used to guide the model response"
    ],
    evidence: [
      "A browser-accessible project demo is linked from the portfolio",
      "REST API integration is demonstrated in a completed project",
      "The technology list is limited to the tools recorded for this implementation"
    ],
    boundaries: [
      "No model training or fine-tuning is claimed",
      "No production-scale usage, latency or accuracy metrics are claimed",
      "The demo is an external deployment; its availability may change",
      "The original project repository URL has not yet been confirmed for this portfolio"
    ],
    learning: [
      "How a frontend collects user prompts",
      "How an application communicates with a hosted model using HTTP",
      "How prompt instructions influence generated responses",
      "How to connect a Python application to an external AI service"
    ]
  },
  "animekin": {
    context: "An anime discovery web application that retrieves public anime information through the Jikan API v4.",
    objective: "Make anime discovery easier through search, genre filtering, sorting and richer title information in a browser interface.",
    architecture: [
      "Visitor searches for a title or chooses a genre",
      "JavaScript sends an HTTP request to the Jikan API v4",
      "The application receives anime metadata as JSON",
      "The interface renders matching titles and details",
      "Search, filtering and sorting update the visible results"
    ],
    implementation: [
      "HTML defines the page structure",
      "CSS provides layout and responsive presentation",
      "JavaScript handles API requests and interface interactions",
      "Jikan API v4 supplies the public anime catalogue data"
    ],
    evidence: [
      "The public Animekin repository is linked",
      "A GitHub Pages demo is linked",
      "The repository includes the application source and a Vite build setup",
      "The project README describes title search, genre filtering, sorting and detail views"
    ],
    boundaries: [
      "The Jikan API is a third-party data source and its availability is outside this portfolio's control",
      "The project is an anime information browser, not an official MyAnimeList product",
      "No unsupported user, traffic or performance metrics are claimed"
    ],
    learning: [
      "How browser JavaScript consumes a REST API",
      "How to work with JSON responses",
      "How search and filters shape a user-facing data experience",
      "How to organise a small frontend application"
    ]
  },
  "edu-one": {
    context: "An ongoing multi-institution college workspace for academic administration, campus operations, communication and institution-specific services. EDU_ONE continues the earlier Know Envi college-app work.",
    objective: "Bring institution workflows into a role-aware application while keeping fictional browser-demo data separate from institutional records.",
    architecture: [
      "Next.js and TypeScript provide the web interface",
      "The institutional API exposes versioned FastAPI routes",
      "SQLAlchemy models and PostgreSQL store institutional data",
      "Server-side role, permission and tenant-scope checks protect records",
      "Alembic manages database schema migrations and audit events record important actions"
    ],
    implementation: [
      "The repository documents a Next.js/TypeScript frontend",
      "The institutional backend uses FastAPI and PostgreSQL",
      "Alembic is used for schema migrations",
      "The institutional API and browser-local demo are deliberately separate execution paths",
      "The browser-local demo uses fictional records and is not the source of truth for real institutions"
    ],
    evidence: [
      "The public EDU_ONE repository contains engineering documentation and a current project-status record",
      "The README documents institutional identity, tenant-aware records, scoped permissions and academic workflows",
      "The repository documents a hosted frontend and API, while warning that a successful build alone does not establish production readiness"
    ],
    boundaries: [
      "The project remains in progress",
      "The browser-local demo must not be used for real institutional records",
      "Production use still requires operational, security, privacy, backup and recovery controls",
      "A hosted demo does not imply that every institutional module is production-ready"
    ],
    learning: [
      "How a frontend and Python API can be separated",
      "Why tenant isolation and server-side authorization matter",
      "How relational data models and migrations support a larger application",
      "Why auditability and release gates matter in institutional software"
    ]
  },
  "personal-ai-assistant": {
    context: "A planned personal assistant concept exploring conversational interaction and privacy-aware, local-first behaviour.",
    objective: "Define a useful assistant experience and its privacy boundaries before selecting a model or starting implementation.",
    architecture: [
      "Project scope and use cases are being defined",
      "A future interface will collect a visitor or user's prompt",
      "A model and knowledge layer will be selected after feasibility testing",
      "Conversation storage and privacy behaviour will be specified before implementation"
    ],
    implementation: [
      "This entry records the project idea only",
      "No completed frontend, backend or model integration is claimed",
      "Technology choices remain provisional until the build begins"
    ],
    evidence: [
      "The project is included as a planned portfolio item",
      "The project status is explicitly marked Planned"
    ],
    boundaries: [
      "There is no working demo",
      "There is no verified model or inference pipeline",
      "This is not presented as a completed AI product"
    ],
    learning: [
      "How to convert an assistant idea into a clear specification",
      "How to assess model and hosting trade-offs",
      "How privacy and data-retention requirements affect architecture"
    ]
  }
};
