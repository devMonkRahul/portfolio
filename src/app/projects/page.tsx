import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";
import { ProjectGrid } from "@/components/ui/ProjectGrid";
import { Footer } from "@/components/layout/Footer";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { AuroraBackground } from "@/components/ui/AuroraBackground";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A full list of Rahul Pal's projects across AI/ML, full-stack web, developer tools, and Web3.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/rahul.png"
              alt="Rahul Pal logo"
              width={36}
              height={36}
              className="h-9 w-9"
            />
            <span className="hidden font-display text-lg font-semibold sm:block">
              Rahul<span className="text-accent">.</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden px-6 pb-24 pt-32">
        <AuroraBackground />
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Portfolio
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              All Projects
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Everything from AI/ML experiments and full-stack apps to developer
              tools and Web3.
            </p>
          </div>

          <div className="mt-12">
            <ProjectGrid projects={projects} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
