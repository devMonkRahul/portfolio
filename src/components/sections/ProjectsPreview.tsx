import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectGrid } from "../ui/ProjectGrid";

export function ProjectsPreview() {
  return (
    <section id="projects" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of my favourite work across AI/ML, full-stack, and developer tools."
        />

        <div className="mt-10">
          <ProjectGrid projects={featuredProjects} />
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
