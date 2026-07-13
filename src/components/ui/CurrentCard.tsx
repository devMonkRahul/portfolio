import { Briefcase, GraduationCap, Users } from "lucide-react";
import type { TimelineEntry } from "@/lib/types";
import { Badge } from "./Badge";

const iconByKind = {
  work: Briefcase,
  education: GraduationCap,
  community: Users,
} as const;

const labelByKind = {
  work: "Role",
  education: "Education",
  community: "Community",
} as const;

/** A featured, always-expanded card for an ongoing role. Pairs side by side. */
export function CurrentCard({ entry }: { entry: TimelineEntry }) {
  const Icon = iconByKind[entry.kind];

  return (
    <div className="glass flex h-full flex-col rounded-xl p-5 transition-colors hover:border-accent/40">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-accent shadow-sm">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {labelByKind[entry.kind]}
          </span>
          <h4 className="font-display font-semibold leading-tight">{entry.title}</h4>
          <p className="text-sm">
            <span className="text-accent">{entry.org}</span>
            {entry.location && (
              <span className="text-muted"> · {entry.location}</span>
            )}
          </p>
        </div>
      </div>

      {/* Live "ongoing" indicator + period */}
      <div className="mt-3 flex items-center gap-2">
        <span className="relative flex h-1.5 w-1.5" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-xs text-muted">{entry.period}</span>
      </div>

      {entry.points && entry.points.length > 0 ? (
        <ul className="mt-4 space-y-2">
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
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {entry.description}
        </p>
      ) : null}

      {entry.tags && entry.tags.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {entry.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      )}
    </div>
  );
}
