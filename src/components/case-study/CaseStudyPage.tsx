import { MarkerStroke } from "@/components/ui/marker";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Separator } from "@/components/ui/separator";
import { CaseStudySectionView } from "./SectionLibrary";
import type { CaseStudyData } from "./types";

type CaseStudyShellProps = {
  title: string;
  subtitle?: string;
  /** Optional line under the subtitle, such as a link to another version of the page. */
  note?: ReactNode;
  children: ReactNode;
};

export const CaseStudyShell = ({ title, subtitle, note, children }: CaseStudyShellProps) => {
  usePageMeta(`${title} | Chad Mortensen`);

  return (
  <div className="min-h-screen bg-surface-primary">
    <Navigation />
    <header className="pb-16 pt-32 bg-surface-secondary">
      <div className="swiss-grid"><div className="col-span-12 lg:col-span-8 lg:col-start-3 text-center">
        <h1 className="text-display text-text-primary text-balance">{title}</h1>
        {subtitle && <p className="text-xl text-text-secondary mt-4 mx-auto max-w-3xl text-balance">{subtitle}</p>}
        {note && <p className="text-body text-text-secondary mt-4 mx-auto max-w-3xl text-balance">{note}</p>}
        <MarkerStroke className="mx-auto mt-8 h-[0.4rem] w-[22rem] max-w-full text-accent-blue" />
      </div></div>
    </header>
    <main id="main-content" tabIndex={-1} className="py-16"><div className="swiss-grid"><div className="col-span-12 space-y-24">
      {children}
    </div></div></main>
    <Footer />
  </div>
  );
};

export const CaseStudyPage = ({ data }: { data: CaseStudyData }) => (
  <CaseStudyShell title={data.title} subtitle={data.subtitle}>
    {data.sections.map((section, index) => <div key={`${section.title}-${index}`}><CaseStudySectionView section={section} />{index < data.sections.length - 1 && <Separator className="bg-swiss-light mt-24" />}</div>)}
  </CaseStudyShell>
);
