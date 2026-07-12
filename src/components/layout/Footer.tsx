import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navLinks, profile, socials } from "@/lib/data";
import { socialIcons } from "@/lib/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-accent/10 via-accent-2/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col items-center gap-6 text-center">
          <Link href="/#home" className="font-display text-2xl font-bold">
            Rahul<span className="text-accent">.</span>
          </Link>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={`/${l.href}`}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-3">
            {socials.map((s) => {
              const Icon = socialIcons[s.name];
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.name === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                </a>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-1 pt-4 text-sm text-muted">
            <p>Built with Next.js &amp; Tailwind CSS.</p>
            <p>
              © {year} {profile.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <Link
        href="/#home"
        aria-label="Back to top"
        className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/60 text-foreground backdrop-blur transition-colors hover:border-accent/50 hover:text-accent"
      >
        <ArrowUp className="h-5 w-5" />
      </Link>
    </footer>
  );
}
