import { useRef } from "react";
import { SquareArrowOutUpRight } from "lucide-react";
import { hasUrl, projects } from "../siteData";
import { motionEnabled } from "../motion";

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const onMove = (event) => {
    const card = cardRef.current;
    if (!card || !motionEnabled()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const bounds = card.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (px - 0.5) * 8;
    const rotateX = (0.5 - py) * 6;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
  };

  const reset = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  return (
    <article
      className="project-card reveal-item"
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div className="project-body">
        <p className="eyebrow">
          {project.number} · {project.category}
        </p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <h4>Key contributions</h4>
        <ul className="contribution-list">
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul className="chip-row" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="project-actions">
          {hasUrl(project.demo) ? (
            <a className="btn btn-secondary" href={project.demo} target="_blank" rel="noreferrer">
              <SquareArrowOutUpRight size={16} aria-hidden="true" />
              Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section section-alt" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <header className="section-heading reveal">
          {/* <p className="eyebrow">Projects</p> */}
          <h2 id="projects-heading">Projects</h2>
        </header>
        <div className="project-grid" data-reveal-group>
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
