"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/25",
  outline: "border border-border bg-transparent text-foreground hover:bg-card",
  ghost: "bg-transparent text-foreground hover:bg-card",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

const hover = { y: -2 };
const tap = { scale: 0.97 };

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: StyleProps & HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileHover={hover}
      whileTap={tap}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  external,
  ...props
}: StyleProps & { external?: boolean } & HTMLMotionProps<"a">) {
  return (
    <motion.a
      whileHover={hover}
      whileTap={tap}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
