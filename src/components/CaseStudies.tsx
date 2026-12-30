import { ChevronLeft, ChevronRight } from "lucide-react";
import { CaseStudyCard, SectionHeader, SegmentedControl, sectionVariants } from "@/components/ds";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLocation } from "react-router-dom";
import { caseStudySummaries } from "./case-study/summaries";
import { CASE_STUDY_THUMBS } from "./case-study/thumbnails";

/** Pin the section and let vertical scroll move the carousel: wide and tall enough screens, motion allowed. */
const PIN_QUERY = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";


/** Articles are essays and plans; case studies walk through shipped work with outcomes. */
type CarouselItemType = "case-study" | "article";
type CarouselFilter = "all" | CarouselItemType;
type CarouselItem = {
  id: number;
  type: CarouselItemType;
  summary: string;
  title: string;
  company: string;
  image: string;
  route: string;
  linkLabel?: string;
  [detail: string]: unknown;
};

const FILTERS = [
  { value: "case-study", label: "Case studies" },
  { value: "article", label: "Articles" },
  { value: "all", label: "All" },
] as const;

const DEFAULT_FILTER: CarouselFilter = "case-study";

const idsFor = (filter: CarouselFilter) =>
  caseStudies.filter((item) => filter === "all" || item.type === filter).map((item) => item.id);

/** Settles like a physical slide: fast start, long soft landing. */
const SLIDE_EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

const caseStudies: CarouselItem[] = [
    {
    id: 4,
    summary: caseStudySummaries.leadership.card,
    title: "How I Lead and Grow High Performing Teams",
    company: "",
    duration: "Ongoing",
    teamSize: "Various",
    image: "/img/case-additional-projects.jpg?auto=format&fit=crop&w=800&q=80",
    challenge: "Here are some past examples of my influence in driving product strategy through design leadership",
    results: ["Multiple successful product launches", "Cross-functional team leadership", "Strategic planning and execution", "User research and insights"],
    route: "/work/how-i-lead",
    type: "article",
    linkLabel: "View Examples"
  },
  {
    id: 1,
    summary: caseStudySummaries.brightside.card,
    title: "Product Vision, Alignment and Coaching a Senior Designer to be a Strategic Partner",
    company: "Brightside Health",
    duration: "6 weeks",
    teamSize: "8",
    image: "/img/case-brightside.jpg?auto=format&fit=crop&w=800&q=80",
    challenge: "The Growth team needed a clear product vision to align cross-functional efforts and guide strategic decisions for scaling mental health services to underserved communities.",
    results: ["Developed comprehensive product vision for Growth initiatives", "Established clear success metrics and KPIs", "Aligned stakeholders across product, engineering, and business teams", "Created roadmap for sustainable growth strategies"],
    route: "/work/brightside-product-vision",
    type: "case-study"
  },
  {
    id: 2,
    summary: caseStudySummaries.etsy.card,
    title: "Aligning Senior Fulfillment Leadership Around a Shared Design Strategy",
    company: "Etsy",
    duration: "4 weeks",
    teamSize: "5",
    image: "/img/case-etsy.jpg?auto=format&fit=crop&w=800&q=80",
    challenge: "Teams had near term targets and roadmaps but they were missing something to help guide their decisions and align them to where the business was headed.",
    results: ["Created a product vision for Fulfillment at Etsy", "Created design principles", "Aligned team leadership around a unified goal", "Provided needed guidance to supporting teams"],
    route: "/work/etsy-fulfillment-strategy",
    type: "case-study"
  },
    {
    id: 3,
    summary: caseStudySummaries.walmart.card,
    title: "Leading a Rapid Registry Turnaround That Increased Quality Creations by 28%",
    company: "Walmart", 
    duration: "1 quarter",
    teamSize: "6 people",
    image: "/img/case-walmart.jpg?auto=format&fit=crop&w=800&q=80",
    challenge: "In 1 quarter; design, develop and launch an improved baby registry experience addressing shortcomings of the previous registry tool.",
    goals: ["Increase quality registry creations (creations that lead to a first curation action)", "Increase curation by 10%", "Increase sharing by 20%", "Increase purchase conversion by 25%", "Helping new parents with this major moment in life"],
    route: "/work/walmart-baby-registry",
    type: "case-study"
  },  
    {
    id: 5,
    summary: caseStudySummaries.chadMapped.card,
    title: "Designing and Building an Interactive Career Map with AI in 20 Hours",
    company: "Chad, mapped",
    duration: "About 20 hours",
    teamSize: "1 + AI agents",
    image: "/img/case-chad-mapped.jpg",
    challenge: "Show the depth of a career beyond what a résumé and a few case studies can hold.",
    results: ["Interactive career map with Career, Themes and 3D views", "24 published stories and practices", "Self-hosted with no database"],
    route: "/work/chad-mapped-ai-design-process",
    type: "article",
    linkLabel: "Read Article"
  },
    {
    id: 6,
    summary: caseStudySummaries.aiNative.card,
    title: "A Plan for Making a 30-Person Design Team AI-Native",
    company: "Designers to Builders",
    duration: "12 to 18 months",
    teamSize: "30 designers",
    image: "/img/case-ai-native.jpg",
    challenge: "Help a design team become AI-native and ship UI as code.",
    results: ["Six principles", "Four gated phases", "Design system connected to code", "Outcome metrics against a baseline"],
    route: "/work/ai-native-design-team-abridged",
    type: "article",
    linkLabel: "Read Article"
  },
    {
    id: 7,
    summary: caseStudySummaries.leadingAgents.card,
    title: "What Leading Teams Taught Me About Working with AI",
    company: "Leading Teams and AI",
    image: "/img/case-leading-teams.jpg",
    route: "/work/leading-teams-and-ai",
    type: "article",
    linkLabel: "Read Article"
  }];

const CaseStudies = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(() => typeof window !== "undefined" && window.matchMedia(PIN_QUERY).matches);
  /** The scrollLeft the page scroll last set, so other track scrolls (focus) can be told apart. */
  const syncedScroll = useRef<number | null>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef({ startX: 0, startScroll: 0, active: false, moved: false });
  const animationFrame = useRef<number | null>(null);
  const [filter, setFilter] = useState<CarouselFilter>(DEFAULT_FILTER);
  const [shownIds, setShownIds] = useState<number[]>(() => idsFor(DEFAULT_FILTER));
  /** Mirrors shownIds so an in-flight filter change reads the latest list. */
  const shownIdsRef = useRef(shownIds);
  /** Bumped on each filter change, so a newer change stops an older one mid-animation. */
  const filterRun = useRef(0);
  /** The pinned layout pass, so a filter change can resize the section to the new track. */
  const relayout = useRef<(() => void) | null>(null);
  const shown = caseStudies.filter((item) => shownIds.includes(item.id));

  const cancelAnimation = useCallback(() => {
    if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current);
    animationFrame.current = null;
    trackRef.current?.style.removeProperty("scroll-snap-type");
  }, []);

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanGoBack(track.scrollLeft > 2);
    setCanGoForward(track.scrollLeft < track.scrollWidth - track.clientWidth - 2);
  }, []);

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const onChange = () => setPinned(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  /** How far the page scrolls while pinned, and how far the track scrolls in that time (1:1). */
  const pinMetrics = useCallback(() => {
    const section = sectionRef.current, panel = panelRef.current, track = trackRef.current;
    if (!section || !panel || !track) return null;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    return { section, panel, track, maxScroll, sectionTop, distance: maxScroll };
  }, []);

  /** Page position that shows the track scrolled to `left`. */
  const pageYFor = useCallback((left: number) => {
    const m = pinMetrics();
    if (!m || m.maxScroll === 0) return window.scrollY;
    return m.sectionTop + (Math.min(Math.max(left, 0), m.maxScroll) / m.maxScroll) * m.distance;
  }, [pinMetrics]);

  useEffect(() => {
    const section = sectionRef.current, panel = panelRef.current, track = trackRef.current;
    if (!pinned || !section || !panel || !track) return;
    let frame: number | null = null;

    const sync = () => {
      frame = null;
      const m = pinMetrics();
      if (!m) return;
      const progress = m.distance > 0 ? Math.min(Math.max((window.scrollY - m.sectionTop) / m.distance, 0), 1) : 0;
      const left = Math.round(progress * m.maxScroll);
      syncedScroll.current = left;
      m.track.scrollLeft = left;
      updateControls();
    };
    const requestSync = () => { if (frame === null) frame = requestAnimationFrame(sync); };

    const layout = () => {
      const m = pinMetrics();
      if (!m) return;
      // Tall enough to hold the pinned panel plus the horizontal travel.
      m.section.style.height = `${m.panel.offsetHeight + m.distance}px`;
      // In the framed hero the page gradient runs behind the hero and this section. Paint the
      // slice of it that sits behind the panel when it pins, so the background holds still.
      const main = document.getElementById("main-content");
      const offset = main ? m.section.getBoundingClientRect().top - main.getBoundingClientRect().top : m.section.offsetTop;
      m.panel.style.setProperty("--case-pin-top", `${offset}px`);
      requestSync();
    };

    const observer = new ResizeObserver(layout);
    observer.observe(track);
    observer.observe(panel);
    observer.observe(document.body);
    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", layout);
    relayout.current = layout;
    layout();
    return () => {
      relayout.current = null;
      observer.disconnect();
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", layout);
      if (frame !== null) cancelAnimationFrame(frame);
      section.style.removeProperty("height");
      panel.style.removeProperty("--case-pin-top");
      syncedScroll.current = null;
    };
  }, [pinned, pinMetrics, updateControls]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => { cancelAnimation(); updateControls(); });
    observer.observe(track);
    updateControls();
    return () => { observer.disconnect(); cancelAnimation(); };
  }, [updateControls, cancelAnimation]);

  const moveTo = (index: number) => {
    const track = trackRef.current;
    if (!track || animationFrame.current !== null) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".case-study-slide"));
    const card = cards[Math.max(0, Math.min(cards.length - 1, index))];
    const inset = parseFloat(getComputedStyle(track).paddingLeft);
    const destination = Math.min(card.offsetLeft - inset, track.scrollWidth - track.clientWidth);
    if (pinned) {
      // The page scroll drives the track, so move the page.
      window.scrollTo({ top: pageYFor(destination), behavior: "smooth" });
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.scrollTo({ left: destination, behavior: "instant" });
      updateControls();
      return;
    }
    const start = track.scrollLeft;
    const startedAt = performance.now();
    // Match the reference gallery: 500ms easeInOutQuad, snapping disabled in flight.
    track.style.scrollSnapType = "none";
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / 500, 1);
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      track.scrollLeft = start + (destination - start) * eased;
      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animate);
      } else {
        animationFrame.current = null;
        track.style.removeProperty("scroll-snap-type");
        updateControls();
      }
    };
    animationFrame.current = requestAnimationFrame(animate);
  };

  const nearestIndex = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const inset = parseFloat(getComputedStyle(track).paddingLeft);
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".case-study-slide"));
    const maxScroll = track.scrollWidth - track.clientWidth;
    const distance = (card: HTMLElement) => Math.abs(Math.min(card.offsetLeft - inset, maxScroll) - track.scrollLeft);
    return cards.reduce((best, card, index) => distance(card) < distance(cards[best]) ? index : best, 0);
  };

  const finishDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setIsDragging(false);
    if (drag.current.moved) moveTo(nearestIndex());
  };

  /** The rendered slides keyed by id (they render in shownIds order). */
  const slidesById = () => {
    const els = Array.from(trackRef.current?.querySelectorAll<HTMLElement>(".case-study-slide") ?? []);
    return new Map(shownIdsRef.current.map((id, index) => [id, els[index]] as const));
  };

  /** Swap in the new card list and bring the carousel back to its first card. */
  const applyIds = (ids: number[]) => {
    flushSync(() => setShownIds(ids));
    shownIdsRef.current = ids;
    cancelAnimation();
    relayout.current?.();
    const track = trackRef.current, section = sectionRef.current;
    if (!track || !section) return;
    if (pinned) {
      // The page scroll drives the track: go back to where the pin starts (the panel holds still).
      const top = section.getBoundingClientRect().top + window.scrollY;
      syncedScroll.current = 0;
      track.scrollLeft = 0;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
    } else {
      track.style.scrollSnapType = "none";
      track.scrollLeft = 0;
      track.style.removeProperty("scroll-snap-type");
    }
    updateControls();
  };

  // "View all work" in the nav asks for every card. No animation: the page is still scrolling here.
  const location = useLocation();
  const requestedFilter = (location.state as { workFilter?: CarouselFilter } | null)?.workFilter;
  const showAll = useRef(() => {});
  showAll.current = () => {
    filterRun.current += 1; // stops a filter change that is still animating
    trackRef.current?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    setFilter("all");
    applyIds(idsFor("all"));
  };
  useEffect(() => {
    if (requestedFilter !== "all") return;
    const frame = window.requestAnimationFrame(() => showAll.current());
    return () => window.cancelAnimationFrame(frame);
  }, [location.key, requestedFilter]);

  const changeFilter = async (next: CarouselFilter) => {
    if (next === filter) return;
    setFilter(next);
    const run = ++filterRun.current;
    const track = trackRef.current;
    // Stop whatever the last change was animating; cards return to their resting state.
    track?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    const nextIds = idsFor(next);
    const current = shownIdsRef.current;
    const leaving = current.filter((id) => !nextIds.includes(id));
    const entering = nextIds.filter((id) => !current.includes(id));
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyIds(nextIds);
      return;
    }

    // 1. Cards that no longer fit the filter drop down and out.
    if (leaving.length) {
      const slides = slidesById();
      const exits = leaving.map((id, index) =>
        slides.get(id)?.animate(
          [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(2.5rem) scale(0.94)" }],
          { duration: 280, delay: index * 40, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" },
        ),
      );
      try {
        await Promise.all(exits.map((animation) => animation?.finished));
      } catch {
        return; // cancelled by a newer change
      }
      if (run !== filterRun.current) return;
    }

    // 2. The cards that stay slide over to their new places (FLIP), and new cards slide in from the right.
    const before = new Map<number, number>();
    slidesById().forEach((el, id) => { if (!leaving.includes(id)) before.set(id, el.getBoundingClientRect().left); });
    applyIds(nextIds);
    const after = slidesById();
    after.forEach((el, id) => {
      const from = before.get(id);
      if (from === undefined) return;
      const dx = from - el.getBoundingClientRect().left;
      if (Math.abs(dx) > 1) el.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 650, easing: SLIDE_EASE });
    });
    entering.forEach((id, index) => {
      after.get(id)?.animate(
        [{ opacity: 0, transform: "translateX(min(40vw, 32rem))" }, { opacity: 1, transform: "none" }],
        { duration: 700, delay: 60 + index * 80, easing: SLIDE_EASE, fill: "backwards" },
      );
    });
  };

  const filterLabel = filter === "all" ? "case studies and articles" : filter === "article" ? "articles" : "case studies";

  return <section
      ref={sectionRef}
      id="case-studies"
      data-pinned={pinned ? "true" : undefined}
      className={cn("case-study-gallery", pinned ? "case-study-gallery--pinned" : sectionVariants({ tone: "subtle", spacing: "compact" }))}
      aria-labelledby="case-studies-heading"
    >
      <div ref={panelRef} className={cn("case-study-pin", pinned && sectionVariants({ tone: "subtle" }))}>
      <div className="swiss-grid fade-in">
        <SectionHeader
          className={pinned ? "mb-6" : "mb-6 sm:mb-10"}
          titleId="case-studies-heading"
          title="Case Studies & Articles"
          description="Product challenges, leadership decisions, and measurable outcomes across the work, people, and practices I’ve helped shape."
          width="2xl"
          descriptionClassName="px-4"
        >
          <SegmentedControl
            className={pinned ? "mt-6" : "mt-8"}
            label="Show"
            options={FILTERS}
            value={filter}
            onChange={changeFilter}
            controls="case-study-track"
          />
          <p className="sr-only" aria-live="polite">{`Showing ${shown.length} ${filterLabel}`}</p>
        </SectionHeader>
      </div>
      <div
        ref={trackRef}
        id="case-study-track"
        className={cn("case-study-track", isDragging && "is-dragging", pinned && "is-pinned")}
        role="region"
        aria-roledescription="carousel"
        aria-label="Case studies and articles"
        tabIndex={0}
        onScroll={(event) => {
          const left = event.currentTarget.scrollLeft;
          if (pinned) {
            // Something other than the page scroll moved the track (a focused card scrolled into
            // view): move the page to match, which keeps the track there.
            if (syncedScroll.current !== null && Math.abs(left - syncedScroll.current) > 1) {
              syncedScroll.current = left;
              window.scrollTo({ top: pageYFor(left), behavior: "instant" });
            }
            return;
          }
          if (animationFrame.current === null) updateControls();
        }}
        onWheel={(event) => {
          // Sideways trackpad swipes move the page too while pinned.
          if (pinned) {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) window.scrollBy({ top: event.deltaX, behavior: "instant" });
            return;
          }
          cancelAnimation();
        }}
        onKeyDown={(event) => {
          drag.current.moved = false;
          if (event.target !== event.currentTarget || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault(); moveTo(nearestIndex() + (event.key === "ArrowRight" ? 1 : -1));
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault(); moveTo(event.key === "Home" ? 0 : shown.length - 1);
          }
        }}
        onPointerDown={(event) => {
          cancelAnimation();
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { startX: event.clientX, startScroll: pinned ? window.scrollY : event.currentTarget.scrollLeft, active: true, moved: false };
        }}
        onPointerMove={(event) => {
          if (!drag.current.active) return;
          const delta = event.clientX - drag.current.startX;
          if (!drag.current.moved && Math.abs(delta) < 8) return;
          drag.current.moved = true;
          setIsDragging(true);
          event.currentTarget.setPointerCapture(event.pointerId);
          if (pinned) {
            // Track and page move 1:1 while pinned.
            window.scrollTo({ top: drag.current.startScroll - delta, behavior: "instant" });
            return;
          }
          event.currentTarget.style.scrollSnapType = "none";
          event.currentTarget.scrollLeft = drag.current.startScroll - delta;
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onPointerLeave={() => { if (!drag.current.moved) drag.current.active = false; }}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (drag.current.moved) { event.preventDefault(); event.stopPropagation(); drag.current.moved = false; }
        }}
      >
        {shown.map((study, index) => (
          <CaseStudyCard
            key={study.id}
            route={study.route}
            title={study.title}
            summary={study.summary}
            image={CASE_STUDY_THUMBS[study.route]?.src ?? study.image}
            imageObjectPosition={CASE_STUDY_THUMBS[study.route]?.objectPosition}
            imageZoom={CASE_STUDY_THUMBS[study.route]?.zoom}
            company={study.company}
            showCompany={study.type === "case-study"}
            linkLabel={study.linkLabel ?? "View Case Study"}
            position={{ index, total: shown.length }}
          />
        ))}
      </div>
      <div className="case-study-gallery-controls" role="group" aria-label="Case study carousel navigation">
        <button type="button" className="case-study-gallery-arrow" aria-label="Previous card" aria-controls="case-study-track" disabled={!canGoBack} onClick={() => moveTo(nearestIndex() - 1)}><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" className="case-study-gallery-arrow" aria-label="Next card" aria-controls="case-study-track" disabled={!canGoForward} onClick={() => moveTo(nearestIndex() + 1)}><ChevronRight size={22} aria-hidden="true" /></button>
      </div>
      </div>
    </section>;
};

export default CaseStudies;
