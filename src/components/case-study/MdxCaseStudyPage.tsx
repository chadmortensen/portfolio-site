import { MarkerStroke } from "@/components/ui/marker";
import type { ComponentType, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ExecutiveSummary } from "./ExecutiveSummary";
import { ArticleSummary, ArticleSummaryPart } from "./ArticleSummary";
import { cn } from "@/lib/utils";
import {
  CaseStudyImage as CaseStudyImageView,
  CaseStudyTable as CaseStudyTableView,
} from "./SectionLibrary";
import { CaseStudyShell } from "./CaseStudyPage";
import { TeamSeatsDiagram } from "./TeamSeatsDiagram";
import { AiNativeRoadmap } from "./AiNativeRoadmap";
import { DesignProcessLoop, MetricsLadder, PrinciplesGrid, ProcessComparison, SystemToCodeDiagram, WeeklyRhythm } from "./AiNativeVisuals";
import { AgentFile, BriefComparison, ContextFiles, FeedbackPath, TeamAndAgents, TrustLanes } from "./LeadingAgentsVisuals";
import type { CaseStudyModule, CaseStudySectionLayout } from "./types";

type MdxComponents = Record<string, ComponentType<Record<string, unknown>>>;

type MdxContentComponent = ComponentType<{
  components?: MdxComponents;
}>;

type MdxCaseStudyPageProps = {
  title: string;
  subtitle?: string;
  note?: ReactNode;
  Content: MdxContentComponent;
};

type CaseStudySectionProps = {
  title: string;
  subheader?: string;
  image?: string;
  imageAlt?: string;
  layout?: CaseStudySectionLayout;
  children: ReactNode;
};

type CaseStudyColumnsProps = {
  layout?: CaseStudySectionLayout;
  children: ReactNode;
};

type CaseStudyColumnProps = {
  side: "full" | "left" | "right";
  children: ReactNode;
};

type CaseStudyImageProps = {
  src: string;
  alt: string;
  heightPercent?: string;
  /** Image width as a percent of its column, centered. */
  widthPercent?: string | number;
  /** Light border and soft shadow, for screenshots and diagrams. */
  screenshot?: boolean;
  /** Dark mode only: a paper mat behind a light image that isn't tagged as a screenshot. */
  mat?: boolean;
  /** "phone" wraps the image in a phone bezel instead of the plain outline. */
  frame?: "phone";
};

type CaseStudyQuoteProps = {
  title?: string;
  variant?: "default" | "feature" | "subtle";
  children: ReactNode;
};

type CaseStudyTableProps = {
  title?: string;
  headers: string[];
  rows: string[][];
  boldColumns?: number[];
};

const SectionHeader = ({ title, subheader }: Pick<CaseStudySectionProps, "title" | "subheader">) => (
  <header className="mb-8">
    <h2 className="text-headline text-text-primary font-light">{title}</h2>
    {subheader && <p className="text-xl text-text-secondary font-light mt-3 mb-5">{subheader}</p>}
    <MarkerStroke className="mt-5 h-[0.3rem] w-56 max-w-full text-accent-blue" />
  </header>
);

const CaseStudySection = ({
  title,
  subheader,
  image,
  imageAlt,
  children,
}: CaseStudySectionProps) => (
  <article className="border-b border-swiss-light pb-24 last:border-b-0 last:pb-0">
    <SectionHeader title={title} subheader={subheader} />
    {image ? (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <CaseStudyImage src={image} alt={imageAlt || title} />
        <div className="case-study-mdx-content prose prose-slate max-w-none text-case-study-body text-text-secondary leading-relaxed">
          {children}
        </div>
      </div>
    ) : (
      <div className="space-y-8">{children}</div>
    )}
  </article>
);

const CaseStudyColumns = ({ layout = "split", children }: CaseStudyColumnsProps) => (
  <div
    className={cn(
      "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start",
      layout === "stacked" && "lg:grid-cols-1",
      layout === "split-reverse" && "[&>[data-column=left]]:lg:order-2 [&>[data-column=right]]:lg:order-1",
    )}
    data-layout={layout}
  >
    {children}
  </div>
);

const CaseStudyColumn = ({ side, children }: CaseStudyColumnProps) => (
  <div
    className={cn(
      "case-study-mdx-content prose prose-slate max-w-none space-y-6 text-case-study-body text-text-secondary leading-relaxed",
      side === "full" && "lg:col-span-2",
    )}
    data-column={side}
  >
    {children}
  </div>
);

const CaseStudyImage = ({ src, alt, heightPercent, widthPercent, screenshot, mat, frame }: CaseStudyImageProps) => (
  <CaseStudyImageView
    module={{
      type: "image",
      content: { src, alt, heightPercent, widthPercent, screenshot, mat, frame },
    }}
  />
);

type CaseStudyLinkProps = {
  to: string;
  children: ReactNode;
};

/** A pill-shaped call to action that links into the site, such as a live product. */
const CaseStudyLink = ({ to, children }: CaseStudyLinkProps) => (
  <div className="not-prose my-8">
    <Link to={to} className="case-study-cta">
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  </div>
);

type CaseStudyVideoProps = {
  src: string;
  poster?: string;
  alt: string;
};

/** A short screen recording that plays silently on a loop, styled like the case study screenshots. */
const CaseStudyVideo = ({ src, poster, alt }: CaseStudyVideoProps) => {
  const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <video
      className="case-study-screenshot not-prose block w-full"
      src={src}
      poster={poster}
      aria-label={alt}
      autoPlay={!reduceMotion}
      controls={reduceMotion}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
};

type CaseStudyPhotoStackProps = {
  photo: string;
  photoAlt: string;
  phone: string;
  phoneAlt: string;
};

/** A photo tilted right with a phone mock-up overlapping its lower left, tilted left. */
const CaseStudyPhotoStack = ({ photo, photoAlt, phone, phoneAlt }: CaseStudyPhotoStackProps) => (
  <div className="case-study-photo-stack not-prose">
    <div className="case-study-photo-stack-photo">
      <CaseStudyImage src={photo} alt={photoAlt} screenshot />
    </div>
    <div className="case-study-photo-stack-phone">
      <CaseStudyImage src={phone} alt={phoneAlt} frame="phone" />
    </div>
  </div>
);

const CaseStudyQuote = ({ title, variant = "default", children }: CaseStudyQuoteProps) => (
  <div
    role="note"
    className={cn(
      "case-study-quote not-prose bg-surface-secondary p-4 text-text-secondary",
      variant === "feature" && "border-l-4 border-accent-blue p-6 md:p-8",
    )}
  >
    {title && <h3 className="mt-0 mb-2 text-[1.1rem] leading-[1.3] text-text-primary font-medium">{title}</h3>}
    <div className="case-study-mdx-content prose prose-slate max-w-none italic">{children}</div>
  </div>
);

type CaseStudyCalloutProps = {
  children: ReactNode;
};

/**
 * A lightly tinted block that sets firsthand experience or personal reflection apart from
 * the rest of the page. Uses the surface accent token, so it holds up in light and dark mode.
 */
const CaseStudyCallout = ({ children }: CaseStudyCalloutProps) => (
  <div className="case-study-callout space-y-6">{children}</div>
);

const CaseStudyTable = ({ title, headers, rows, boldColumns }: CaseStudyTableProps) => {
  const module: CaseStudyModule = {
    type: "table",
    content: { title, headers, rows, boldColumns },
  };

  return <CaseStudyTableView module={module} />;
};

const mdxComponents = {
  ExecutiveSummary,
  ArticleSummary,
  ArticleSummaryPart,
  CaseStudyCallout,
  CaseStudySection,
  CaseStudyColumns,
  CaseStudyColumn,
  CaseStudyImage,
  CaseStudyPhotoStack,
  CaseStudyVideo,
  CaseStudyLink,
  CaseStudyQuote,
  CaseStudyTable,
  TeamSeatsDiagram,
  AiNativeRoadmap,
  ProcessComparison,
  WeeklyRhythm,
  PrinciplesGrid,
  SystemToCodeDiagram,
  MetricsLadder,
  DesignProcessLoop,
  AgentFile,
  TeamAndAgents,
  BriefComparison,
  ContextFiles,
  TrustLanes,
  FeedbackPath,
} as unknown as MdxComponents;

export const MdxCaseStudyPage = ({ title, subtitle, note, Content }: MdxCaseStudyPageProps) => (
  <CaseStudyShell title={title} subtitle={subtitle} note={note}>
    <Content components={mdxComponents} />
  </CaseStudyShell>
);
