import { useEffect, useState } from "react";
import { ChevronDown, Download, Github, Linkedin, Mail } from "lucide-react";
import Portrait from "./Portrait";
import { gsap, motionEnabled } from "../motion";
import { hero, profile, terminal } from "../siteData";

export default function Hero() {
  const [reduced] = useState(() => !motionEnabled());
  const [step, setStep] = useState(() => (motionEnabled() ? 0 : terminal.lines.length));

  useEffect(() => {
    if (reduced || step >= terminal.lines.length) return undefined;
    const delay = terminal.lines[step].kind === "cmd" ? 380 : 240;
    const timer = window.setTimeout(() => setStep((value) => value + 1), delay);
    return () => window.clearTimeout(timer);
  }, [reduced, step]);

  useEffect(() => {
    if (!motionEnabled()) return undefined;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.1)
        .from(".hero-visual", { y: 24, opacity: 0, duration: 0.8 }, 0.25);
    });
    return () => ctx.revert();
  }, []);

  const visible = terminal.lines.slice(0, step);

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-gridlines" aria-hidden="true" />
      <div className="hero-scan" aria-hidden="true" />
      <div className="hero-glow hero-glow-blue" aria-hidden="true" />
      <div className="hero-glow hero-glow-green" aria-hidden="true" />
      <div className="hero-shapes" aria-hidden="true">
        <span className="shape shape-ring" />
        <span className="shape shape-square" />
        <span className="shape shape-dot" />
        <span className="shape shape-line" />
        <span className="shape shape-line-vertical" />
      </div>

      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h2 id="hero-heading">
            Rohan <span>Kumar</span>
          </h2>
          <p className="hero-role">{profile.role}</p>
          <p className="lede">{hero.summary}</p>
          <ul className="badge-row" aria-label="Technologies">
            {hero.badges.map((badge) => (
              <li key={badge}>{badge}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn btn-secondary" href={profile.resume} download>
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>
          <ul className="social-row" aria-label="Profiles">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.emailHref}>
                <Mail size={16} aria-hidden="true" />
                Email
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <Portrait />
          <div className="terminal" aria-label="Developer terminal">
            <div className="terminal-bar">
              <span className="terminal-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>{terminal.prompt}</span>
              <span>bash</span>
            </div>
            <div className="terminal-body">
              {visible.map((line, index) => {
                if (line.kind === "chips") {
                  return (
                    <ul className="terminal-chips" key={`chips-${index}`}>
                      {terminal.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }

                return (
                  <p key={`${line.text}-${index}`} className={line.kind === "cmd" ? "is-cmd" : line.tone === "ai" ? "is-ai" : "is-out"}>
                    {line.text}
                    {index === visible.length - 1 && step < terminal.lines.length ? (
                      <span className="caret" aria-hidden="true" />
                    ) : null}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about">
        Scroll
        <ChevronDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
