import { useEffect, useRef } from "react";
import { gsap, motionEnabled, ScrollTrigger } from "../motion";
import { experience } from "../siteData";

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || !motionEnabled()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".timeline-line", {
        scaleY: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".timeline-item", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-alt" id="experience" ref={sectionRef} aria-labelledby="experience-heading">
      <div className="container">
        <header className="section-heading reveal">
          {/* <p className="eyebrow">Experience</p> */}
          <h2 id="experience-heading">Work Experience</h2>
        </header>

        <div className="timeline">
          <span className="timeline-line" aria-hidden="true" />
          <ol>
          {experience.map((job, index) => (
            <li className={`timeline-item ${index % 2 === 0 ? "is-left" : "is-right"}`} key={job.role}>
              <span className="timeline-node" aria-hidden="true" />
              <article className="timeline-card">
                <p className="period">{job.period}</p>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <ul>
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="chip-row" aria-label="Technologies used">
                  {job.technologies.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
