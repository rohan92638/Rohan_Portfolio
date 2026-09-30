import { Brain, Eye, Monitor, Server } from "lucide-react";
import { about } from "../siteData";

const icons = {
  backend: Server,
  frontend: Monitor,
  vision: Eye,
  genai: Brain,
};

export default function About() {
  return (
    <section className="section section-alt" id="about" aria-labelledby="about-heading">
      <div className="container about-layout">
        <div className="about-copy-col">
          <header className="section-heading reveal">
            {/* <p className="eyebrow">About</p> */}
            <h2 id="about-heading">About Me</h2>
          </header>
          <div className="about-copy reveal">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="about-cards" data-reveal-group>
          {about.cards.map((card) => {
            const Icon = icons[card.id];
            return (
              <article className="info-card reveal-item" key={card.id}>
                <span className="icon-wrap" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
