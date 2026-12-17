import { useEffect, useState } from "react";
import { href, usePath } from "../lib/router";
import { site } from "../lib/data";
import { CvButton, Icon } from "./ui";

const LINKS = [
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (to: string) => path === to || path.startsWith(`${to}/`);

  return (
    <>
      <div className="demo-banner">
        <span className="demo-banner__dot" aria-hidden="true" />
        Prototype — all projects, copy and contact details are demonstration content, not Mario's real work.
      </div>
      <header className="header">
        <div className="header__inner">
          <a className="brand" href={href("/")} aria-label={`${site.name} — home`}>
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__name">{site.name}</span>
          </a>
          <nav className="nav" aria-label="Main">
            {LINKS.map((l) => (
              <a key={l.to} href={href(l.to)} aria-current={isActive(l.to) ? "page" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="header__actions">
            <CvButton variant="ghost" />
            <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
              <Icon name={open ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          {[{ to: "/", label: "Home" }, ...LINKS].map((l, i) => (
            <a key={l.to} href={href(l.to)} style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="mono">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <p className="mono">{site.role}</p>
          <CvButton variant="light" />
        </div>
      </div>
    </>
  );
}
