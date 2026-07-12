"use client";

import { motion } from "motion/react";
import { socials } from "@/lib/data";
import { socialIcons } from "@/lib/icons";

export function SocialRail() {
  return (
    <motion.aside
      aria-label="Social links"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex"
    >
      {socials.map((s) => {
        const Icon = socialIcons[s.name];
        return (
          <a
            key={s.name}
            href={s.href}
            target={s.name === "Email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.label}
            className="text-muted transition-all hover:-translate-y-0.5 hover:text-accent"
          >
            {Icon && <Icon className="h-5 w-5" />}
          </a>
        );
      })}
      <span className="mt-1 h-24 w-px bg-gradient-to-b from-border to-transparent" />
    </motion.aside>
  );
}
