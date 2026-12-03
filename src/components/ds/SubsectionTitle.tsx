import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The light h3 that heads a block inside a section ("Background", a leadership principle). */
export const SubsectionTitle = ({ className, children }: { className?: string; children: ReactNode }) => (
  <h3 className={cn("text-title text-text-primary font-light", className)}>{children}</h3>
);
