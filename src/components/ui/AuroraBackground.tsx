"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  className?: string;
  /** Show the faint grid overlay. */
  grid?: boolean;
}

const drift = (i: number) => ({
  x: [0, 25 * (i % 2 ? 1 : -1), -15, 0],
  y: [0, -20, 20, 0],
  scale: [1, 1.12, 0.95, 1],
});

/** Ambient violet / blue / orange gradient blobs behind a section. Decorative only. */
export function AuroraBackground({ className, grid = true }: AuroraBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {grid && (
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      )}
      <motion.div
        animate={drift(1)}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-0 h-[45vh] w-[45vh] rounded-full bg-accent/30 blur-[120px]"
      />
      <motion.div
        animate={drift(2)}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-10 h-[40vh] w-[40vh] rounded-full bg-accent-2/25 blur-[120px]"
      />
      <motion.div
        animate={drift(3)}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/3 h-[38vh] w-[38vh] rounded-full bg-accent-3/20 blur-[130px]"
      />
    </div>
  );
}
