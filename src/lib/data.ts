import siteJson from "../data/site.json";
import categoriesJson from "../data/categories.json";
import projectsJson from "../data/projects.json";
import type { Block, Category, Project, ProjectImage, Site } from "../types";

export const site = siteJson as unknown as Site;
export const categories = categoriesJson as Category[];

function withPalette(image: ProjectImage, palette: string[]): ProjectImage {
  if (!image.art || image.src) return image;
  return { ...image, art: { ...image.art, colors: image.art.colors ?? palette } };
}

function mapBlock(block: Block, palette: string[]): Block {
  switch (block.type) {
    case "full":
      return { ...block, image: withPalette(block.image, palette) };
    case "pair":
    case "trio":
      return { ...block, images: block.images.map((i) => withPalette(i, palette)) };
    case "compare":
      return { ...block, before: withPalette(block.before, palette), after: withPalette(block.after, palette) };
  }
}

export const projects: Project[] = (projectsJson as unknown as Project[]).map((p) => ({
  ...p,
  cover: withPalette(p.cover, p.palette),
  blocks: p.blocks.map((b) => mapBlock(b, p.palette)),
}));

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function relatedProjects(project: Project, count = 3): Project[] {
  const same = projects.filter((p) => p.slug !== project.slug && p.categoryId === project.categoryId);
  const others = projects.filter((p) => p.slug !== project.slug && p.categoryId !== project.categoryId);
  return [...same, ...others].slice(0, count);
}

/** Every image of a project in reading order: used by the zoom viewer. */
export function projectImages(project: Project): ProjectImage[] {
  const list: ProjectImage[] = [project.cover];
  for (const block of project.blocks) {
    if (block.type === "full") list.push(block.image);
    else if (block.type === "compare") list.push(block.before, block.after);
    else list.push(...block.images);
  }
  return list;
}
