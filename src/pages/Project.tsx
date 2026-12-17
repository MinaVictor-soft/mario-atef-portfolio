import { useState } from "react";
import { getCategory, getProject, projectImages, projects, relatedProjects } from "../lib/data";
import { href, useDocumentTitle } from "../lib/router";
import { Artwork } from "../components/Artwork";
import { Lightbox } from "../components/Lightbox";
import { ProjectCard } from "../components/ProjectCard";
import { DemoTag, Icon, Reveal } from "../components/ui";
import type { Block, ProjectImage } from "../types";

export function ProjectPage({ slug }: { slug: string }) {
  const project = getProject(slug);
  const [lightbox, setLightbox] = useState<number | null>(null);
  useDocumentTitle(project ? `${project.title} — Mario Atef` : "Project not found");

  if (!project) {
    return (
      <section className="wrap not-found">
        <h1 className="page-title">Project not found</h1>
        <a className="btn btn--solid" href={href("/work")}>
          Back to all work <Icon name="arrow" />
        </a>
      </section>
    );
  }

  const category = getCategory(project.categoryId);
  const images = projectImages(project);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const split = ["portrait", "tall", "square"].includes(project.cover.aspect);

  let n = 1;
  const figure = (image: ProjectImage, at: number) => (
    <figure className="fig">
      <button type="button" className="fig__btn" onClick={() => setLightbox(at)} aria-label={`View ${image.alt} full size`}>
        <Artwork image={image} />
        <span className="fig__zoom" aria-hidden="true">
          <Icon name="up" size={16} />
        </span>
      </button>
      {image.caption && <figcaption className="mono">{image.caption}</figcaption>}
    </figure>
  );

  const renderBlock = (block: Block, key: number) => {
    switch (block.type) {
      case "full":
        return (
          <Reveal key={key} className="blk blk--full">
            {figure(block.image, n++)}
          </Reveal>
        );
      case "pair":
        return (
          <Reveal key={key} className="blk blk--pair">
            {block.images.map((img) => <div key={img.alt}>{figure(img, n++)}</div>)}
          </Reveal>
        );
      case "trio":
        return (
          <Reveal key={key} className="blk blk--trio">
            {block.images.map((img) => <div key={img.alt}>{figure(img, n++)}</div>)}
          </Reveal>
        );
      case "compare": {
        const a = n++;
        const b = n++;
        return (
          <Reveal key={key} className="blk blk--compare">
            <div>
              <span className="compare__label mono">{block.beforeLabel}</span>
              {figure(block.before, a)}
            </div>
            <div>
              <span className="compare__label compare__label--after mono">{block.afterLabel}</span>
              {figure(block.after, b)}
            </div>
          </Reveal>
        );
      }
    }
  };

  const meta: [string, string][] = [
    ["Category", category?.label ?? ""],
    ["Project type", project.type.split(" · ")[0]],
    ["Role", project.role],
    ["Tools", project.tools.join(", ")],
  ];

  return (
    <article className="project">
      <div className="wrap">
        <a className="back mono" href={href("/work")}>
          <Icon name="left" size={16} /> All work
        </a>

        <header className={`project-hero ${split ? "project-hero--split" : ""}`}>
          <div className="project-hero__text">
            <p className="eyebrow">
              {category?.label} {project.demo && <DemoTag>Demo project</DemoTag>}
            </p>
            <h1 className="project-title">{project.title}</h1>
            <p className="project-summary">{project.summary}</p>
            <dl className="meta">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {project.videoUrl && (
              <a className="btn btn--solid" href={project.videoUrl} target="_blank" rel="noreferrer noopener">
                Watch the video <Icon name="up" />
              </a>
            )}
          </div>
          <div className="project-hero__cover">{figure(project.cover, 0)}</div>
        </header>

        <section className="story">
          <Reveal className="story__col">
            <h2 className="mini-title mono">01 — Overview</h2>
            <p className="body-lg">{project.overview}</p>
          </Reveal>
          <Reveal className="story__col" delay={100}>
            <h2 className="mini-title mono">02 — Design objective</h2>
            <p className="body-lg">{project.objective}</p>
          </Reveal>
        </section>

        <Reveal className="concept">
          <h2 className="mini-title mono">03 — Creative concept</h2>
          <p className="concept__text">{project.concept}</p>
        </Reveal>

        {project.process.length > 0 && (
          <section className="process">
            <h2 className="mini-title mono">04 — Design process</h2>
            <ol className="process__list">
              {project.process.map((s, i) => (
                <Reveal key={s.title} delay={i * 90}>
                  <li>
                    <span className="process__n">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </section>
        )}

        <section className="gallery">
          <h2 className="mini-title mono">05 — Final artwork & applications</h2>
          {project.blocks.map(renderBlock)}
        </section>

        <section className="details">
          <Reveal>
            <h2 className="mini-title mono">Deliverables</h2>
            <ul className="tags">
              {project.deliverables.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mini-title mono">Tools used</h2>
            <ul className="tags">
              {project.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Reveal>
        </section>
      </div>

      <a className="next" href={href(`/work/${next.slug}`)}>
        <span className="mono">Next project</span>
        <span className="next__title">
          {next.title} <Icon name="arrow" size={40} />
        </span>
      </a>

      <section className="wrap related">
        <h2 className="mini-title mono">Related work</h2>
        <div className="related__grid">
          {relatedProjects(project).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      {lightbox !== null && <Lightbox images={images} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} />}
    </article>
  );
}
