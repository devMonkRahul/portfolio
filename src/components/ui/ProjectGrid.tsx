"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project, ProjectCategory } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

const ORDER: ProjectCategory[] = ["AI/ML", "Full-Stack", "Dev Tools", "Web3"];

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return ["All", ...ORDER.filter((c) => present.has(c))] as (
      | "All"
      | ProjectCategory
    )[];
  }, [projects]);

  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const shown =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              filter === c
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-muted hover:border-accent/40 hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
