import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * A case study teaser: image, company label, title, summary and a link.
 * Built for the homepage carousel (it is an <article> slide), styled by the
 * .case-study-slide rules in src/index.css: the lift and shadow on hover and
 * the paper mat around the image.
 */
export type CaseStudyCardProps = {
  route: string;
  title: string;
  summary: string;
  image: string;
  /** Shown above the title in the accent color. Leave empty for non-company work. */
  company?: string;
  linkLabel?: string;
  /** Carousel position, read out as "2 of 5". */
  position?: { index: number; total: number };
  /** CSS object-position for the cropped image, e.g. "60% 50%" to keep a screenshot's subject in view. */
  imageObjectPosition?: string;
  /** Zoom into the image (1 = no zoom), anchored at imageObjectPosition. */
  imageZoom?: number;
};

export const CaseStudyCard = ({ route, title, summary, image, company, linkLabel = "View Case Study", position, imageObjectPosition, imageZoom }: CaseStudyCardProps) => {
  const name = company || "Leadership";
  return (
    <article
      className="case-study-slide"
      aria-roledescription={position ? "slide" : undefined}
      aria-label={position ? `${position.index + 1} of ${position.total}: ${name}` : undefined}
    >
      <Link to={route} data-track-label={`Case study card image: ${name}`} className="case-study-slide-image" tabIndex={-1} aria-hidden="true" draggable={false}>
        <img src={image} alt={`${company || "Design leadership"} case study`} className="case-study-card-image" style={imageObjectPosition || imageZoom ? { objectPosition: imageObjectPosition, transform: imageZoom ? `scale(${imageZoom})` : undefined, transformOrigin: imageObjectPosition } : undefined} draggable={false} loading="lazy" />
      </Link>
      <div className="case-study-slide-copy">
        {company && <p className="text-case-study-label text-accent-blue font-medium">{company}</p>}
        <h3 className="text-case-study-title text-text-primary !font-bold">{title}</h3>
        <p className="text-body text-text-secondary">{summary}</p>
        <Link to={route} data-track-label={`Case study card: ${name}`} className="case-study-slide-link text-body font-medium" aria-label={`View ${title} case study`}>
          {linkLabel}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
