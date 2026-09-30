import { Brain, Code2, Database, Monitor, ScanEye, Server, Wrench } from "lucide-react";
import { skillGroups } from "../siteData";

const icons = {
  programming: Code2,
  backend: Server,
  frontend: Monitor,
  databases: Database,
  vision: ScanEye,
  genai: Brain,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <header className="section-heading reveal">
          {/* <p className="eyebrow">Skills</p> */}
          <h2 id="skills-heading">Technical Stack</h2>
        </header>

        <div className="skill-grid" data-reveal-group>
          {skillGroups.map((group) => {
            const Icon = icons[group.id];
            return (
              <article className="skill-card reveal-item" key={group.id}>
                <header>
                  <span className="icon-wrap" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{group.title}</h3>
                </header>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
