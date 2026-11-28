import { useEffect, useState } from "react";
import { hero, profile, terminal } from "../siteData";
import { gsap, motionEnabled } from "../motion";

export default function Hero() {
  const [reduced] = useState(() => !motionEnabled());
  const [step, setStep] = useState(() => (motionEnabled() ? 0 : terminal.lines.length));

  useEffect(() => {
    if (reduced || step >= terminal.lines.length) return undefined;
    const delay = terminal.lines[step].kind === "cmd" ? 340 : 220;
    const timer = window.setTimeout(() => setStep((value) => value + 1), delay);
    return () => window.clearTimeout(timer);
  }, [reduced, step]);

  useEffect(() => {
    if (!motionEnabled()) return undefined;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-copy > *", { y: 18, opacity: 0, duration: 0.55, stagger: 0.06 }, 0.05)
        .from(".hero-visual", { y: 16, opacity: 0, duration: 0.6 }, 0.15);
    });
    return () => ctx.revert();
  }, []);

  const visible = terminal.lines.slice(0, step);

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-glow hero-glow-green" aria-hidden="true" />
      <div className="hero-glow hero-glow-cyan" aria-hidden="true" />
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="whoami">
            <span className="tok-ai">user@rohan-sys:~$</span>
            <span>whoami</span>
            <span className="tok-dim">→</span>
            <strong>rohan_kumar</strong>
            <i className="caret" aria-hidden="true" />
          </p>
          <p className="echo-line">
            <span className="tok-ai">$</span>
            <span className="tok-cyan">echo</span>
            <span className="tok-amber">&quot;Hello World;&quot;</span>
          </p>
          <h1 id="hero-heading">{hero.headline}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-domains">
            Python Full-Stack <span>|</span> Computer Vision <span>|</span> Generative AI
          </p>
          <p className="lede">{hero.summary}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              $ ./explore_projects.sh
            </a>
            <a className="btn btn-secondary" href={profile.resume} download={profile.resumeName}>
              $ curl -O resume.pdf
            </a>
          </div>
          <p className="host-links">
            <span>HOST_LINKS:</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <b>[gh]</b> /rohan92638
            </a>
            <span className="tok-dim">/</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <b>[in]</b> /rohan-kumar
            </a>
            <span className="tok-dim">/</span>
            <a href={profile.emailHref} target="_blank" rel="noreferrer">
              <b>[mail]</b> {profile.email}
            </a>
          </p>
          <ul className="badge-row" aria-label="Technologies">
            {hero.badges.map((badge) => (
              <li key={badge}>{badge}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="terminal" aria-label="Profile terminal">
            <div className="terminal-bar">
              <span className="traffic" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>{terminal.title}</span>
              <span className="tok-ai">PROFILE</span>
            </div>
            <div className="terminal-body">
              <p className="term-cmd">
                <span className="tok-cyan">{terminal.prompt}$</span> cat ./profile
              </p>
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
                  <p
                    key={`${line.text}-${index}`}
                    className={line.kind === "cmd" ? "is-cmd" : line.tone === "ai" ? "is-ai" : "is-out"}
                  >
                    {line.text}
                    {index === visible.length - 1 && step < terminal.lines.length ? (
                      <i className="caret" aria-hidden="true" />
                    ) : null}
                  </p>
                );
              })}
              <p className="term-foot">
                <span>session: local profile</span>
                <span className="tok-ai">not live telemetry</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
