import { href } from "../lib/router";
import { site } from "../lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="mono">© {new Date().getFullYear()} {site.name} — {site.role}</p>
        <nav aria-label="Footer" className="footer__nav">
          <a href={href("/work")}>Work</a>
          <a href={href("/about")}>About</a>
          <a href={href("/contact")}>Contact</a>
        </nav>
        <button type="button" className="to-top mono" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
