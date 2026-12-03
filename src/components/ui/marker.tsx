import { useId, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn marker swipe. Replaces the flat 3px rule under big titles.
 * Fills with currentColor, so set the color with a text-* class.
 */
export const MarkerStroke = ({ className }: { className?: string }) => {
  const filterId = `marker-rough-${useId().replace(/:/g, "")}`;
  return (
    <svg
      className={cn("marker-stroke", className)}
      viewBox="0 0 120 14"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <filter id={filterId} x="-2%" y="-40%" width="104%" height="180%">
        <feTurbulence type="fractalNoise" baseFrequency="0.08 0.7" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="1.4" />
      </filter>
      <path
        filter={`url(#${filterId})`}
        fill="currentColor"
        d="M3.2 3.1 C 28 2.5, 58 3.2, 88 2.7 C 102 2.5, 111 2.9, 117.4 2.6 C 118.6 4, 119.3 5.6, 118.8 7.2 C 119.2 8.8, 118.4 10.3, 117.1 11.4 C 98 11.9, 70 11.2, 44 11.6 C 24 11.9, 11 11.3, 2.3 11.6 C 1.1 10.2, 0.7 8.6, 1.2 7 C 1 5.4, 1.9 4, 3.2 3.1 Z"
      />
    </svg>
  );
};

type Accent = "blue" | "teal" | "orange" | "aqua";

/**
 * Handwritten aside above a section title, with a little arrow pointing down at it.
 * Same Permanent Marker hand as the hero print's weather caption.
 */
export const MarginNote = ({ children, accent, className }: { children: React.ReactNode; accent: Accent; className?: string }) => (
  <p className={cn("margin-note", className)} style={{ "--note-accent": `var(--accent-${accent})` } as CSSProperties}>
    <svg viewBox="0 0 32 30" aria-hidden="true" focusable="false">
      <path d="M30 4 C 18 2, 6 8, 4 24 M 1 17 L 4 25 L 10 19" />
    </svg>
    {children}
  </p>
);
