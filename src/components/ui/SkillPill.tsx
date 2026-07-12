"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { skillColors, skillIcons } from "@/lib/icons";

export function SkillPill({ name }: { name: string }) {
  const Icon = skillIcons[name];
  const color = skillColors[name] ?? "var(--accent)";

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -3 }}
      style={{ "--brand": color } as CSSProperties}
      className="group flex items-center gap-2.5 rounded-xl border border-border bg-card/50 px-3.5 py-2.5 transition-colors hover:border-[color:var(--brand)]/50"
    >
      {Icon && (
        <Icon className="h-5 w-5 shrink-0 text-muted transition-colors duration-300 group-hover:[color:var(--brand)]" />
      )}
      <span className="text-sm font-medium text-foreground">{name}</span>
    </motion.div>
  );
}
