export type Aspect = "portrait" | "landscape" | "square" | "wide" | "tall";

export type Motif =
  | "poster"
  | "logo"
  | "social"
  | "pattern"
  | "packaging"
  | "photo"
  | "type"
  | "mockup"
  | "portrait"
  | "ui"
  | "video"
  | "motion";

/** Generated placeholder artwork. Replace with a real `src` image when available. */
export interface ArtSpec {
  motif: Motif;
  text?: string;
  sub?: string;
  seed?: number;
  /** [background, foreground, accent, accent 2]. Inherited from the project palette when omitted. */
  colors?: string[];
}

export interface ProjectImage {
  alt: string;
  aspect: Aspect;
  caption?: string;
  /** Path to a real image (e.g. "/projects/fieldnote/cover.jpg"). Takes priority over `art`. */
  src?: string;
  art?: ArtSpec;
}

export type Block =
  | { type: "full"; image: ProjectImage }
  | { type: "pair"; images: ProjectImage[] }
  | { type: "trio"; images: ProjectImage[] }
  | { type: "compare"; before: ProjectImage; after: ProjectImage; beforeLabel: string; afterLabel: string };

export interface ProcessStep {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  categoryId: string;
  type: string;
  demo: boolean;
  featured: boolean;
  palette: string[];
  summary: string;
  role: string;
  deliverables: string[];
  tools: string[];
  /** Optional link to the full video (YouTube, Vimeo, Behance…) for video and motion projects. */
  videoUrl?: string;
  overview: string;
  objective: string;
  concept: string;
  process: ProcessStep[];
  cover: ProjectImage;
  blocks: Block[];
}

export interface Category {
  id: string;
  label: string;
  short: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface Site {
  name: string;
  role: string;
  tagline: string;
  intro: string;
  availability: string;
  location: string;
  email: string;
  cv: { url: string; fileName: string };
  social: SocialLink[];
  about: {
    statement: string;
    bio: string[];
    education: { school: string; program: string; period: string };
    interests: string[];
    objective: string;
  };
  skills: string[];
  software: { code: string; name: string }[];
}
