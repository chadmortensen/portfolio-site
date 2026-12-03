import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * The centered heading that opens a section: an optional eyebrow, a headline
 * and a short description. Anything passed as children (buttons, a graphic)
 * sits below the description.
 *
 * width  how wide the description runs before it wraps: 2xl, 3xl or 4xl
 *
 * Space below the header differs by section, so pass it as className (mb-16).
 */
export const sectionDescriptionVariants = cva("text-body text-text-secondary mx-auto", {
  variants: {
    width: {
      "2xl": "max-w-2xl",
      "3xl": "max-w-3xl",
      "4xl": "max-w-4xl",
    },
  },
  defaultVariants: { width: "3xl" },
});

type SectionHeaderProps = VariantProps<typeof sectionDescriptionVariants> & {
  title: ReactNode;
  /** id for the h2, so the section can point at it with aria-labelledby. */
  titleId?: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  className?: string;
  descriptionClassName?: string;
  children?: ReactNode;
};

export const SectionHeader = ({
  title,
  titleId,
  eyebrow,
  description,
  width,
  className,
  descriptionClassName,
  children,
}: SectionHeaderProps) => (
  <div className={cn("col-span-12 text-center", className)}>
    {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
    <h2 id={titleId} className="text-headline text-text-primary mb-6">
      {title}
    </h2>
    {description && <p className={cn(sectionDescriptionVariants({ width }), descriptionClassName)}>{description}</p>}
    {children}
  </div>
);

/** Small uppercase label above a headline. */
export const Eyebrow = ({ className, children }: { className?: string; children: ReactNode }) => (
  <p className={cn("text-caption font-medium uppercase tracking-[0.08em] text-text-secondary", className)}>{children}</p>
);
