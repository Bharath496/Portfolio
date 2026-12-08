import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Github, Layers3, Route, ShieldCheck } from "lucide-react";
import { projects } from "../content";
import { projectCaseStudies } from "../projectCaseStudies";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const study = slug ? projectCaseStudies[slug] : undefined;

  if (!project || !study) {
    return (
      <div className="content-width interior not-found">
        <span className="eyebrow">PROJECT / NOT FOUND</span>
        <h1 className="not-found-title">This case study isn't available.</h1>
        <p className="muted">The project may have moved, or its details may not have been added yet.</p>
        <Link to="/projects" className="button-primary"><ArrowLeft size={15} /> Back to projects</Link>
      </div>
    );
  }

  return (
    <div className="content-width interior case-study-page">
      <Link to="/projects" className="back-link"><ArrowLeft size={15} /> All projects</Link>
      <div className="case-study-hero">
        <div className="case-study-title">
          <span className="eyebrow">PROJECT CASE STUDY / {project.category.toUpperCase()}</span>
          <h1>{project.title}<br /><span className="gradient-text">{project.category}</span></h1>
          <p>{study.context}</p>
          <div className="case-study-actions">
            {project.demo && <a className="button-primary" href={project.demo} target="_blank" rel="noreferrer">Open live demo <ExternalLink size={15} /></a>}
            {project.github && <a className="button-outline" href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Source repository</a>}
          </div>
        </div>
        <div className="case-study-preview">
          {project.image ? <img src={project.image} alt={project.title + " project preview"} /> : <div className="project-placeholder"><span>{project.title.slice(0, 2).toUpperCase()}</span>{project.category}</div>}
          <span className={"status status-" + project.status.toLowerCase().replaceAll(" ", "-")}><i /> {project.status}</span>
        </div>
      </div>

      <div className="case-meta">
        <div><small>PROJECT STATUS</small><strong>{project.status}</strong></div>
        <div><small>PROJECT TYPE</small><strong>{project.category}</strong></div>
        <div><small>TECHNOLOGIES</small><strong>{project.stack.length} recorded</strong></div>
      </div>

      <section className="case-section">
        <div className="case-section-heading"><span className="case-number">01</span><div><small className="eyebrow">CONTEXT & OBJECTIVE</small><h2>What this project sets out to do.</h2></div></div>
        <div className="case-copy-grid"><p>{study.context}</p><div><small className="eyebrow">OBJECTIVE</small><p>{study.objective}</p></div></div>
      </section>

      <section className="case-section">
        <div className="case-section-heading"><span className="case-number">02</span><div><small className="eyebrow">TECHNICAL FLOW</small><h2>Architecture at a glance.</h2></div></div>
        <div className="architecture-flow">
          {study.architecture.map((step, index) => (
            <div className="architecture-step" key={step}>
              <span className="architecture-index">{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
              {index !== study.architecture.length - 1 && <span className="architecture-connector" aria-hidden="true">↓</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="case-section">
        <div className="case-section-heading"><span className="case-number">03</span><div><small className="eyebrow">IMPLEMENTATION</small><h2>The recorded technical approach.</h2></div></div>
        <div className="case-list-grid">
          {study.implementation.map((item) => <div className="case-list-item" key={item}><CheckCircle2 size={17} /><p>{item}</p></div>)}
        </div>
        <div className="case-stack"><small className="eyebrow">TECHNOLOGY STACK</small><div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
      </section>

      <section className="case-section">
        <div className="case-section-heading"><span className="case-number">04</span><div><small className="eyebrow">EVIDENCE</small><h2>What can be inspected.</h2></div></div>
        <div className="case-list-grid">
          {study.evidence.map((item) => <div className="case-list-item" key={item}><Layers3 size={17} /><p>{item}</p></div>)}
        </div>
      </section>

      <section className="case-section case-boundaries">
        <div className="case-section-heading"><span className="case-number"><ShieldCheck size={18} /></span><div><small className="eyebrow">SCOPE & TRANSPARENCY</small><h2>What this page does not claim.</h2></div></div>
        <div className="case-list-grid">
          {study.boundaries.map((item) => <div className="case-list-item" key={item}><ShieldCheck size={17} /><p>{item}</p></div>)}
        </div>
      </section>

      <section className="case-section">
        <div className="case-section-heading"><span className="case-number">05</span><div><small className="eyebrow">LEARNING OUTCOMES</small><h2>What the work demonstrates.</h2></div></div>
        <div className="case-list-grid">
          {study.learning.map((item) => <div className="case-list-item" key={item}><Route size={17} /><p>{item}</p></div>)}
        </div>
      </section>

      <div className="case-footer">
        <div><small className="eyebrow">CONTINUE EXPLORING</small><h2>Explore another project.</h2></div>
        <Link to="/projects" className="button-outline">Back to all projects <ArrowUpRight size={15} /></Link>
      </div>
    </div>
  );
}
