import type { HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * A homepage section: full-width band with the 12-column Swiss grid inside,
 * fading in as it scrolls into view.
 *
 * tone     page    the page background (most sections)
 *          subtle  the warm secondary surface, to set a band apart
 * spacing  default 96px above and below
 *          compact 64px on phones, 96px from 640px wide
 */
export const sectionVariants = cva("", {
  variants: {
    tone: {
      page: "bg-surface-primary",
      subtle: "bg-surface-secondary",
    },
    spacing: {
      default: "py-24",
      compact: "py-16 sm:py-24",
    },
  },
  defaultVariants: { tone: "page", spacing: "default" },
});

type SectionProps = VariantProps<typeof sectionVariants> & {
  id?: string;
  className?: string;
  children: ReactNode;
} & Pick<HTMLAttributes<HTMLElement>, "aria-labelledby">;

export const Section = ({ id, tone, spacing, className, children, ...rest }: SectionProps) => (
  <section id={id} className={cn(sectionVariants({ tone, spacing }), className)} {...rest}>
    <div className="swiss-grid fade-in">{children}</div>
  </section>
);
