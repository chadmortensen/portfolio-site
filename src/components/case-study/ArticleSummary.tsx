import type { ReactNode } from "react";

type ArticleSummaryProps = {
  /** Two or three sentences in larger type under the title, like a magazine standfirst. */
  lead: string;
  children: ReactNode;
};

type ArticleSummaryPartProps = {
  title: string;
  children: ReactNode;
};

/**
 * The summary at the top of an article-style page. It reads as an article lead rather than
 * the "At a glance" grid the case studies use.
 */
export const ArticleSummary = ({ lead, children }: ArticleSummaryProps) => (
  <section aria-labelledby="article-summary-heading" className="mb-16 border-b border-swiss-light pb-24">
    <h2 id="article-summary-heading" className="sr-only">Summary</h2>
    <p className="max-w-4xl text-2xl font-light leading-relaxed text-text-primary">{lead}</p>
    <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">{children}</div>
  </section>
);

export const ArticleSummaryPart = ({ title, children }: ArticleSummaryPartProps) => (
  <div>
    <h3 className="mb-2 text-[1.1rem] font-medium text-text-primary">{title}</h3>
    <div className="case-study-mdx-content prose prose-slate max-w-none text-[1.1rem] leading-relaxed text-text-secondary">
      {children}
    </div>
  </div>
);
