import { MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="About" title="A bit about me" />

      <div className="mt-12 grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="space-y-4 leading-relaxed text-muted">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm">
            <MapPin className="h-4 w-4 text-accent" /> {profile.location}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <div className="grid grid-cols-3 gap-4 md:grid-cols-1">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass rounded-xl p-5 text-center md:text-left"
              >
                <div className="text-gradient font-display text-3xl font-bold">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
