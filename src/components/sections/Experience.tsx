import { experience } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";
import { TimelineItem } from "../ui/TimelineItem";
import { Reveal } from "../ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Experience"
          title="My journey"
          subtitle="Hover or tap any entry to see the details."
        />

        <div className="relative mt-14">
          <span
            className="absolute bottom-2 left-[17px] top-2 w-px bg-border"
            aria-hidden
          />
          <div className="space-y-6">
            {experience.map((entry, i) => (
              <Reveal key={`${entry.title}-${i}`} delay={i * 0.08}>
                <TimelineItem entry={entry} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
