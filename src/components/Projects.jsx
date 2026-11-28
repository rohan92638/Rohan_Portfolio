import SectionHeader from "./SectionHeader";
import ProjectVisual from "./ProjectVisual";
import { hasUrl, projects } from "../siteData";

function ProjectCard({ project }) {
  const github = hasUrl(project.github);
  const demo = hasUrl(project.demo);

  return (
    <article className="project-card reveal-item">
      <header className="project-bar">
        <div>
          <span className={`service service-${project.visual}`}>{project.service}</span>
          <h3>{project.title}</h3>
        </div>
      </header>
      <div className="project-grid">
        <div className="project-copy">
          <ul className="chip-row" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.description ? <p>{project.description}</p> : null}
          {project.contributions?.length ? (
            <ul className="diff-list">
              {project.contributions.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">+</span>
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {github || demo ? (
            <div className="project-actions">
              {github ? (
                <a className="btn btn-secondary" href={project.github} target="_blank" rel="noreferrer">
                  [GitHub]
                </a>
              ) : null}
              {demo ? (
                <a className="btn btn-secondary" href={project.demo} target="_blank" rel="noreferrer">
                  [Live Demo]
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
        <ProjectVisual kind={project.visual} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="band" id="projects" aria-labelledby="projects-heading">
      <div className="wrap stack">
        <SectionHeader
          command="docker compose ps"
          index="04"
          label="FEATURED PROJECTS"
          meta={`${projects.length} SERVICES`}
        />
        <h2 id="projects-heading" className="sr-only">
          Featured Projects
        </h2>
        <div className="project-list" data-reveal-group>
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
