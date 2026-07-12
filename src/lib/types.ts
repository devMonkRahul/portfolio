export type ProjectCategory = "AI/ML" | "Full-Stack" | "Dev Tools" | "Web3";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  github?: string;
  githubBackend?: string;
  demo?: string;
  npm?: string;
  stars?: number;
  /** Short badge shown on the card, e.g. "Live demo" or "npm · 5★". */
  highlight?: string;
  featured?: boolean;
  /** Optional screenshot to drop in later; falls back to a gradient header. */
  image?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Social {
  /** Key into the icon registry (GitHub | LinkedIn | X | Email). */
  name: string;
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  description: string;
  tags?: string[];
  kind: "work" | "education";
}
