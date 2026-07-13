"use client";

import { motion, type Variants } from "motion/react";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { socialIcons } from "@/lib/icons";
import { useTypewriter } from "@/hooks/useTypewriter";
import { AuroraBackground } from "../ui/AuroraBackground";
import { LinkButton } from "../ui/Button";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { text, reduced } = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-16"
    >
      <AuroraBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        {profile.openToWork && (
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm text-muted backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to work
          </motion.div>
        )}

        <motion.p variants={item} className="font-mono text-sm text-muted">
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-4 flex h-9 items-center justify-center font-mono text-lg text-foreground/90 sm:text-xl md:text-2xl"
        >
          <span>{text}</span>
          {!reduced && (
            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent" />
          )}
        </motion.div>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base text-muted sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-4 flex items-center gap-1.5 text-sm text-muted"
        >
          <MapPin className="h-4 w-4" /> {profile.location}
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <LinkButton href="#projects">View Projects</LinkButton>
          <LinkButton href="#contact" variant="outline">
            <Mail className="h-4 w-4" /> Get in touch
          </LinkButton>
          {profile.resumeUrl && (
            <LinkButton href={profile.resumeUrl} variant="outline" external>
              Resume
            </LinkButton>
          )}
        </motion.div>

        <motion.div variants={item} className="mt-8 flex gap-5 lg:hidden">
          {socials.map((s) => {
            const Icon = socialIcons[s.name];
            return (
              <a
                key={s.name}
                href={s.href}
                target={s.name === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-muted transition-colors hover:text-accent"
              >
                {Icon && <Icon className="h-5 w-5" />}
              </a>
            );
          })}
        </motion.div>
      </motion.div>

      <motion.a
        href="#skills"
        aria-label="Scroll to skills"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-accent"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
