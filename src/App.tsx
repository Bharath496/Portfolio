import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Award, AudioLines, Bot,
  BrainCircuit, BriefcaseBusiness, Check, Code2, Database, GraduationCap,
  Mail, Menu, MessageCircle, Mic, MicOff, Send, Sparkles, Volume2, X
} from "lucide-react";
import { education, certifications, experience, learningMilestones, profile, projects, skillGroups, type Project } from "./content";
import ProjectDetail from "./pages/ProjectDetail";
import ApiFlowLab from "./components/ApiFlowLab";

const nav = [
  { to: "/", label: "Home", end: true }, { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" }, { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" }, { to: "/lab", label: "AI Lab" },
  { to: "/contact", label: "Contact" }
];

function Ambient() {
  return <div className="ambient" aria-hidden="true"><div className="ambient-grid" /><div className="glow glow-a" /><div className="glow glow-b" /><div className="orbit orbit-a"><i /><b /></div><div className="orbit orbit-b"><i /></div></div>;
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <div className="project-visual">
      {project.image ? <img src={project.image} alt={project.title + " preview"} loading="lazy" /> : <div className="project-placeholder"><span>{project.title.slice(0, 2).toUpperCase()}</span>{project.category}</div>}
      <span className={"status status-" + project.status.toLowerCase().replaceAll(" ", "-")}><i />{project.status}</span>
    </div>
    <div className="project-body"><small className="eyebrow">{project.category}</small><h3>{project.title}</h3><p>{project.summary}</p>
      <div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="project-links">
        <Link to={"/projects/" + project.slug}>Explore case study <ArrowUpRight size={14} /></Link>
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Code2 size={14} /> Source code</a>}
        {!project.demo && !project.github && <span>Project details only</span>}
      </div>
      {project.note && <div className="project-note">{project.note}</div>}
    </div>
  </article>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Link to="/" className="brand" onClick={() => setMenu(false)}><span className="brand-mark">B<span>.</span></span><span>BHARATH K<small>AI / SOFTWARE / DATA</small></span></Link>
    <nav className={menu ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
      {nav.map((item) => <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setMenu(false)}>{item.label}</NavLink>)}
    </nav>
    <div className="header-actions"><a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Code2 size={17} /></a><Link to="/contact" className="header-cta">Let's connect <ArrowUpRight size={14} /></Link></div>
    <button className="mobile-menu" onClick={() => setMenu((v) => !v)} aria-label={menu ? "Close menu" : "Open menu"}>{menu ? <X /> : <Menu />}</button>
  </div></header>;
}

function Footer() {
  return <footer className="footer"><div className="footer-inner"><div><Link to="/" className="footer-brand">BHARATH K<span>.</span></Link><p>Building practical AI, software and data experiences.</p></div><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={15} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={15} /> LinkedIn</a><a href={"mailto:" + profile.email}>{profile.email}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed with clarity. Built with curiosity.</span></div></footer>;
}

type AssistantAction = { label: string; to?: string; href?: string };
type Msg = { id: number; role: "assistant" | "user"; text: string; lang: "en" | "ta"; action?: AssistantAction };
type RecognitionAlternative = { transcript: string };
type RecognitionResult = { 0: RecognitionAlternative };
type RecognitionEvent = { results: ArrayLike<RecognitionResult> };
type RecognitionInstance = { lang: string; interimResults: boolean; maxAlternatives: number; onresult: ((event: RecognitionEvent) => void) | null; onerror: (() => void) | null; onend: (() => void) | null; start: () => void; stop: () => void };
type RecognitionConstructor = new () => RecognitionInstance;

function assistantAnswer(question: string) {
  const tamil = /[\u0B80-\u0BFF]/.test(question);
  const q = question.toLowerCase();
  if (/\b(?:hello|hi|hey)\b|வணக்கம்|ஹாய்/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "வணக்கம்! நான் Bharath-ன் portfolio guide. Projects, skills, கல்வி அல்லது அனுபவம் பற்றி கேளுங்கள்." : "Hello! I’m Bharath’s portfolio guide. Ask me about his projects, skills, education or experience." };
  if (/who|about|yourself|உங்களை|பாரத்|யார்/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "Bharath K, Artificial Intelligence and Machine Learning துறையில் undergraduate மாணவர். AI applications, software மற்றும் data-focused work உருவாக்குவதில் ஆர்வம் கொண்டவர்." : profile.name + " is an undergraduate Artificial Intelligence and Machine Learning student interested in practical AI applications, software development and data-informed solutions." };
  if (/project|built|work|portfolio|anime|chatbot|edu.one|ப்ராஜெக்ட்|திட்டம்/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "AI Chatbot Web App மற்றும் Animekin முடிக்கப்பட்டவை; EDU_ONE வளர்ச்சி நிலையில் உள்ளது; Personal AI Assistant திட்டமிடப்பட்டுள்ளது. ஒவ்வொன்றும் Projects பக்கத்தில் சரியான status-உடன் காட்டப்பட்டுள்ளது." : "The portfolio lists four projects: AI Chatbot Web App and Animekin are completed; EDU_ONE is in progress; Personal AI Assistant is planned." };
  if (/skill|technology|tech stack|python|api|fastapi|pytorch|திறன்|தொழில்நுட்பம்/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "Python, HTML, CSS, JavaScript, Streamlit மற்றும் REST API integration ஆகியவற்றை projects-ல் பயன்படுத்தியுள்ளார். Machine Learning, React, TypeScript, FastAPI மற்றும் PyTorch ஆகியவற்றை தற்போது தொடர்ந்து வலுப்படுத்தி வருகிறார்." : "Bharath has worked with Python, HTML, CSS, JavaScript, Streamlit and REST API integration. He is currently strengthening his skills in machine learning, React, TypeScript, FastAPI and PyTorch." };
  if (/education|degree|college|university|study|படிப்பு|கல்லூரி/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "Bharath, " + education.institution + " பல்கலைக்கழகத்தில் " + education.qualification + " படித்து வருகிறார். எதிர்பார்க்கப்படும் completion 2027." : "Bharath is pursuing " + education.qualification + " at " + education.institution + ". Expected completion is in 2027." };
  if (/experience|job|intern|rinex|அனுபவம்|வேலை/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "தற்போது RineX-ல் Lead Generation Executive Intern ஆக marketing team-இல் பணிபுரிகிறார். இது marketing internship; AI/ML engineering வேலை என்று குறிப்பிடப்படவில்லை." : "Bharath is currently a Lead Generation Executive Intern at RineX, supporting student lead generation and internship outreach in the marketing team. This is marketing experience, not AI engineering experience." };
  if (/resume|résumé|cv|ரெஸ்யூம்/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "சரிபார்க்கப்பட்ட role-specific resume கோப்புகள் இன்னும் வெளியிடப்படவில்லை. அவை தயாரான பிறகே download இணைப்புகள் சேர்க்கப்படும்." : "Verified role-specific resume files are not published yet. Download links will appear only after the documents are finalised and checked." };
  if (/contact|email|reach|linkedin|github|தொடர்பு/.test(q)) return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "தொடர்புக்கு " + profile.email + " என்ற email-ஐப் பயன்படுத்தலாம். GitHub மற்றும் LinkedIn இணைப்புகள் Contact பக்கத்தில் உள்ளன." : "You can contact Bharath at " + profile.email + ". GitHub and LinkedIn links are available on the Contact page." };
  if (/rest api|restful/.test(q)) return { lang: "en" as const, text: "A REST API is a web interface that lets software exchange resources over HTTP using methods such as GET and POST. Bharath has integrated third-party REST APIs in his chatbot and Animekin projects." };
  if (/fastapi/.test(q)) return { lang: "en" as const, text: "FastAPI is a Python framework for building APIs. It is a technology Bharath is strengthening; this portfolio does not claim a completed FastAPI project." };
  if (/pytorch/.test(q)) return { lang: "en" as const, text: "PyTorch is an open-source framework for tensor computation and deep learning. Bharath has studied machine-learning fundamentals, but practical PyTorch project experience is not yet verified here." };
  return { lang: tamil ? "ta" as const : "en" as const, text: tamil ? "இந்தக் கேள்விக்கான verified portfolio தகவல் தற்போது இல்லை. Projects, skills, education அல்லது RineX அனுபவம் பற்றி கேட்கலாம்." : "I don’t have a verified answer for that yet. Try asking about Bharath’s projects, skills, education or RineX experience. This first release uses curated portfolio knowledge rather than claiming to be a full general-purpose AI model." };
}

function resolveAssistantAction(question: string): AssistantAction | undefined {
  const q = question.toLowerCase();
  if (!/\b(?:open|show|navigate|go to|take me)\b|செல்|திற/.test(q)) return undefined;
  if (/resume|résumé|\bcv\b/.test(q)) return undefined;
  if (/animekin/.test(q)) {
    if (/github|repo|source|code/.test(q)) return { label: "Open Animekin source code", href: "https://github.com/Bharath496/Animekin" };
    if (/demo|live|site|website|play/.test(q)) return { label: "Open Animekin live demo", href: "https://bharath496.github.io/Animekin/" };
    return { label: "Explore the Animekin case study", to: "/projects/animekin" };
  }
  if (/edu[ _-]?one|know[ _-]?envi/.test(q)) {
    if (/github|repo|source|code/.test(q)) return { label: "Open EDU_ONE repository", href: "https://github.com/Bharath496/EDU_ONE" };
    if (/demo|live|site|website|app/.test(q)) return { label: "Open EDU_ONE demo", href: "https://edu-one-eta.vercel.app" };
    return { label: "Explore the EDU_ONE case study", to: "/projects/edu-one" };
  }
  if (/chatbot|ai assistant web app/.test(q)) {
    if (/demo|live|site|website|play/.test(q)) return { label: "Open AI Chatbot live demo", href: "https://4142be0b.aiass-5xd.pages.dev/" };
    return { label: "Explore the AI Chatbot case study", to: "/projects/ai-chatbot" };
  }
  if (/linkedin/.test(q)) return { label: "Open LinkedIn profile", href: profile.linkedin };
  if (/github|repository|repositories/.test(q)) return { label: "Open GitHub profile", href: profile.github };
  if (/contact|email/.test(q)) return { label: "Go to Contact", to: "/contact" };
  if (/project|work/.test(q)) return { label: "View Projects", to: "/projects" };
  if (/skill|technology/.test(q)) return { label: "View Skills", to: "/skills" };
  if (/about|bharath/.test(q)) return { label: "Read About Bharath", to: "/about" };
  if (/experience|internship|rinex/.test(q)) return { label: "View Experience", to: "/experience" };
  if (/lab|demo/.test(q)) return { label: "Explore AI Lab", to: "/lab" };
  if (/home/.test(q)) return { label: "Go to Home", to: "/" };
  return undefined;
}

function Assistant() {
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState<"en-IN" | "ta-IN">("en-IN");
  const [messages, setMessages] = useState<Msg[]>([{ id: 1, role: "assistant", text: "Hi! I’m Bharath’s portfolio guide. Ask about his projects, skills, education or experience.", lang: "en" }]);
  const recognition = useRef<RecognitionInstance | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { const timer = window.setTimeout(() => setGreeting(true), 3600); return () => window.clearTimeout(timer); }, []);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, open]);
  useEffect(() => () => { recognition.current?.stop(); window.speechSynthesis?.cancel(); }, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const result = assistantAnswer(text);
    const action = resolveAssistantAction(text);
    setMessages((all) => [...all, { id: Date.now(), role: "user", text, lang: /[\u0B80-\u0BFF]/.test(text) ? "ta" : "en" }, { id: Date.now() + 1, role: "assistant", text: result.text, lang: result.lang, action }]);
    setInput("");
  };

  const startVoice = () => {
    const w = window as Window & { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
    const Speech = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Speech) { setMessages((all) => [...all, { id: Date.now(), role: "assistant", text: "Speech recognition is not available in this browser. You can still type your question. Browser speech services may process audio outside this page.", lang: "en" }]); return; }
    if (listening) { recognition.current?.stop(); setListening(false); return; }
    const instance = new Speech();
    instance.lang = voiceLanguage; instance.interimResults = false; instance.maxAlternatives = 1;
    instance.onresult = (event) => { setInput(event.results[0]?.[0]?.transcript || ""); setListening(false); recognition.current = null; };
    instance.onerror = () => { setListening(false); recognition.current = null; };
    instance.onend = () => setListening(false);
    recognition.current = instance; setListening(true);
    try { instance.start(); } catch { setListening(false); recognition.current = null; }
  };

  const speak = (msg: Msg) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(msg.text);
    utterance.lang = msg.lang === "ta" ? "ta-IN" : "en-IN";
    window.speechSynthesis.speak(utterance);
  };

  return <>
    {!open && greeting && <button className="assistant-greeting" onClick={() => { setOpen(true); setGreeting(false); }}><i /> Need a quick tour? Ask my portfolio guide.</button>}
    {open && <section className="assistant-panel" aria-label="Portfolio assistant">
      <div className="assistant-head"><span className="assistant-avatar"><Bot size={19} /></span><div><strong>Portfolio guide</strong><small><i /> Online · curated knowledge</small></div><button className="icon-button" onClick={() => { setOpen(false); window.speechSynthesis?.cancel(); }} aria-label="Close assistant"><X size={17} /></button></div>
      <div className="assistant-notice">No transcripts are saved by this portfolio. Voice input may be processed by your browser's speech service.</div>
      <div className="assistant-messages">
        {messages.map((msg) => <div className={"message-row " + msg.role} key={msg.id}><div className="message-bubble">{msg.text}</div>{msg.action && (msg.action.to ? <Link className="message-action" to={msg.action.to}>{msg.action.label}<ArrowUpRight size={12} /></Link> : <a className="message-action" href={msg.action.href} target={msg.action.href?.startsWith("mailto:") ? undefined : "_blank"} rel={msg.action.href?.startsWith("mailto:") ? undefined : "noreferrer"}>{msg.action.label}<ArrowUpRight size={12} /></a>)}{msg.role === "assistant" && <button className="listen-button" onClick={() => speak(msg)}><Volume2 size={12} /> Listen</button>}</div>)}
        {messages.length === 1 && <div className="suggestions">{["Tell me about Bharath", "Show me the AI projects", "Which APIs has Bharath used?"].map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
        <div ref={bottom} />
      </div>
      <form className="assistant-input" onSubmit={(event) => { event.preventDefault(); send(input); }}>
        <button type="button" className={listening ? "voice-button listening" : "voice-button"} onClick={startVoice} aria-label={listening ? "Stop listening" : "Start voice input"}>{listening ? <MicOff size={16} /> : <Mic size={16} />}</button>
        <label className="assistant-language-label"><span>Voice</span><select aria-label="Voice input language" value={voiceLanguage} onChange={(event) => setVoiceLanguage(event.target.value as "en-IN" | "ta-IN")}><option value="en-IN">EN</option><option value="ta-IN">தமிழ்</option></select></label>
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about projects, skills..." aria-label="Ask the portfolio assistant" />
        <button type="submit" className="send-button" aria-label="Send"><Send size={15} /></button>
      </form>
      <div className="assistant-foot"><AudioLines size={12} /> First release · no external AI API</div>
    </section>}
    <button className="assistant-launcher" onClick={() => { setOpen((v) => !v); setGreeting(false); }} aria-label={open ? "Close assistant" : "Open portfolio assistant"}>{open ? <X size={21} /> : <MessageCircle size={21} />}{!open && <i />}</button>
  </>;
}

function Layout() {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [location.pathname]);
  return <div className="app-shell"><Ambient /><Header /><main key={location.pathname}><Outlet /></main><Footer /><Assistant /></div>;
}

function PageHeading({ index, eyebrow, title, accent, description }: { index: string; eyebrow: string; title: string; accent?: string; description: string }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow} / {index}</span><h1>{title}<br /><span className="gradient-text">{accent}</span></h1><p>{description}</p></div>;
}

function Home() {
  const highlights = [{ icon: BrainCircuit, title: "Applied AI", text: "LLM integration and practical AI workflows" }, { icon: Code2, title: "Software", text: "Web interfaces and API-connected applications" }, { icon: Database, title: "Data", text: "Machine-learning foundations and analytical thinking" }];
  return <>
    <section className="editorial-cover content-width">
      <div className="cover-index"><span>INDEPENDENT PORTFOLIO / 2026</span><span>COIMBATORE, INDIA</span></div>
      <div className="cover-main"><div className="cover-copy">
        <span className="availability"><i />{profile.availability}</span><p className="hero-kicker">ARTIFICIAL INTELLIGENCE / SOFTWARE / DATA</p>
        <h1>Ideas into<br/><em>useful</em> things<span className="cover-period">.</span></h1>
        <p className="hero-description">{profile.introduction}</p>
        <div className="hero-actions"><Link to="/projects" className="button-primary">Explore selected work <ArrowUpRight size={16} /></Link><Link to="/contact" className="button-quiet">Get in touch <ArrowRight size={15} /></Link></div>
        <div className="cover-facts"><span><b>01</b> UNDERGRADUATE / B.SC. AIML</span><span><b>02</b> PROJECT-LED LEARNING</span><span><b>03</b> OPEN TO OPPORTUNITIES</span></div>
      </div><div className="cover-art" aria-label="Portfolio cover artwork">
        <div className="ink-disc"><div className="ink-ring ink-ring-one"/><div className="ink-ring ink-ring-two"/><span>BK</span><small>BUILD / LEARN / REFINE</small></div>
        <span className="art-note art-note-top">SELECTED WORK<br/>AND EXPERIMENTS</span><span className="art-note art-note-bottom">PORTFOLIO<br/>VOL. 01 — 2026</span>
        <svg className="cover-scribble" viewBox="0 0 220 100" aria-hidden="true"><path d="M8 75 C45 8 75 100 112 35 S178 4 211 52" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M14 88 C54 24 83 106 120 47 S178 20 204 67" fill="none" stroke="currentColor" strokeWidth="1"/></svg>
      </div></div><div className="cover-bottom"><span>DESIGNING THROUGH PRACTICE</span><span>SCROLL TO EXPLORE ↓</span><span>01 — 06</span></div>
    </section><div className="ink-divider" aria-hidden="true"><span/></div>
    <section className="editorial-spread content-width intro-spread"><div className="spread-label"><span>01 / PROFILE</span><span>THE PERSON BEHIND THE WORK</span></div>
      <div className="spread-grid"><h2>Learning by<br/><em>making.</em></h2><div className="spread-copy"><p className="lead-copy">I’m interested in the space where technology becomes useful: a clear interface, a well-connected API, or an AI feature that solves a real task.</p><p>{profile.introduction} My approach is practical: understand the problem, build a working version, test it, and improve what matters.</p><Link to="/about" className="text-link">More about me <ArrowUpRight size={15}/></Link></div></div>
      <div className="highlight-grid editorial-highlights">{highlights.map(({icon:Icon,title,text},i)=><div className="highlight" key={title}><small>0{i+1}</small><Icon size={19}/><b>{title}</b><span>{text}</span></div>)}</div>
    </section><div className="ink-divider ink-divider-light" aria-hidden="true"><span/></div>
    <section className="editorial-spread content-width work-spread"><div className="spread-label"><span>02 / SELECTED WORK</span><span>BUILT, TESTED, DOCUMENTED</span></div>
      <div className="work-heading"><h2>Selected<br/><em>projects.</em></h2><p>Two completed projects, each demonstrating a different part of the stack. In-progress and planned work is labelled separately.</p><Link className="text-link" to="/projects">View all projects <ArrowUpRight size={15}/></Link></div>
      <div className="project-grid">{projects.slice(0,2).map((p,i)=><div className="editorial-project" key={p.slug}><div className="editorial-project-index">0{i+1} / {p.category}</div><ProjectCard project={p}/></div>)}</div>
    </section><section className="toolkit-spread"><div className="content-width toolkit-inner"><div className="spread-label"><span>03 / TOOLKIT</span><span>SKILLS IN PRACTICE</span></div>
      <div className="toolkit-layout"><h2>Grounded in<br/><em>practice.</em></h2><div><p>Technologies used in projects, alongside the areas I am actively strengthening.</p><div className="cap-tags">{skillGroups[0].items.map(item=><span key={item}>{item}</span>)}</div><Link to="/skills" className="text-link">Explore skills <ArrowUpRight size={15}/></Link></div></div></div></section>
    <section className="editorial-spread content-width contact-spread"><div className="spread-label"><span>04 / NEXT CHAPTER</span><span>COLLABORATION & OPPORTUNITIES</span></div>
      <div className="contact-spread-inner"><h2>Have a good<br/><em>problem?</em></h2><div><p>For suitable internships, early-career opportunities, technical collaboration and project discussions.</p><Link to="/contact" className="button-primary">Start a conversation <ArrowUpRight size={16}/></Link></div></div></section>
  </>;
}

function About() {
  return <div className="content-width interior">
    <PageHeading index="01" eyebrow="ABOUT" title="Curiosity first." accent="Progress through practice." description="A little context about the person behind the projects." />
    <div className="about-grid about-rebuilt"><div className="about-monogram"><span>BK</span><small>BHARATH K / PROFILE</small><b>AI · SOFTWARE · DATA</b></div><div className="about-copy"><span className="eyebrow">THE SHORT VERSION</span><h2>I enjoy understanding how things work — then making them useful.</h2><p>{profile.introduction}</p><p>My project work includes integrating third-party REST APIs, building web interfaces and exploring practical generative-AI workflows. I am continuing to develop my machine-learning and application-engineering capabilities through hands-on work.</p><p>I value clear problem-solving, thoughtful execution and learning through implementation.</p><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15} /></a></div></div>
    <section className="section"><div className="section-head"><div><span className="eyebrow">EDUCATION / 02</span><h2>Academic foundation.</h2></div><GraduationCap className="section-symbol" /></div><article className="education-card"><span><GraduationCap size={23} /></span><div><small className="eyebrow">{education.status}</small><h3>{education.qualification}</h3><p>{education.institution}</p><div className="tags"><span>{education.expected}</span><span>{education.location}</span></div></div></article></section>
    <section className="section"><div className="section-head"><div><span className="eyebrow">CERTIFICATIONS / 03</span><h2>Formal learning.</h2></div><Award className="section-symbol" /></div><div className="credentials">{certifications.map((c) => <article key={c.name}><span><BookOpenIcon /></span><div><small className="eyebrow">{c.issuer}</small><h3>{c.name}</h3><small className="cert-status">{c.status}</small></div></article>)}</div></section>
  </div>;
}

function BookOpenIcon() { return <Award size={20} />; }

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Completed", "In progress", "Planned"];
  const visible = filter === "All" ? projects : projects.filter((p) => p.status === filter);
  return <div className="content-width interior"><PageHeading index="02" eyebrow="PROJECTS" title="Ideas turned into" accent="working projects." description="Completed work, active development and planned experiments — each labelled honestly." />
    <div className="filter-bar"><span>FILTER BY STATUS</span>{filters.map((f) => <button key={f} className={filter === f ? "selected" : ""} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="project-grid all-projects">{visible.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
    <div className="note-box"><small className="eyebrow">HOW TO READ THIS PAGE</small><p>Only completed work is presented as complete. In-progress and planned items are visibly labelled and are not described as finished products.</p></div>
  </div>;
}

function Skills() {
  const [selected, setSelected] = useState(0);
  const icons = [Code2, Activity];
  return <div className="content-width interior">
    <PageHeading index="03" eyebrow="SKILLS" title="A practical" accent="technical toolkit." description="The technologies I work with and the areas I am actively developing." />
    <div className="skills-rebuilt">
      <div className="skills-switcher" role="tablist" aria-label="Skill groups">
        {skillGroups.map((group, index) => { const Icon = icons[index]; return <button key={group.title} role="tab" aria-selected={selected === index} className={selected === index ? "skill-switch active" : "skill-switch"} onClick={() => setSelected(index)}><Icon size={18}/><span>{group.title}</span><small>{String(group.items.length).padStart(2,"0")}</small></button>; })}
      </div>
      <section className="skills-display" aria-live="polite">
        <div className="skills-display-head"><div><small className="eyebrow">0{selected + 1} / SKILL SET</small><h2>{skillGroups[selected].title}</h2><p>{skillGroups[selected].description}</p></div><span className="skills-count">{String(skillGroups[selected].items.length).padStart(2,"0")}<small>SKILLS</small></span></div>
        <div className="skills-cloud">{skillGroups[selected].items.map((item, index) => <span key={item} style={{"--skill-index": index} as React.CSSProperties}>{item}</span>)}</div>
      </section>
    </div>
    <section className="section skills-proof"><div className="section-head"><div><small className="eyebrow">PROJECT CONNECTION</small><h2>Skills in real work.</h2></div><Database className="section-symbol" /></div><div className="evidence">{projects.filter((p) => p.status !== "Planned").map((p) => <div key={p.slug}><b>{p.title}</b><span>{p.stack.slice(0, 4).join(" · ")}</span><small>{p.status}</small></div>)}</div></section>
  </div>;
}

function Experience() {
  return <div className="content-width interior"><PageHeading index="04" eyebrow="EXPERIENCE" title="Professional experience" accent="and the learning journey." description="Work history is presented accurately and separately from technical project experience." />
    <div className="timeline">{experience.map((item, i) => <article key={item.role} className="timeline-card"><span className="timeline-icon"><BriefcaseBusiness size={18} /></span><div className="timeline-content"><div className="timeline-top"><small className="eyebrow">{item.type} / 0{i + 1}</small><small>{item.period}</small></div><h2>{item.role}</h2><h3>{item.organisation}</h3><p>{item.description}</p><ul>{item.highlights.map((h) => <li key={h}>{h}</li>)}</ul></div></article>)}</div>
    <div className="note-box">This section reflects genuine employment information. It does not imply professional AI/ML engineering experience.</div>
  </div>;
}

function Contact() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [preparedEmail, setPreparedEmail] = useState("");

  const prepareEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailSubject = subject.trim() || "Portfolio enquiry";
    const body = [
      "Hello Bharath,",
      "",
      message.trim(),
      "",
      "Name: " + name.trim(),
      "Email: " + senderEmail.trim(),
      organisation.trim() ? "Organisation: " + organisation.trim() : ""
    ].filter(Boolean).join("\n");
    setPreparedEmail("mailto:" + profile.email + "?subject=" + encodeURIComponent(emailSubject) + "&body=" + encodeURIComponent(body));
  };

  return <div className="content-width interior"><PageHeading index="05" eyebrow="CONTACT" title="Good work starts" accent="with a conversation." description="For suitable internships, early-career opportunities, technical collaboration and project discussions." />
    <div className="contact-grid"><section className="contact-main"><small className="eyebrow">GET IN TOUCH</small><h2>Let's talk about<br />what you're building.</h2><p>Complete the short form to prepare an email in your own mail application.</p>
      <form className="contact-form" onSubmit={prepareEmail}>
        <label className="contact-field"><span>Your name</span><input name="name" autoComplete="name" value={name} onChange={(event) => { setName(event.target.value); setPreparedEmail(""); }} required /></label>
        <label className="contact-field"><span>Your email</span><input name="email" type="email" autoComplete="email" value={senderEmail} onChange={(event) => { setSenderEmail(event.target.value); setPreparedEmail(""); }} required /></label>
        <label className="contact-field"><span>Organisation <small>Optional</small></span><input aria-label="Organisation (optional)" name="organisation" autoComplete="organization" value={organisation} onChange={(event) => { setOrganisation(event.target.value); setPreparedEmail(""); }} /></label>
        <label className="contact-field"><span>Subject</span><input name="subject" value={subject} onChange={(event) => { setSubject(event.target.value); setPreparedEmail(""); }} placeholder="Internship, role or project discussion" /></label>
        <label className="contact-field"><span>Message</span><textarea name="message" value={message} onChange={(event) => { setMessage(event.target.value); setPreparedEmail(""); }} rows={5} required placeholder="Share a little context about your enquiry." /></label>
        <button className="button-primary" type="submit"><Mail size={15} />Prepare email <ArrowUpRight size={14} /></button>
        {preparedEmail && <div className="prepared-email" role="status"><p>Email draft prepared. It has not been sent.</p><a className="button-outline" href={preparedEmail}>Open your email app <ArrowUpRight size={14} /></a></div>}
      </form>
      <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={17} />GitHub <ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={17} />LinkedIn <ArrowUpRight size={13} /></a></div>
    </section>
    <section className="contact-side"><span><MessageCircle size={21} /></span><small className="eyebrow">A GOOD FIRST MESSAGE</small><h3>Tell me a little about the opportunity.</h3><p>Include the role or project, the organisation and any relevant details. It helps me respond with useful context.</p><a className="text-link" href={"mailto:" + profile.email + "?subject=Opportunity%20discussion"}>Start an email <ArrowUpRight size={14} /></a><small className="privacy-inline">No backend or contact database is used. Entries stay in page memory; your email application handles the draft and sending.</small></section></div>
    <section className="section resume-section"><div><small className="eyebrow">RESUME COLLECTION</small><h2>Role-specific resumes.</h2><p>AI/ML, Software Developer and Data Analyst resume versions will be linked here after each document has been finalised and verified.</p></div><div className="resume-cards"><span>AI / ML · IN PREPARATION</span><span>SOFTWARE · IN PREPARATION</span><span>DATA ANALYST · IN PREPARATION</span></div></section>
  </div>;
}

function Lab() {
  const [repos, setRepos] = useState<Array<{ id: number; name: string; html_url: string; description: string | null; language: string | null; updated_at: string }>>([]);
  const [repoState, setRepoState] = useState("loading");
  const [epochs, setEpochs] = useState(300);
  const [rate, setRate] = useState(0.01);
  const [trained, setTrained] = useState(false);
  useEffect(() => {
    let active = true;
    const cached = sessionStorage.getItem("portfolio-public-repos");
    const cachedAt = Number(sessionStorage.getItem("portfolio-public-repos-at") || 0);
    if (cached && Date.now() - cachedAt < 600000) {
      try { setRepos(JSON.parse(cached)); setRepoState("ready"); return () => { active = false; }; } catch { sessionStorage.removeItem("portfolio-public-repos"); }
    }
    fetch("https://api.github.com/users/Bharath496/repos?sort=updated&per_page=6")
      .then((r) => { if (!r.ok) throw new Error("GitHub response " + r.status); return r.json(); })
      .then((data) => { if (!active) return; setRepos(data); setRepoState("ready"); sessionStorage.setItem("portfolio-public-repos", JSON.stringify(data)); sessionStorage.setItem("portfolio-public-repos-at", String(Date.now())); })
      .catch(() => { if (active) setRepoState("error"); });
    return () => { active = false; };
  }, []);
  const data = useMemo(() => [{x:1,y:6.4},{x:2,y:8.8},{x:3,y:11.1},{x:4,y:13.4},{x:5,y:16.2},{x:6,y:18.1},{x:7,y:21.4},{x:8,y:23.1},{x:9,y:26.2}], []);
  const model = useMemo(() => {
    let w = 0; let b = 0;
    for (let i = 0; i < epochs; i += 1) {
      let dw = 0; let db = 0;
      data.forEach((p) => { const err = w * p.x + b - p.y; dw += (2 / data.length) * err * p.x; db += (2 / data.length) * err; });
      w -= rate * dw; b -= rate * db;
    }
    const mse = data.reduce((sum, p) => sum + Math.pow(w * p.x + b - p.y, 2), 0) / data.length;
    return { w, b, mse };
  }, [data, epochs, rate]);
  const chart = data.map((p) => ({ x: 40 + p.x * 43, y: 190 - p.y * 6.2 }));
  const completed = learningMilestones.filter((m) => m.state === "Completed").length;
  return <div className="content-width interior"><PageHeading index="06" eyebrow="INTERACTIVE AI LAB" title="Explore the work." accent="Experiment with ideas." description="A technical playground with public GitHub activity and an educational machine-learning demonstration." />
    <div className="lab-metrics"><div><BrainCircuit /><b>{projects.length}</b><small>PROJECT RECORDS</small></div><div><Check /><b>{completed}</b><small>COMPLETED PROJECTS</small></div><div><Code2 /><b>{skillGroups.length}</b><small>SKILL GROUPS</small></div></div>
    <section className="section"><div className="section-head"><div><small className="eyebrow">PUBLIC PROFILE DATA / 01</small><h2>GitHub activity.</h2></div><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Open GitHub <ArrowUpRight size={14} /></a></div>
      <div className="github-panel"><div className="github-head"><Code2 /><div><b>@Bharath496</b><small>Public repositories · fetched from GitHub</small></div><span>● LIVE SOURCE</span></div>
        {repoState === "loading" && <p className="repo-message">Loading public repositories…</p>}
        {repoState === "error" && <p className="repo-message">GitHub data could not be loaded right now. The rest of the portfolio remains available. <button onClick={() => window.location.reload()}>Retry</button></p>}
        {repoState === "ready" && <div className="repo-grid">{repos.map((r) => <a href={r.html_url} target="_blank" rel="noreferrer" key={r.id}><b>{r.name}<ArrowUpRight size={13} /></b><p>{r.description || "Public repository — open GitHub for project details."}</p><small>{r.language || "Multiple files"} · Updated {new Date(r.updated_at).toLocaleDateString("en-IN")}</small></a>)}</div>}
        <small className="data-note">Public GitHub data only. Cached in this browser tab for ten minutes to reduce API requests. No credentials are stored in this site.</small>
      </div>
    </section>
    <section className="section"><div className="section-head"><div><small className="eyebrow">MODEL PLAYGROUND / 02</small><h2>Linear regression, in motion.</h2></div><Sparkles className="section-symbol" /></div>
      <div className="regression"><div className="regression-controls"><small className="eyebrow">SUPERVISED LEARNING · REGRESSION</small><h3>Fit a line to the data.</h3><p>Adjust the training settings and see how gradient descent changes model parameters to reduce prediction error.</p><div className="formula"><small>MODEL</small><b>ŷ = wx + b</b><span>weight × input + bias</span></div>
        <label>Training steps <b>{epochs}</b><input type="range" min="1" max="2000" step="25" value={epochs} onChange={(e) => { setEpochs(Number(e.target.value)); setTrained(true); }} /></label>
        <label>Learning rate <b>{rate.toFixed(3)}</b><input type="range" min="0.001" max="0.03" step="0.001" value={rate} onChange={(e) => { setRate(Number(e.target.value)); setTrained(true); }} /></label>
        <div className="regression-actions"><button className="button-primary" onClick={() => setTrained(true)}>Run training <ArrowUpRight size={14} /></button><button className="button-quiet" onClick={() => { setEpochs(300); setRate(0.01); setTrained(false); }}>Reset</button></div>
      </div><div className="regression-chart"><div className="chart-title"><span>DATASET / SAMPLE OBSERVATIONS</span><small>● Data &nbsp; — Model</small></div>
        <svg viewBox="0 0 470 230" role="img" aria-label="Sample data points and fitted linear regression model">
          {[40,83,126,169,212,255,298,341,384,427].map((x) => <line key={"v"+x} x1={x} x2={x} y1="20" y2="200" className="gridline" />)}
          {[30,70,110,150,190].map((y) => <line key={"h"+y} x1="40" x2="427" y1={y} y2={y} className="gridline" />)}
          <line x1="83" y1={190-(model.w+model.b)*6.2} x2="427" y2={190-(model.w*9+model.b)*6.2} className="fit-line" />
          {chart.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r="4.5" className="data-point" />)}
          <text x="40" y="218" className="chart-label">INPUT (x)</text><text x="11" y="15" className="chart-label">OUTPUT</text>
        </svg>
        <div className="model-stats"><div><small>WEIGHT</small><b>{model.w.toFixed(3)}</b></div><div><small>BIAS</small><b>{model.b.toFixed(3)}</b></div><div><small>MEAN SQUARED ERROR</small><b>{model.mse.toFixed(3)}</b></div></div>
        <p className="chart-note">{trained ? "Model recalculated using the selected gradient-descent settings." : "Adjust the controls to experiment with the model."} This is an in-browser teaching simulation, not a PyTorch project or a claimed portfolio achievement.</p>
      </div></div>
    </section>
    <ApiFlowLab />
    <section className="section"><div className="section-head"><div><small className="eyebrow">DEVELOPMENT TRACKER / 04</small><h2>Project milestones.</h2></div><Activity className="section-symbol" /></div><div className="milestones">{learningMilestones.map((m,i) => <div key={m.label}><small>0{i+1}</small><span><b>{m.label}</b><em>{m.area}</em></span><strong className={"milestone-" + m.state.toLowerCase().replaceAll(" ","-")}>{m.state}</strong></div>)}</div><p className="data-note">Milestones reflect the current portfolio project register. They are not time-based progress percentages.</p></section>
  </div>;
}

function NotFound() { return <div className="content-width interior"><span className="eyebrow">404 / NOT FOUND</span><h1 className="not-found-title">This page isn't in the map.</h1><p className="muted">The page may have moved, or the address may be incorrect.</p><Link to="/" className="button-primary">Return home</Link></div>; }

export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="projects" element={<Projects />} /><Route path="projects/:slug" element={<ProjectDetail />} /><Route path="skills" element={<Skills />} /><Route path="experience" element={<Experience />} /><Route path="contact" element={<Contact />} /><Route path="lab" element={<Lab />} /><Route path="*" element={<NotFound />} /></Route></Routes>;
}
