"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Briefcase, ChevronDown, GraduationCap, Users } from "lucide-react";
import type { TimelineEntry } from "@/lib/types";
import { Badge } from "./Badge";

const iconByKind = {
  work: Briefcase,
  education: GraduationCap,
  community: Users,
} as const;

export function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const Icon = iconByKind[entry.kind];

  return (
    <div className="relative pl-12">
      {/* Node on the timeline */}
      <span className="absolute left-0 top-1.5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-accent shadow-sm">
        <Icon className="h-4 w-4" />
      </span>

      <motion.div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => setPinned((p) => !p)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setPinned((p) => !p);
          }
        }}
        className="glass cursor-pointer rounded-xl p-5 transition-colors hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display font-semibold">{entry.title}</h3>
            <p className="text-sm">
              <span className="text-accent">{entry.org}</span>
              {entry.location && (
                <span className="text-muted"> · {entry.location}</span>
              )}
            </p>
            {entry.note && (
              <p className="mt-0.5 font-mono text-xs text-muted">{entry.note}</p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="font-mono text-xs text-muted">{entry.period}</span>
            <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-muted">
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              {entry.points && entry.points.length > 0 ? (
                <ul className="space-y-2 pt-3">
                  {entry.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : entry.description ? (
                <p className="pt-3 text-sm leading-relaxed text-muted">
                  {entry.description}
                </p>
              ) : null}
              {entry.tags && entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {entry.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
