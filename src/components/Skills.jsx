import SectionHeader from "./SectionHeader";
import { skillGroups } from "../siteData";

export default function Skills() {
  return (
    <section className="band" id="skills" aria-labelledby="skills-heading">
      <div className="wrap stack">
        <SectionHeader
          command="ls -la"
          file="./skills_matrix"
          index="02"
          label="TECHNICAL SKILLS"
          meta={`${skillGroups.length} DIRECTORIES`}
        />
        <h2 id="skills-heading" className="sr-only">
          Technical Skills
        </h2>
        <div className="skill-grid" data-reveal-group>
          {skillGroups.map((group) => (
            <article className={`skill-card reveal-item tone-${group.tone}${group.span ? ` is-${group.span}` : ""}`} key={group.id}>
              <header>
                <span>drwxr-xr-x /{group.title}</span>
                <span>
                  {group.items.length} {group.items.length === 1 ? "item" : "items"}
                </span>
              </header>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
