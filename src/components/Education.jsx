import SectionHeader from "./SectionHeader";
import { education } from "../siteData";

export default function Education() {
  const width = `${(Number(education.cgpa) / Number(education.scale)) * 100}%`;

  return (
    <section className="band" id="education" aria-labelledby="education-heading">
      <div className="wrap stack">
        <SectionHeader
          command="cat /proc/cpuinfo"
          args="| grep"
          file='"education"'
          index="05"
          label="EDUCATION"
          meta="STATUS: VERIFIED CREDENTIAL"
        />
        <article className="panel edu-panel reveal">
          <div>
            <p className="edu-kicker">SPECIFICATION_TYPE: ACADEMIC_QUALIFICATION</p>
            <h2 id="education-heading">{education.degree}</h2>
            <p className="edu-dept">Department: {education.department}</p>
            <p className="edu-school">{education.school}</p>
            <p className="edu-period">{education.period}</p>
          </div>
          <div className="cgpa-block">
            <span>CUMULATIVE GPA</span>
            <strong>{education.cgpa}</strong>
            <span>OUT OF {education.scale} SCALE</span>
            <div className="meter" aria-hidden="true">
              <span style={{ width }} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
