import { navLinks, profile } from "../siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="statusline">
      <div className="statusline-inner">
        <div className="statusline-left">
          <span className="mode">
            <i aria-hidden="true" />
            NORMAL
          </span>
          <span className="sep">|</span>
          <span className="utf">UTF-8</span>
          <span className="sep wide">|</span>
          <nav aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.code}
              </a>
            ))}
          </nav>
        </div>
        <div className="statusline-right">
          <a href="#top">top</a>
          <span>
            © {year} {profile.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
