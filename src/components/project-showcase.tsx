import { lazy, Suspense, useState } from "react";
import { preload } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Braces } from "lucide-react";
import { projects, repoUrl } from "../lib/projects";
import { site } from "../lib/site";

const TumbleDeckShowcase = lazy(() => import("./tumble-deck-showcase"));
const deckHeight = "clamp(270px, 39vw, 485px)";
const cards = projects.map((project) => ({ src: project.flowImage, alt: `${project.name} system flow` }));

export function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  preload(cards[0].src, { as: "image" });

  return (
    <section id="projects" className="page-section project-section" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-label"><span /> Pinned on GitHub</div>
        <div className="section-heading">
          <div>
            <h2 id="projects-title">Selected work<span>.</span></h2>
            <p>Six projects and a look at how each one works.</p>
          </div>
          <a className="text-link" href={site.github} target="_blank" rel="noreferrer">
            GitHub profile <ArrowUpRight aria-hidden size={16} />
          </a>
        </div>

        <div className="project-grid">
          <div className="deck-panel">
            <div className="deck-top">
              <span><Braces size={16} aria-hidden /> System flow</span>
              <a className="deck-image-link" href={project.flowImage} target="_blank" rel="noreferrer"
                aria-label={`Open the full ${project.name} system-flow image`}>
                Full diagram <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
            <Suspense fallback={<div style={{ height: `calc(${deckHeight} + 49px)` }} />}>
              <TumbleDeckShowcase
                cards={cards}
                height={deckHeight}
                aspect={4 / 3}
                depth={4}
                ariaLabel="Pinned project architecture cards"
                onActiveChange={setActive}
                background="transparent"
                controls={(step) => (
                  <div className="deck-controls">
                    <button type="button" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
                    <span className="mono" aria-live="polite">
                      {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <button type="button" aria-label="Next project" onClick={() => step(1)}><ArrowRight size={18} /></button>
                  </div>
                )}
              />
            </Suspense>
            <p className="deck-note mono">Click, swipe or use the arrows to browse</p>
          </div>
          <article className="project-details" aria-labelledby="active-project-title">
            <div aria-live="polite">
              <p className="mono project-domain">{project.domain}</p>
              <h3 id="active-project-title">{project.name}</h3>
              <p className="project-summary">{project.summary}</p>
            </div>
            <ol className="flow-list" aria-label={`${project.name} system flow`}>
              {project.flow.map((stage) => (
                <li key={stage.name}><strong>{stage.name}</strong><span>{stage.detail}</span></li>
              ))}
            </ol>
            <ul className="project-stack" aria-label="Technologies">
              {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            <a className="button-solid" href={repoUrl(project)} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository on GitHub`}>
              Open repository <ArrowUpRight size={17} aria-hidden />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
