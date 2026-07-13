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
  /** City / country, shown next to the org. */
  location?: string;
  /** Single-paragraph summary. Use `points` instead for resume-style bullets. */
  description?: string;
  /** Resume-style bullet points; rendered as a list when present. */
  points?: string[];
  /** Small highlight shown under the org, e.g. "CGPA: 8.85". */
  note?: string;
  tags?: string[];
  kind: "work" | "education" | "community";
  /** Ongoing right now — surfaced in the "Currently" cards, above the timeline. */
  current?: boolean;
}
