import { currentRoles, pastTimeline } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";
import { TimelineItem } from "../ui/TimelineItem";
import { CurrentCard } from "../ui/CurrentCard";
import { Reveal } from "../ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Experience"
          title="My journey"
          subtitle="What I'm working on now — and the path that got me here."
        />

        {/* Currently — ongoing roles, side by side */}
        {currentRoles.length > 0 && (
          <div className="mt-14">
            <Reveal>
              <div className="mb-5 flex items-center gap-2.5">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  Currently
                </h3>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {currentRoles.map((entry, i) => (
                <Reveal key={`${entry.title}-${i}`} delay={i * 0.08}>
                  <CurrentCard entry={entry} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* Before that — the timeline */}
        {pastTimeline.length > 0 && (
          <div className="mt-14">
            <Reveal>
              <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted">
                Before that
              </h3>
            </Reveal>
            <div className="relative">
              <span
                className="absolute bottom-2 left-[17px] top-2 w-px bg-border"
                aria-hidden
              />
              <div className="space-y-6">
                {pastTimeline.map((entry, i) => (
                  <Reveal key={`${entry.title}-${i}`} delay={i * 0.08}>
                    <TimelineItem entry={entry} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
