import SectionHeader from "./SectionHeader";
import { experience, profile } from "../siteData";

export default function Experience() {
  return (
    <section className="band" id="experience" aria-labelledby="experience-heading">
      <div className="wrap stack">
        <SectionHeader
          command="git log"
          args="--stat"
          file="./experience"
          index="03"
          label="PROFESSIONAL EXPERIENCE"
          meta={`ORIGIN/MAIN • ENTRIES: ${experience.length}`}
        />
        <div className="panel reveal">
          <h2 id="experience-heading" className="sr-only">
            Professional Experience
          </h2>
          <div className="org-row">
            <p>
              <span className="org-tag">ORG</span>
              Hailiot Technologies (formerly Epsum Labs), Bhubaneswar
            </p>
            <span className="org-meta">CORP_NODE: EPSUM_LABS</span>
          </div>
          <ol className="git-log">
            {experience.map((job, index) => (
              <li className={index === 0 ? "is-head" : "is-parent"} key={`${job.role}-${job.period}`}>
                <div className="commit-meta">
                  <span>{job.period}</span>
                  <span className="period-chip">{job.company}</span>
                </div>
                <h3>{job.role}</h3>
                <p className="author">
                  Author: {profile.name} &lt;{profile.email}&gt;
                </p>
                <ul>
                  {job.responsibilities.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">+</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <ul className="chip-row" aria-label="Technologies used">
                  {job.technologies.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
