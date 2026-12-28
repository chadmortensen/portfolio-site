import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TextCardProps {
  title: string;
  /** One level below the heading above the cards. */
  headingLevel?: 3 | 4;
  /** A sentence or two, or paragraphs and a short list. */
  children: ReactNode;
}

/** A light blue card with a headline and text below, for one idea in a set such as a principle or a lesson. */
export const TextCard = ({ title, headingLevel = 3, children }: TextCardProps) => {
  const Heading = `h${headingLevel}` as "h3" | "h4";
  return (
    <div className="rounded-xl bg-surface-accent p-6">
      <Heading className="mb-2 text-xl font-medium text-text-primary">{title}</Heading>
      <div className="space-y-3 text-case-study-body leading-relaxed text-text-secondary [&_li::marker]:text-text-secondary [&_li]:text-text-secondary">
        {typeof children === "string" ? <p>{children}</p> : children}
      </div>
    </div>
  );
};

export interface TextCardGridProps {
  /** Cards per row on desktop. Three for short text, two when the cards hold lists. */
  columns?: 2 | 3;
  children: ReactNode;
}

/** Lays TextCards out in rows of equal height: two across on tablets, one on phones. */
export const TextCardGrid = ({ columns = 3, children }: TextCardGridProps) => (
  <div className={cn("grid gap-4 md:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>{children}</div>
);
