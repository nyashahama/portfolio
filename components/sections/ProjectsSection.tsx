import Image from "next/image";
import OrderRailVisual from "@/components/OrderRailVisual";
import SystemsTraceVisual from "@/components/SystemsTraceVisual";
import { PORTFOLIO, type Project } from "@/lib/data";

function ProjectVisual({ project }: { project: Project }) {
  if (project.slug === "orderrail") {
    return (
      <div className="project-visual project-visual-orderrail">
        <OrderRailVisual />
        <span className="project-media-caption">ORDERRAIL / REVIEW QUEUE · ILLUSTRATION</span>
      </div>
    );
  }

  if (!project.image) return null;
  return (
    <div className="project-visual project-visual-strata">
      <div className="project-screen">
        <div className="project-screen-top" aria-hidden="true"><span /><span /><span /><em>{project.image.caption}</em></div>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(max-width: 900px) 100vw, 58vw"
        />
      </div>
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.live && <a className="action-text" href={project.live} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
      {project.site && <a className="action-text" href={project.site} target="_blank" rel="noopener noreferrer">Website ↗</a>}
      {project.github
        ? <a className="action-text" href={project.github} target="_blank" rel="noopener noreferrer">Source ↗</a>
        : <span className="action-note">Private source · walkthrough on request</span>}
    </>
  );
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
  return (
    <article className={index % 2 === 1 ? "project-feature is-reversed" : "project-feature"}>
      <div className="project-art"><ProjectVisual project={project} /></div>
      <div className="project-story">
        <div className="project-story-top"><span>{project.id} / FEATURED PRODUCT</span><span>{project.status.toUpperCase()}</span></div>
        <h3>{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>
        <ul className="project-points">
          {project.highlights.slice(0, 2).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-tech">{project.tech.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-actions">
          <a className="action-primary" href={"/work/" + project.slug}>Explore case study <span aria-hidden="true">↗</span></a>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function SystemsFeature({ project }: { project: Project }) {
  return (
    <article className="systems-feature" aria-labelledby="systems-project-title">
      <SystemsTraceVisual />
      <div className="project-story systems-story">
        <div className="project-story-top"><span>{project.id} / SYSTEMS PROJECT</span><span>{project.status.toUpperCase()}</span></div>
        <h3 id="systems-project-title">{project.name}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-description">{project.description}</p>
        <ul className="project-points">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-tech">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-actions">
          <a className="action-primary" href={"/work/" + project.slug}>Inspect the case <span aria-hidden="true">↗</span></a>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

const SUPPORTING = ["clinicpulse", "stratahq", "ecommerce-search-backend"];

export default function ProjectsSection() {
  const products = PORTFOLIO.projects.filter((project) => project.featured && project.slug !== "tx-proof");
  const txProof = PORTFOLIO.projects.find((project) => project.slug === "tx-proof");
  const supporting = PORTFOLIO.projects.filter((project) => SUPPORTING.includes(project.slug));
  return (
    <section id="projects" className="work-section" aria-labelledby="projects-title">
      <div className="section-intro">
        <p className="eyebrow">01 / SELECTED WORK</p>
        <div className="section-intro-row">
          <h2 id="projects-title">Work that<br /><em>goes deeper.</em></h2>
          <p>Three products I own end to end, one failure-testing system, and the engineering decisions you can inspect behind them.</p>
        </div>
      </div>
      {products.map((project, index) => <ProjectFeature key={project.slug} project={project} index={index} />)}
      {txProof && <SystemsFeature project={txProof} />}
      <div className="supporting-work" aria-labelledby="supporting-title">
        <p className="eyebrow" id="supporting-title">SUPPORTING WORK</p>
        <div className="supporting-grid">
          {supporting.map((project) => (
            <article key={project.slug} className="supporting-card">
              <p className="supporting-meta">{project.id} / {project.status.toUpperCase()}</p>
              <h3>{project.name}</h3>
              <p className="supporting-tagline">{project.tagline}</p>
              <div className="project-tech">{project.tech.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
              <div className="project-actions">
                <a className="action-text" href={"/work/" + project.slug}>Case study ↗</a>
                {project.live && <a className="action-text" href={project.live} target="_blank" rel="noopener noreferrer">Demo ↗</a>}
                {project.github && <a className="action-text" href={project.github} target="_blank" rel="noopener noreferrer">Source ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
