import { useRef, useState } from "react";
import { categories, getCategory, projects, site } from "../lib/data";
import { href, useDocumentTitle } from "../lib/router";
import { Artwork } from "../components/Artwork";
import { ProjectCard } from "../components/ProjectCard";
import { DemoTag, Icon } from "../components/ui";
import type { Project } from "../types";

type View = "grid" | "index";

function IndexList({ items }: { items: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const peek = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent) => {
    const el = peek.current;
    if (el) el.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 110}px, 0)`;
  };

  return (
    <div className="index" onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <ul>
        {items.map((p, i) => (
          <li key={p.slug} style={{ ["--i" as string]: i }}>
            <a className="row" href={href(`/work/${p.slug}`)} onMouseEnter={() => setActive(p)} onFocus={() => setActive(p)} onBlur={() => setActive(null)}>
              <span className="mono row__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="row__thumb">
                <Artwork image={p.cover} />
              </span>
              <span className="row__title">{p.title}</span>
              <span className="mono row__cat">{getCategory(p.categoryId)?.short}</span>
              <span className="row__type">{p.type.split(" · ")[0]}</span>
              <span className="row__go">
                <Icon name="up" size={22} />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div ref={peek} className={`peek ${active ? "is-on" : ""}`} aria-hidden="true">
        {active && <Artwork image={active.cover} />}
      </div>
    </div>
  );
}

export function Work() {
  useDocumentTitle(`Work — ${site.name}`);
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState<View>("grid");

  const shown = filter === "all" ? projects : projects.filter((p) => p.categoryId === filter);
  const counts = (id: string) => projects.filter((p) => p.categoryId === id).length;

  return (
    <section className="wrap work">
      <header className="page-head">
        <p className="eyebrow">Portfolio</p>
        <h1 className="page-title">
          All <em>work</em>
          <sup className="mono">({String(projects.length).padStart(2, "0")})</sup>
        </h1>
        <p className="page-lede">
          A selection of projects across brand identity, social media, UI/UX, video and motion. <DemoTag>Demo projects</DemoTag>
        </p>
      </header>

      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter projects by category">
          <button type="button" className="chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            All <span className="mono">{projects.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.short} <span className="mono">{counts(c.id)}</span>
            </button>
          ))}
        </div>
        <div className="view-toggle" role="group" aria-label="Layout">
          <button type="button" className="icon-btn" aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => setView("grid")}>
            <Icon name="grid" />
          </button>
          <button type="button" className="icon-btn" aria-pressed={view === "index"} aria-label="Index view" onClick={() => setView("index")}>
            <Icon name="list" />
          </button>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <div key={`${filter}-${view}`} className="results">
        {view === "grid" ? (
          <div className="masonry">
            {shown.map((p, i) => (
              <div key={p.slug} className="masonry__item" style={{ ["--i" as string]: i }}>
                <ProjectCard project={p} index={projects.indexOf(p)} />
              </div>
            ))}
          </div>
        ) : (
          <IndexList items={shown} />
        )}
      </div>
    </section>
  );
}
