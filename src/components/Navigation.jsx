import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navLinks, profile } from "../siteData";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const marker = 140;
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
      if (window.innerWidth >= 1080) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={scrolled ? "nav is-scrolled" : "nav"}>
        <div className="nav-inner">
          <a className="logo" href="#top" onClick={close}>
            Rohan Kumar<span></span>
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            <ul className="nav-pill">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={active === link.href ? "is-active" : undefined}
                    aria-current={active === link.href ? "true" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <p className="availability">
              <i aria-hidden="true" />
              Available for Work
            </p>
            <a className="btn btn-primary" href={profile.resume} download>
              <Download size={16} aria-hidden="true" />
              Resume
            </a>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={open ? "mobile-nav is-open" : "mobile-nav"}
        aria-hidden={open ? undefined : true}
      >
        <nav aria-label="Mobile">
          <p className="availability">
            <i aria-hidden="true" />
            Available for Work
          </p>
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{link.label}</strong>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary mobile-resume" href={profile.resume} download onClick={close}>
            <Download size={16} aria-hidden="true" />
            Download Resume
          </a>
        </nav>
      </div>
    </>
  );
}
