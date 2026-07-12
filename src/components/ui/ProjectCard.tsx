"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Blocks, Brain, ExternalLink, Layers, Star, Terminal } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SiNpm } from "react-icons/si";
import type { LucideIcon } from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/types";
import { Badge } from "./Badge";

const categoryGradient: Record<ProjectCategory, string> = {
  "AI/ML": "from-violet-500/30 via-fuchsia-500/15 to-transparent",
  "Full-Stack": "from-blue-500/30 via-cyan-500/15 to-transparent",
  "Dev Tools": "from-orange-500/30 via-amber-500/15 to-transparent",
  Web3: "from-emerald-500/30 via-teal-500/15 to-transparent",
};

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  "AI/ML": Brain,
  "Full-Stack": Layers,
  "Dev Tools": Terminal,
  Web3: Blocks,
};

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
    >
      {children}
    </a>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const Icon = categoryIcon[project.category];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-sm"
    >
      {/* Header */}
      <div
        className={`relative h-32 overflow-hidden bg-gradient-to-br ${categoryGradient[project.category]}`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
          />
        ) : (
          <Icon
            className="absolute -bottom-4 -right-3 h-28 w-28 text-foreground/[0.07] transition-transform duration-500 group-hover:scale-110"
            strokeWidth={1.25}
          />
        )}
        <div className="absolute left-3 top-3">
          <Badge className="border-transparent bg-background/70 text-foreground backdrop-blur">
            {project.category}
          </Badge>
        </div>
        {project.highlight && (
          <div className="absolute right-3 top-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/90 px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
              {project.stars ? <Star className="h-3 w-3" /> : null}
              {project.highlight}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-4 border-t border-border/60 pt-3">
          {project.github && (
            <IconLink href={project.github} label={`${project.title} on GitHub`}>
              <FaGithub className="h-4 w-4" /> Code
            </IconLink>
          )}
          {project.githubBackend && (
            <IconLink
              href={project.githubBackend}
              label={`${project.title} backend on GitHub`}
            >
              <FaGithub className="h-4 w-4" /> API
            </IconLink>
          )}
          {project.demo && (
            <IconLink href={project.demo} label={`${project.title} live demo`}>
              <ExternalLink className="h-4 w-4" /> Live
            </IconLink>
          )}
          {project.npm && (
            <IconLink href={project.npm} label={`${project.title} on npm`}>
              <SiNpm className="h-4 w-4" /> npm
            </IconLink>
          )}
        </div>
      </div>
    </motion.article>
  );
}
