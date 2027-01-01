import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowRight, ChevronDown, Moon, Sun } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useTheme, type Theme } from "@/hooks/use-theme";
import { navigateToSection } from "@/lib/section-navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CASE_STUDY_THUMBS, thumbStyle } from "@/components/case-study/thumbnails";

type NavItem = { href: string; label: string; sections: string[] };

// Each nav item covers one or more home page sections, in page order.
const navItems: NavItem[] = [
  { href: "#home", label: "Home", sections: ["home"] },
  { href: "#case-studies", label: "Work", sections: ["case-studies"] },
  { href: "#about", label: "About", sections: ["about", "experience", "leadership", "value"] },
  { href: "#contact", label: "Contact", sections: ["contact", "ux-tips"] },
];

const isNavHref = (href: string) => navItems.some((item) => item.href === href);

// Images match the home page case study carousel cards (CaseStudies.tsx).
// Short titles feed the mobile list. Company labels, headlines and images match the
// home page case study carousel cards (CaseStudies.tsx) and feed the desktop cards.
const workItems = [
  {
    title: "Brightside Growth Vision",
    company: "Brightside Health",
    headline: "Product Vision, Alignment and Coaching a Senior Designer to be a Strategic Partner",
    type: "case-study",
    route: "/work/brightside-product-vision",
    image: "/img/case-brightside.jpg",
  },
  {
    title: "Etsy Fulfillment Vision",
    company: "Etsy",
    headline: "Aligning Senior Fulfillment Leadership Around a Shared Design Strategy",
    type: "case-study",
    route: "/work/etsy-fulfillment-strategy",
    image: "/img/case-etsy.jpg",
  },
  {
    title: "Walmart Registry Revamp",
    company: "Walmart",
    headline: "Leading a Rapid Registry Turnaround That Increased Quality Creations by 28%",
    type: "case-study",
    route: "/work/walmart-baby-registry",
    image: "/img/case-walmart.jpg",
  },
  {
    title: "Chad, mapped",
    company: "Chad, mapped",
    headline: "Designing and Building an Interactive Career Map with AI in 20 Hours",
    type: "article",
    route: "/work/chad-mapped-ai-design-process",
    image: "/img/case-chad-mapped.jpg",
  },
  {
    title: "Designers to Builders",
    company: "Designers to Builders",
    headline: "A Plan for Making a 30-Person Design Team AI-Native",
    type: "article",
    route: "/work/ai-native-design-team-abridged",
    image: "/img/case-ai-native.jpg",
  },
  {
    title: "Leading Teams and AI",
    company: "Leading Teams and AI",
    headline: "What Leading Teams Taught Me About Working with AI",
    type: "article",
    route: "/work/leading-teams-and-ai",
    image: "/img/case-leading-teams.jpg",
  },
  {
    title: "How I Lead",
    company: "Leadership",
    headline: "How I Lead and Grow High Performing Teams",
    type: "article",
    route: "/work/how-i-lead",
    image: "/img/case-additional-projects.jpg",
  },
];

// Same split as the home page filter (the `type` on each card in CaseStudies.tsx).
const workGroups = [
  { id: "case-studies", label: "Case studies", items: workItems.filter((item) => item.type === "case-study") },
  { id: "articles", label: "Articles", items: workItems.filter((item) => item.type === "article") },
];

// The nav pill and the Work menu share one see-through, blurred background.
const navSurface = "bg-nav-track/85 shadow-nav-pill backdrop-blur-xl backdrop-saturate-150";

// Scrolls inside the menu when the window is too short for all of it (small windows, high zoom).
const menuScroll = "max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto overscroll-contain";

const itemClass =
  "relative z-10 flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2.5 text-[0.9375rem] font-medium leading-6 max-[374px]:px-2 max-[374px]:text-sm max-[359px]:px-1.5 sm:px-4 sm:py-1.5 sm:text-[0.95rem] sm:leading-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-2";

const THEME_OPTIONS: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

/**
 * Theme switch in the nav pill: sun and moon sit in the track, and the knob
 * slides over the active one. It is a radio group, so each icon is its own
 * target and arrow keys move between them.
 */
const ThemeSwitch = ({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) => {
  const options = THEME_OPTIONS;
  const activeIndex = Math.max(0, options.findIndex((option) => option.value === theme));
  const ActiveIcon = options[activeIndex].Icon;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (activeIndex + step + options.length) % options.length;
    onChange(options[next].value);
    buttons.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="theme-switch relative z-10 ml-1 mr-0.5"
      style={{ "--theme-pos": activeIndex } as CSSProperties}
      onKeyDown={onKeyDown}
    >
      {options.map(({ value, label, Icon }, index) => (
        <button
          key={value}
          ref={(el) => (buttons.current[index] = el)}
          type="button"
          role="radio"
          aria-checked={index === activeIndex}
          aria-label={label}
          title={`${label} mode`}
          tabIndex={index === activeIndex ? 0 : -1}
          onClick={() => onChange(value)}
          data-track-label={`Nav theme: ${value}`}
          className="theme-switch__option focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-2"
        >
          <Icon size={13} aria-hidden="true" />
        </button>
      ))}
      <span className="theme-switch__knob" aria-hidden="true">
        <ActiveIcon size={13} />
      </span>
    </div>
  );
};

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isMobile = useIsMobile();
  const { theme, setTheme } = useTheme();
  const [activeHref, setActiveHref] = useState<string | null>(() => {
    if (!isHome) return null;
    return isNavHref(location.hash) ? location.hash : "#home";
  });
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  // True while the page is gliding to a clicked nav item, so the sections it passes don't move the highlight.
  const holdHighlight = useRef(false);

  /** Moves the highlight straight to a nav item and scrolls the page to its section. */
  const glideTo = useCallback((href: string) => {
    if (isNavHref(href)) {
      holdHighlight.current = true;
      setActiveHref(href);
    }
    navigateToSection(href);
    // Starts the release timer below, even if the page is already there and never scrolls.
    window.dispatchEvent(new Event("scroll"));
  }, []);

  useEffect(() => {
    if (!isHome || !location.hash) return;
    const frame = window.requestAnimationFrame(() => glideTo(location.hash));
    return () => window.cancelAnimationFrame(frame);
  }, [isHome, location.hash, glideTo]);

  // Highlight the nav item whose section sits under a line 40% down the viewport.
  useEffect(() => {
    if (!isHome) {
      setActiveHref(/^\/(work|case-study)/.test(location.pathname) ? "#case-studies" : null);
      return;
    }

    let frame = 0;
    let settle = 0;
    const update = () => {
      frame = 0;
      if (holdHighlight.current) return;
      const line = window.innerHeight * 0.4;
      let current = navItems[0].href;
      for (const item of navItems) {
        for (const id of item.sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = item.href;
        }
      }
      // At the very bottom of the page, the last item wins even if its section is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = navItems[navItems.length - 1].href;
      }
      setActiveHref(current);
    };
    const onScroll = () => {
      if (holdHighlight.current) {
        // Scrolling has stopped once no scroll event arrives for a moment. Then go back to following the page.
        window.clearTimeout(settle);
        settle = window.setTimeout(() => {
          holdHighlight.current = false;
          update();
        }, 200);
        return;
      }
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    // Arriving from another page at a nav section: the highlight is already there, and glideTo takes it from here.
    if (!isNavHref(window.location.hash)) update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      holdHighlight.current = false;
    };
  }, [isHome, location.pathname]);

  // Slide the white highlight under the active item (same look as the /chad-mapped switches).
  const measure = useCallback(() => {
    const el = activeHref ? itemRefs.current[activeHref] : null;
    setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [activeHref]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const goToSection = (href: string) => {
    if (!isHome) {
      navigate(`/${href}`);
      return;
    }
    glideTo(href);
  };

  /** Opens the home page carousel with case studies and articles both showing. */
  const viewAllWork = () => {
    navigate("/#case-studies", { state: { workFilter: "all" } });
    if (!isHome) return;
    // Wait a frame so the carousel has its new width before the page scrolls to it.
    window.requestAnimationFrame(() => glideTo("#case-studies"));
  };

  const colorFor = (href: string) =>
    activeHref === href ? "text-text-primary" : "text-nav-muted hover:text-text-primary";

  return (
    <nav
      aria-label="Main navigation"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4 pt-[calc(1rem+env(safe-area-inset-top,0px))]"
    >
      <div className={`pointer-events-auto relative flex items-center gap-0.5 rounded-full p-1 ${navSurface}`}>
        {/* Added once it has a position, so it appears in place on page load instead of growing in from the left. */}
        {indicator && (
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 rounded-full bg-surface-primary shadow-nav-indicator transition-all duration-300 ease-out"
            style={{ left: indicator.left, width: indicator.width }}
          />
        )}
        {navItems.map((item) =>
          item.label === "Work" ? (
            <DropdownMenu key={item.href} modal={false}>
              <DropdownMenuTrigger
                ref={(el) => (itemRefs.current[item.href] = el)}
                aria-current={activeHref === item.href ? (isHome ? "location" : "page") : undefined}
                className={`${itemClass} ${colorFor(item.href)}`}
              >
                <span>{item.label}</span>
                {/* Chevron drops on narrow phones so the pill fits. */}
                <ChevronDown size={14} aria-hidden="true" className="max-[374px]:hidden" />
              </DropdownMenuTrigger>
              {isMobile ? (
                // Phones: a full-width sheet under the pill (12px gutters, like the pill), 52px rows split by hairlines.
                <DropdownMenuContent
                  data-track-section="nav"
                  align="center"
                  sideOffset={8}
                  collisionPadding={12}
                  className={cn("w-[calc(100vw-1.5rem)] rounded-2xl border-0 p-1.5", menuScroll, navSurface)}
                >
                  {workGroups.map((group, groupIndex) => (
                    <DropdownMenuGroup
                      key={group.id}
                      aria-labelledby={`work-menu-${group.id}`}
                      className={groupIndex > 0 ? "mt-1.5 border-t border-emphasis pt-1.5" : undefined}
                    >
                      <DropdownMenuLabel id={`work-menu-${group.id}`} className="nav-menu-label px-4 pb-1 pt-2.5">
                        {group.label}
                      </DropdownMenuLabel>
                      {group.items.map((study) => (
                        <DropdownMenuItem
                          key={study.route}
                          onClick={() => navigate(study.route)}
                          data-track-label={`Work menu: ${study.company}`}
                          className="nav-menu-row min-h-11 cursor-pointer rounded-xl px-4 py-2 text-base font-medium leading-6 text-text-primary focus:bg-surface-primary focus:text-text-primary"
                        >
                          {study.title}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                  ))}
                  <div className="flex justify-end px-2.5 pb-2.5 pt-2">
                    <DropdownMenuItem
                      onClick={viewAllWork}
                      className={cn(buttonVariants({ variant: "tertiary", size: "md" }), "cursor-pointer focus:text-text-primary")}
                    >
                      View all work
                      <ArrowRight aria-hidden="true" />
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              ) : (
                // Desktop: image cards for case studies, then a lighter two-column list for articles.
                <DropdownMenuContent
                  data-track-section="nav"
                  align="center"
                  sideOffset={10}
                  collisionPadding={16}
                  className={cn("w-[min(50rem,calc(100vw-2rem))] rounded-2xl border-0 p-5", menuScroll, navSurface)}
                >
                  <DropdownMenuGroup aria-labelledby="work-menu-case-studies">
                    <DropdownMenuLabel id="work-menu-case-studies" className="nav-menu-label mb-3 p-0">
                      Case studies
                    </DropdownMenuLabel>
                    <div className="grid grid-cols-3 gap-4">
                      {workGroups[0].items.map((study) => (
                        <DropdownMenuItem key={study.route} asChild className="nav-case-card focus:bg-surface-primary focus:text-text-primary">
                          <Link to={study.route} data-track-label={`Work menu: ${study.company}`}>
                            <span className="nav-case-card-image">
                              <img src={CASE_STUDY_THUMBS[study.route]?.src ?? study.image} style={thumbStyle(CASE_STUDY_THUMBS[study.route])} alt="" draggable={false} />
                            </span>
                            <span className="nav-case-card-copy">
                              <span className="nav-case-card-company">{study.company}</span>
                              <span className="nav-case-card-title">{study.headline}</span>
                            </span>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  </DropdownMenuGroup>
                  <DropdownMenuGroup aria-labelledby="work-menu-articles" className="mt-5 border-t border-emphasis pt-5">
                    <DropdownMenuLabel id="work-menu-articles" className="nav-menu-label mb-2 p-0">
                      Articles
                    </DropdownMenuLabel>
                    {/* Articles have no company label, like their home page cards. */}
                    <div className="-mx-2 grid grid-cols-2 gap-x-4 gap-y-1">
                      {workGroups[1].items.map((study) => (
                        <DropdownMenuItem key={study.route} asChild className="nav-article-row focus:bg-surface-primary focus:text-text-primary">
                          <Link to={study.route} data-track-label={`Work menu: ${study.company}`}>
                            <span className="nav-article-row-image">
                              <img src={CASE_STUDY_THUMBS[study.route]?.src ?? study.image} style={thumbStyle(CASE_STUDY_THUMBS[study.route])} alt="" draggable={false} />
                            </span>
                            <span className="nav-case-card-title">{study.headline}</span>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  </DropdownMenuGroup>
                  <div className="nav-menu-footer mt-3">
                    <DropdownMenuItem
                      onClick={viewAllWork}
                      className={cn(buttonVariants({ variant: "tertiary", size: "md" }), "cursor-pointer focus:text-text-primary")}
                    >
                      View all work
                      <ArrowRight aria-hidden="true" />
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              )}
            </DropdownMenu>
          ) : (
            <button
              key={item.href}
              ref={(el) => (itemRefs.current[item.href] = el)}
              onClick={() => goToSection(item.href)}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={`${itemClass} ${colorFor(item.href)}`}
            >
              {item.label}
            </button>
          )
        )}
        <ThemeSwitch theme={theme} onChange={setTheme} />
      </div>
    </nav>
  );
};

export default Navigation;
