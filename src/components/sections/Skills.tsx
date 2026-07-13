"use client";

import { motion } from "motion/react";
import { skillGroups } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillPill } from "../ui/SkillPill";
import { Reveal } from "../ui/Reveal";

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tech I work with"
          subtitle="A toolkit spanning AI/ML, full-stack web development, and everything in between."
        />

        <div className="mt-14 space-y-10">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.04}>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                <h3 className="w-44 shrink-0 font-display text-lg font-semibold text-muted">
                  {group.title}
                </h3>
                <motion.div
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.05 } },
                  }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  className="flex flex-wrap gap-3"
                >
                  {group.items.map((name) => (
                    <SkillPill key={name} name={name} />
                  ))}
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
