"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

interface Options {
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
}

/**
 * Cycles through `words`, typing and deleting each.
 * Honors prefers-reduced-motion by showing the first word statically.
 */
export function useTypewriter(
  words: string[],
  { typeSpeed = 85, deleteSpeed = 40, pause = 1500 }: Options = {},
) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "deleting">("typing");

  useEffect(() => {
    // When reduced motion is on, the returned `text` already resolves to the
    // first word, so the effect has nothing to animate.
    if (reduced) return;
    const current = words[wordIndex % words.length] ?? "";
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (display.length < current.length) {
        timeout = setTimeout(
          () => setDisplay(current.slice(0, display.length + 1)),
          typeSpeed,
        );
      } else {
        timeout = setTimeout(() => setPhase("deleting"), pause);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(
          () => setDisplay(current.slice(0, display.length - 1)),
          deleteSpeed,
        );
      } else {
        timeout = setTimeout(() => {
          setWordIndex((i) => (i + 1) % words.length);
          setPhase("typing");
        }, 0);
      }
    }

    return () => clearTimeout(timeout);
  }, [display, phase, wordIndex, words, typeSpeed, deleteSpeed, pause, reduced]);

  return { text: reduced ? words[0] ?? "" : display, reduced: !!reduced };
}
