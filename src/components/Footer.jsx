import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "../siteData";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="logo" href="#top">
            Rohan Kumar<span></span>
          </a>
          <p>{profile.role}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Quick Links</p>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Connect</p>
          <ul>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.emailHref}>Email</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <a href="#top">Back to Top</a>
      </div>
      <a className={showTop ? "to-top is-visible" : "to-top"} href="#top" aria-label="Back to top">
        <ArrowUp size={18} />
      </a>
    </footer>
  );
}
