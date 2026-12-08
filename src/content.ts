import portrait from "../assets/me-hero.jpg";
import aiCover from "../assets/ai-assistant-cover.png";
import animeCover from "../assets/animekin-cover.png";

export const profile = {
  name: "Bharath K",
  headline: "AI/ML Student · Software Developer · Data Analyst",
  location: "Coimbatore, India",
  email: "k.bharath6474@gmail.com",
  github: "https://github.com/Bharath496",
  linkedin: "https://www.linkedin.com/in/bharath-karuppasasmy",
  portrait,
  introduction: "I am an undergraduate Artificial Intelligence and Machine Learning student interested in building practical AI applications, useful software and data-informed experiences.",
  availability: "Open to suitable internships and early-career opportunities"
};

export type Project = {
  slug: string; title: string; category: string; status: "Completed" | "In progress" | "Planned";
  summary: string; details: string; stack: string[]; highlights: string[];
  image?: string; demo?: string; github?: string; note?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-chatbot", title: "AI Chatbot Web App", category: "Applied AI", status: "Completed",
    summary: "A conversational web application connecting a Python interface to a hosted generative-AI model through a REST API.",
    details: "The project explores practical LLM integration: collecting a prompt, sending a request to the Gemini 1.5 Flash REST API and presenting the response in a lightweight Streamlit interface.",
    stack: ["Python", "Streamlit", "Gemini 1.5 Flash REST API", "Prompt engineering"],
    highlights: ["Integrated a third-party generative-AI REST API", "Designed a conversational interaction flow", "Used prompt instructions to shape responses", "Published a browser-accessible demo"],
    image: aiCover, demo: "https://4142be0b.aiass-5xd.pages.dev/",
    note: "The live demo is an external deployment. Its availability and current behaviour may change independently of this portfolio."
  },
  {
    slug: "animekin", title: "Animekin", category: "Web application", status: "Completed",
    summary: "An anime discovery experience built with HTML, CSS and JavaScript, powered by the Jikan API v4.",
    details: "Animekin demonstrates frontend development and third-party API integration. Visitors can discover anime, search titles, filter by genre and explore additional title information.",
    stack: ["HTML", "CSS", "JavaScript", "Jikan API v4"],
    highlights: ["Integrated the Jikan API v4", "Built search, filtering and sorting interactions", "Created responsive content cards", "Published the application with GitHub Pages"],
    image: animeCover, demo: "https://bharath496.github.io/Animekin/", github: "https://github.com/Bharath496/Animekin"
  },
  {
    slug: "edu-one", title: "EDU_ONE", category: "Education platform", status: "In progress",
    summary: "A college-management platform concept bringing student, academic and institutional workflows into one application.",
    details: "EDU_ONE is the ongoing development of the earlier Know Envi college application. The work is focused on a multi-role institutional platform; individual modules and completion states will be documented only after repository verification.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Alembic"],
    highlights: ["Multi-institution college workspace", "Separate fictional browser demo and institutional API paths", "Documented tenant-aware and server-side role permissions", "Development is ongoing; not presented as a finished product"],
    demo: "https://edu-one-eta.vercel.app",
    github: "https://github.com/Bharath496/EDU_ONE",
    note: "This project is under development. Feature completion and live deployment claims require verification."
  },
  {
    slug: "personal-ai-assistant", title: "Personal AI Assistant", category: "AI application", status: "Planned",
    summary: "A planned personal assistant project exploring conversational interaction and privacy-aware local-first behaviour.",
    details: "This is a planned project, not a completed application. Scope, model choice, memory behaviour and implementation approach will be defined before development.",
    stack: ["Python", "AI assistant concepts", "Local-first design"],
    highlights: ["Project concept and requirements are being explored", "No completed implementation is claimed", "Future scope will be documented after design approval"],
    note: "Planned project — no working demo is currently claimed."
  }
];

export const skillGroups = [
  { title: "Used in projects", description: "Technologies directly used in the projects shown here.", tone: "used", items: ["Python", "HTML", "CSS", "JavaScript", "Streamlit", "REST API integration", "Prompt engineering", "Git", "GitHub"] },
  { title: "Studied academically", description: "Tools and concepts encountered through undergraduate study and practical learning.", tone: "studied", items: ["Machine Learning fundamentals", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Java", "SQL", "MySQL", "Power BI", "Excel"] },
  { title: "Currently strengthening", description: "Technologies being revisited or developed further; not presented as professional proficiency.", tone: "learning", items: ["React", "TypeScript", "FastAPI", "PyTorch", "TensorFlow", "OpenCV", "Model deployment"] }
];

export const education = {
  qualification: "B.Sc. Artificial Intelligence and Machine Learning",
  institution: "Rathinam Global Deemed to be University",
  status: "Undergraduate — currently pursuing",
  expected: "Expected completion: 2027",
  location: "Coimbatore, India"
};

export const certifications = [
  { name: "Oracle Java Foundations", issuer: "Oracle", status: "Completed" },
  { name: "Edge Computing", issuer: "NPTEL", status: "Completed" }
];

export const experience = [{
  role: "Lead Generation Executive Intern",
  organisation: "RineX",
  period: "September 2026 — Present",
  type: "Internship",
  description: "Working with the marketing team on student lead generation and internship outreach. This is a marketing role, separate from AI/ML development experience.",
  highlights: ["Supports student lead collection for internship promotion", "Works with the marketing team on outreach-related tasks", "Role is represented separately from software and AI project experience"]
}];

export const learningMilestones = [
  { label: "AI Chatbot Web App", state: "Completed", area: "Applied AI" },
  { label: "Animekin", state: "Completed", area: "Frontend and APIs" },
  { label: "EDU_ONE", state: "In progress", area: "Software application" },
  { label: "Personal AI Assistant", state: "Planned", area: "AI application" }
];
