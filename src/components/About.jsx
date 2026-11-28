import SectionHeader from "./SectionHeader";
import portrait from "../../image/Images.png";
import { about, daemons } from "../siteData";

export default function About() {
  return (
    <section className="band" id="about" aria-labelledby="about-heading">
      <div className="wrap stack">
        <SectionHeader
          command="cat"
          file="./about_me.md"
          index="01"
          label="ABOUT ME"
          meta="STATE: PERSISTED // ENCODING: UTF-8"
        />
        <div className="panel reveal">
          <h2 id="about-heading" className="sr-only">
            About Me
          </h2>
          <div className="about-intro">
            <div className="about-copy">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <figure className="about-portrait">
              <figcaption>BUFFER // PORTRAIT</figcaption>
              <img src={portrait} alt="Portrait of Rohan Kumar" />
            </figure>
          </div>
          <div className="rule" />
          <p className="daemon-kicker">SYSTEM_PROCESSES: ENGINEERING DOMAINS ({daemons.length} RUNNING)</p>
          <div className="daemon-grid" data-reveal-group>
            {daemons.map((daemon) => (
              <article className={`daemon reveal-item tone-${daemon.tone}${daemon.wide ? " is-wide" : ""}`} key={daemon.id}>
                <h3>{daemon.name}</h3>
                <p>{daemon.text}</p>
                <p className="daemon-status">
                  <span>STATUS:</span> ACTIVE
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
