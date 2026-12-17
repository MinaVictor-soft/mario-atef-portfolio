import { href } from "../lib/router";
import { getCategory } from "../lib/data";
import type { Project } from "../types";
import { Artwork } from "./Artwork";
import { DemoTag, Icon } from "./ui";

export function ProjectCard({ project, index, className = "" }: { project: Project; index?: number; className?: string }) {
  const category = getCategory(project.categoryId);
  return (
    <a className={`card ${className}`.trim()} href={href(`/work/${project.slug}`)}>
      <div className="card__media">
        <Artwork image={project.cover} />
        <span className="card__cta">
          View case study <Icon name="up" size={16} />
        </span>
      </div>
      <div className="card__meta">
        {index !== undefined && <span className="mono card__index">{String(index + 1).padStart(2, "0")}</span>}
        <div className="card__text">
          <h3 className="card__title">{project.title}</h3>
          <p className="card__cat mono">
            {category?.short} <DemoTag />
          </p>
        </div>
      </div>
    </a>
  );
}
