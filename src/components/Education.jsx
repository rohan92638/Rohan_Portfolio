import { GraduationCap } from "lucide-react";
import { education } from "../siteData";

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <header className="section-heading reveal">
          {/* <p className="eyebrow">Education</p> */}
          <h2 id="education-heading">Education</h2>
        </header>

        <article className="edu-card">
          <div className="edu-main">
            <span className="icon-wrap" aria-hidden="true">
              <GraduationCap size={20} />
            </span>
            <div>
              <p className="period">{education.period}</p>
              <h3>{education.degree}</h3>
              <p className="edu-school">{education.school}</p>
            </div>
          </div>
          <p className="cgpa">
            <span>CGPA</span>
            {education.cgpa}
          </p>
        </article>
      </div>
    </section>
  );
}
