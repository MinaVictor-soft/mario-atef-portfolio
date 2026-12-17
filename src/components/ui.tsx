import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "../lib/data";

const PATHS: Record<string, string> = {
  arrow: "M4 12h16m-6-6 6 6-6 6",
  up: "M7 17 17 7M8 7h9v9",
  down: "M12 4v12m-6-6 6 6 6-6M5 20h14",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  copy: "M9 9h10v10H9zM5 15V5h10",
  check: "m5 12 5 5 9-10",
  left: "m14 6-6 6 6 6",
  right: "m10 6 6 6-6 6",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  list: "M4 6h16M4 12h16M4 18h16",
};

export function Icon({ name, size = 18 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${seen ? "is-in" : ""} ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function CvButton({ variant = "ghost" }: { variant?: "solid" | "ghost" | "light" }) {
  const [note, setNote] = useState(false);
  const cls = `btn btn--${variant}`;
  if (site.cv.url) {
    return (
      <a className={cls} href={site.cv.url} download={site.cv.fileName}>
        Download CV <Icon name="down" />
      </a>
    );
  }
  return (
    <span className="cv-wrap">
      <button type="button" className={cls} onClick={() => setNote(true)}>
        Download CV <Icon name="down" />
      </button>
      {note && (
        <span className="cv-note" role="status">
          Demo: add the CV PDF to /public and set <code>cv.url</code> in site.json.
        </span>
      )}
    </span>
  );
}

export function CopyEmail({ variant = "ghost" }: { variant?: "solid" | "ghost" | "light" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <button type="button" className={`btn btn--${variant}`} onClick={copy}>
      {copied ? "Email copied" : "Copy email"} <Icon name={copied ? "check" : "copy"} />
    </button>
  );
}

export function DemoTag({ children = "Demo" }: { children?: ReactNode }) {
  return <span className="demo-tag">{children}</span>;
}

export function SectionHead({ index, title, aside }: { index: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{index}</p>
      <h2 className="section-title">{title}</h2>
      {aside && <div className="section-aside">{aside}</div>}
    </div>
  );
}
