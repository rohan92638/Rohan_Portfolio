import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { contact, profile } from "../siteData";

function ContactRow({ icon, label, children }) {
  return (
    <div className="contact-row">
      <span className="icon-wrap" aria-hidden="true">
        {icon}
      </span>
      <div>
        <p className="eyebrow">{label}</p>
        {children}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-panel reveal">
        <div>
          <h1 className="eyebrow">Contact</h1>
          <h2 id="contact-heading">{contact.heading}</h2>
          <p className="lede">{contact.text}</p>
        </div>
        <div className="contact-list">
          <ContactRow icon={<Mail size={18} />} label="Email">
            <a href="mailto:rohangupta.motihari@gmail.com">{profile.email}</a>
          </ContactRow>
          <ContactRow icon={<Phone size={18} />} label="Phone">
            <a href={profile.phoneHref}>{profile.phone}</a>
          </ContactRow>
          <ContactRow icon={<Github size={18} />} label="GitHub">
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.github}
            </a>
          </ContactRow>
          <ContactRow icon={<Linkedin size={18} />} label="LinkedIn">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {profile.linkedin}
            </a>
          </ContactRow>
        </div>
      </div>
    </section>
  );
}
