"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const EASE = "cubic-bezier(.22, 1, .36, 1)";

/**
 * Reveals content as it scrolls into view: fades up from a soft blur
 * (same motion as the hero headline). Once visible, transform and filter
 * are cleared to `none` so the wrapper never traps fixed/sticky children.
 */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const style: React.CSSProperties = prefersReducedMotion
    ? { opacity: 1 }
    : isVisible
      ? {
          opacity: 1,
          transform: "none",
          filter: "none",
          transition: `opacity 1s ${EASE} ${delay}ms, transform 1.1s ${EASE} ${delay}ms, filter 1s ${EASE} ${delay}ms`,
        }
      : {
          opacity: 0,
          transform: "translateY(28px)",
          filter: "blur(6px)",
        };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
