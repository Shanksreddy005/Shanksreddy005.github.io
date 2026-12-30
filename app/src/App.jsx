import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, Github, Globe, Linkedin, Mail, Menu, X } from "lucide-react";
import "@/App.css";

const resumeUrl = "/assets/resume.pdf";
const querymindUrl = "https://querymind.in/";
const githubUrl = "https://github.com/Shanksreddy005";
const linkedinUrl = "https://www.linkedin.com/in/shashank-reddy-147227260/";

const projects = [
  { number: "01", name: "QueryMind", type: "Browser-based agentic analytics", description: "Natural-language questions become validated SQL, interactive charts, and evidence-based summaries — with DuckDB-WASM executing locally in the browser.", tags: ["React", "TypeScript", "DuckDB-WASM", "LLM"], href: querymindUrl, repo: "https://github.com/Shanksreddy005/query_prod", featured: true },
  { number: "02", name: "AutoLead AI", type: "AI-powered lead automation", description: "An applied AI system exploring lead qualification and intelligent workflow automation through structured model outputs.", tags: ["Python", "AI workflows", "Automation"], repo: "https://github.com/Shanksreddy005/AutoLead-AI" },
  { number: "03", name: "DataLens", type: "Analytics & visualization", description: "A data storytelling project focused on transforming analytical findings into clear, decision-ready visual narratives.", tags: ["Python", "Analytics", "Visualization"], repo: "https://github.com/Shanksreddy005/DataLens" },
  { number: "04", name: "Food Delivery Analytics", type: "SQL & business intelligence", description: "A relational analysis of food delivery operations using normalized tables, advanced SQL, segmentation, retention, and delivery performance analysis.", tags: ["SQL", "Python", "BI"], repo: "https://github.com/Shanksreddy005/food-delivery-analytics-sql" },
  { number: "05", name: "Retail Promotion Analytics", type: "ETL & experimentation", description: "A reproducible analytics platform for retail promotion cohorts, normalized transaction data, statistical testing, and executive reporting.", tags: ["Python", "SQL", "Excel"], repo: "https://github.com/Shanksreddy005/Retail-Promotion-Analytics-Platform" },
  { number: "06", name: "House Price Analytics", type: "Machine learning", description: "Feature engineering and model evaluation for house-price prediction, with cross-validation and ensemble learning documented in the project work.", tags: ["Scikit-learn", "Feature engineering", "Kaggle"], repo: "https://github.com/Shanksreddy005/house-price-analytics" },
  { number: "07", name: "Heart Disease Prediction", type: "Applied machine learning", description: "A supervised learning project exploring preprocessing, classification, model comparison, and evaluation on a healthcare dataset.", tags: ["Python", "Scikit-learn", "Classification"], repo: "https://github.com/Shanksreddy005/Heart-disease-pred" },
  { number: "08", name: "Pomodoro Tab", type: "Chrome extension", description: "A focused productivity utility that brings timed work sessions into the browser’s new-tab experience.", tags: ["JavaScript", "Chrome API", "Productivity"], repo: "https://github.com/Shanksreddy005/pomodoro" },
];

const expertise = [
  ["01", "GenAI & Agentic Engineering", "LLM integrations · Agentic workflows · Tool use · Structured outputs"],
  ["02", "AI Systems & Evaluation", "RAG · Prompt engineering · Deterministic validation · AI evaluation"],
  ["03", "Software & Backend Engineering", "Python · APIs · SQL · FastAPI · Database management"],
  ["04", "Data Engineering & Analytics", "Data processing · SQL analytics · DuckDB · Visualization"],
  ["05", "Machine Learning & Cloud", "Scikit-learn · TensorFlow · AWS · Docker · Kubernetes"],
];

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
);

function Logo() {
  return <a className="logo" href="#home" aria-label="Shashank Reddy home" data-testid="brand-logo"><span className="logo-mark">S</span><span>Shashank Reddy</span></a>;
}

function Architecture() {
  const steps = ["Dataset upload", "Semantic context", "LLM planning", "Query plan", "SQL validation", "DuckDB-WASM", "Interactive result"];
  const [active, setActive] = useState(5);
  return <div className="architecture" data-testid="querymind-architecture">
    <div className="architecture-top"><span className="mono">QUERYMIND / EXECUTION PATH</span><span className="live-dot"><i /> local-first system</span></div>
    <div className="flow-line" aria-label="QueryMind seven-step architecture">
      {steps.map((step, index) => <button key={step} className={`flow-step ${index === active ? "active" : ""}`} onClick={() => setActive(index)} data-testid={`architecture-step-${index + 1}`}><span className="step-index">0{index + 1}</span><span>{step}</span></button>)}
    </div>
    <div className="architecture-note"><div><span className="note-kicker">ACTIVE STAGE</span><strong>{steps[active]}</strong></div><p>{active < 4 ? "The model plans; deterministic checks decide what can execute." : active === 5 ? "The query runs in a DuckDB-WASM worker inside this browser." : "Results are computed locally, then rendered as inspectable evidence."}</p></div>
  </div>;
}

function ProjectCard({ project, index, onSelect }) {
  return <motion.article className={`project-card ${project.featured ? "featured" : ""}`} whileHover={{ y: -6 }} transition={{ duration: 0.3 }} data-testid={`project-card-${project.number}`}>
    <div className="project-head"><span className="mono">{project.number}</span><span className="project-type">{project.type}</span></div>
    {project.featured && <div className="querymind-visual"><div className="visual-orb" /><div className="visual-grid" /><span className="visual-label">LOCAL / VERIFIED / INSPECTABLE</span><span className="visual-sql">SELECT insight FROM your_data;</span></div>}
    <div className="project-copy"><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
    <div className="project-links"><button className="text-link" onClick={() => onSelect(project)} data-testid={`project-details-${project.number}`}>Read case study <ArrowUpRight size={15} /></button>{project.repo && <a className="icon-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`} data-testid={`project-github-${project.number}`}><Github size={16} /></a>}{project.href && <a className="icon-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.name} live site`} data-testid={`project-live-${project.number}`}><ArrowUpRight size={16} /></a>}</div>
  </motion.article>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => { const lenis = new Lenis({ duration: 1.2, smoothWheel: true }); let frame; const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); }; frame = requestAnimationFrame(raf); return () => { cancelAnimationFrame(frame); lenis.destroy(); }; }, []);
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell" id="home">
    <nav className="nav-wrap" data-testid="main-navigation"><Logo /><div className={`nav-links ${menuOpen ? "open" : ""}`}><a href="#about" onClick={closeMenu} data-testid="nav-about">About</a><a href="#work" onClick={closeMenu} data-testid="nav-projects">Projects</a><a href="#expertise" onClick={closeMenu} data-testid="nav-expertise">Expertise</a><a href={resumeUrl} target="_blank" rel="noreferrer" onClick={closeMenu} data-testid="nav-resume">Resume <ArrowUpRight size={14} /></a></div><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} data-testid="mobile-menu-toggle">{menuOpen ? <X /> : <Menu />}</button></nav>

    <main>
      <section className="hero" ref={heroRef}><div className="hero-grid" /><div className="hero-content"><div className="eyebrow reveal-delay">SOFTWARE ENGINEER / GENAI & AGENTIC SYSTEMS</div><h1><span className="masked-line">Building AI systems</span><span className="masked-line accent-line">that reason, act,</span><span className="masked-line">and prove themselves.</span></h1><div className="hero-bottom"><p className="hero-intro">I build AI-first products and agentic workflows that connect language models to real tools, real data, and reliable software — with evaluation and deterministic guardrails built in.</p><div className="hero-actions"><a className="button button-dark" href="#work" data-testid="hero-view-projects">View AI projects <ArrowUpRight size={16} /></a><a className="button button-outline" href={resumeUrl} target="_blank" rel="noreferrer" data-testid="hero-download-resume">Download resume <ArrowUpRight size={16} /></a></div></div><div className="hero-meta"><span>Hyderabad, India</span><span className="available"><i /> Open to GenAI engineering roles</span><span className="hero-social"><a href={githubUrl} target="_blank" rel="noreferrer" data-testid="hero-github"><Github size={17} /></a><a href={linkedinUrl} target="_blank" rel="noreferrer" data-testid="hero-linkedin"><Linkedin size={17} /></a></span></div></div><motion.div className="hero-orbit" style={{ y: heroY }} aria-hidden="true"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-core">S<span>/</span></div><div className="orbit-caption mono">01 — AGENTIC INTELLIGENCE</div></motion.div></section>

      <div className="marquee" aria-label="Areas of focus"><div className="marquee-track">GENAI ENGINEERING <b>✳</b> AGENTIC SYSTEMS <b>✳</b> RAG & EVALUATION <b>✳</b> TOOL-USING WORKFLOWS <b>✳</b> RELIABLE AI PRODUCTS <b>✳</b> GENAI ENGINEERING <b>✳</b> AGENTIC SYSTEMS <b>✳</b></div></div>

      <section className="section architecture-section"><Reveal className="section-heading"><div className="section-number">01 / AI SYSTEMS</div><div><h2>Where the guess ends,<br /><em>the proof begins.</em></h2><p><a className="inline-link" href={querymindUrl} target="_blank" rel="noreferrer" data-testid="querymind-inline-link">QueryMind</a> is my clearest example of AI-first engineering: an agentic analytics system where the model plans, but software validates and executes.</p></div></Reveal><Reveal delay={0.1}><Architecture /></Reveal><p className="caption">A local-first path from a question to an answer you can inspect. Dataset rows stay in the browser; the provider proposes, validation governs, and DuckDB executes.</p><a className="text-link architecture-cta" href={querymindUrl} target="_blank" rel="noreferrer" data-testid="architecture-live-link">Open querymind.in <ArrowUpRight size={15} /></a></section>

      <section className="section work-section" id="work"><Reveal className="section-heading"><div className="section-number">02 / AI-FIRST WORK</div><div><h2>Built to be<br /><em>looked inside.</em></h2><p>GenAI products, agentic workflows, and the data systems that make them useful, testable, and trustworthy.</p></div></Reveal><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} onSelect={setSelected} />)}</div></section>

      <section className="section expertise-section" id="expertise"><Reveal className="section-heading"><div className="section-number">03 / WHAT I WORK ON</div><div><h2>From data to<br /><em>intelligent systems.</em></h2><p>The disciplines I bring together to make software useful, explainable, and dependable.</p></div></Reveal><div className="expertise-list">{expertise.map(([num, title, text]) => <Reveal key={title} className="expertise-row"><span className="mono">{num}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight size={20} /></Reveal>)}</div></section>

      <section className="dark-section"><Reveal className="philosophy"><div className="section-number">04 / AI ENGINEERING PHILOSOPHY</div><h2>Building is easy.<br /><span>Proving AI works</span><br />is engineering.</h2><p>Agentic systems need more than a clever prompt. I care about evaluation, traceable tool use, deterministic validation, privacy-aware data paths, and reliable behavior when the model is uncertain.</p><div className="philosophy-specs"><span>EVAL / OBSERVE</span><span>GROUND / VERIFY</span><span>SHIP / MAINTAIN</span></div></Reveal></section>

      <section className="section about-section" id="about"><Reveal className="about-grid"><div className="section-number">05 / ABOUT ME</div><div><h2>Engineer the<br /><em>interesting parts.</em></h2><p>I graduated in 2026 with a Computer Science engineering degree from VIT Vellore. I’m focused on building AI-first products where software development, data, and applied AI meet — from browser-native agentic systems to machine learning experiments.</p><p>My next chapter is centered on GenAI and agentic AI engineering: connecting models to tools, grounding them in real data, and building the evaluation and reliability layers that make them useful beyond a demo. I’ve also earned certifications including AWS Certified Solutions Architect — Associate, Oracle Cloud Infrastructure credentials, Google Data Analytics, and HackerRank SQL Advanced.</p><a className="text-link" href={resumeUrl} target="_blank" rel="noreferrer" data-testid="about-resume-link">Read the resume <ArrowUpRight size={15} /></a></div></Reveal></section>

      <footer className="footer-section" id="contact"><Reveal><div className="section-number">06 / CONTACT</div><h2>Let’s build something<br /><em>meaningful.</em></h2><div className="footer-links"><a href="mailto:shanksreddy005@gmail.com" data-testid="contact-email"><Mail size={16} /> shanksreddy005@gmail.com</a><a href={linkedinUrl} target="_blank" rel="noreferrer" data-testid="contact-linkedin"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a><a href={githubUrl} target="_blank" rel="noreferrer" data-testid="contact-github"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a><a href={querymindUrl} target="_blank" rel="noreferrer" data-testid="contact-querymind"><Globe size={16} /> QueryMind <ArrowUpRight size={14} /></a><a href={resumeUrl} target="_blank" rel="noreferrer" data-testid="contact-resume">Resume <ArrowUpRight size={14} /></a></div><div className="footer-bottom"><Logo /><span>© {new Date().getFullYear()} Shashank Reddy. Built with intent.</span></div></Reveal></footer>
    </main>

    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} data-testid="project-modal"><motion.div className="modal" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details" data-testid="project-modal-close"><X /></button><span className="section-number">{selected.number} / CASE STUDY</span><h2>{selected.name}</h2><p>{selected.description}</p><div className="tag-row">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{selected.href && <a className="button button-dark" href={selected.href} target="_blank" rel="noreferrer" data-testid="modal-live-link">Open live project <ArrowUpRight size={16} /></a>}{selected.repo && <a className="button button-outline" href={selected.repo} target="_blank" rel="noreferrer" data-testid="modal-repo-link">View repository <Github size={16} /></a>}</motion.div></motion.div>}</AnimatePresence>
  </div>;
}