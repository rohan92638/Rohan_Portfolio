import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Portrait from "./Portrait";
import { navLinks, profile } from "../siteData";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const marker = 96;
      let current = "";
      navLinks.forEach((link) => {
        const element = document.querySelector(link.href);
        if (!element) return;
        const rect = element.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom >= marker) current = link.href;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={scrolled ? "topbar is-scrolled" : "topbar"}>
        <div className="topbar-inner">
          <div className="topbar-brand">
            <span className="traffic" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <a className="shell-title" href="#top" onClick={close}>
              rohan@engineer:~ $
            </a>
            <span className="git-pill">
              git:(<b>main</b>)
            </span>
          </div>

          <nav className="topbar-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href ? "is-active" : undefined}
                aria-current={active === link.href ? "true" : undefined}
              >
                {link.code}
              </a>
            ))}
          </nav>

          <div className="topbar-tools">
            <a className="resume-chip" href={profile.resume} download={profile.resumeName}>
              curl -O resume.pdf
            </a>
            <Portrait className="nav-avatar" />
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-nav" className={open ? "mobile-nav is-open" : "mobile-nav"} hidden={!open}>
        <nav aria-label="Mobile">
          <p className="mobile-kicker">cd ./sections</p>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close} aria-current={active === link.href ? "true" : undefined}>
                  <span>{link.code}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary" href={profile.resume} download={profile.resumeName} onClick={close}>
            $ curl -O resume.pdf
          </a>
        </nav>
      </div>
    </>
  );
}
