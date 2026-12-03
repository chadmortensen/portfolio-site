import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowRight, ChevronDown, Moon, Snowflake, Sun } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useTheme, type Theme } from "@/hooks/use-theme";
import { navigateToSection } from "@/lib/section-navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type NavItem = { href: string; label: string; sections: string[] };

// Each nav item covers one or more home page sections, in page order.
const navItems: NavItem[] = [
  { href: "#home", label: "Home", sections: ["home"] },
  { href: "#case-studies", label: "Work", sections: ["case-studies"] },
  { href: "#about", label: "About", sections: ["about", "experience", "leadership", "value"] },
  { href: "#contact", label: "Contact", sections: ["contact", "ux-tips"] },
];

// Images match the home page case study carousel cards (CaseStudies.tsx).
// Short titles feed the mobile list. Company labels, headlines and images match the
// home page case study carousel cards (CaseStudies.tsx) and feed the desktop cards.
const caseStudies = [
  {
    title: "Brightside Growth Vision",
    company: "Brightside Health",
    headline: "Product Vision, Alignment and Coaching a Senior Designer to be a Strategic Partner",
    route: "/case-study-3",
    image: "/img/case-brightside.jpg",
  },
  {
    title: "Etsy Fulfillment Vision",
    company: "Etsy",
    headline: "Aligning Senior Fulfillment Leadership Around a Shared Design Strategy",
    route: "/case-study-2",
    image: "/img/case-etsy.jpg",
  },
  {
    title: "Walmart Registry Revamp",
    company: "Walmart",
    headline: "Leading a Rapid Registry Turnaround That Increased Quality Creations by 28%",
    route: "/case-study-1",
    image: "/img/case-walmart.jpg",
  },
  {
    title: "Chad, mapped",
    company: "Chad, mapped",
    headline: "Designing and Building an Interactive Career Map with AI in 20 Hours",
    route: "/case-study-5",
    image: "/img/case-chad-mapped.jpg",
  },
  {
    title: "How I Lead",
    company: "Leadership",
    headline: "How I Lead and Grow High Performing Teams",
    route: "/case-study-4",
    image: "/img/case-additional-projects.jpg",
  },
];

const itemClass =
  "nav-item relative z-10 flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2.5 text-[0.9375rem] font-medium leading-6 max-[374px]:px-2 max-[374px]:text-[0.875rem] max-[359px]:px-1.5 sm:px-4 sm:py-1.5 sm:text-[0.95rem] sm:leading-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-2";

const THEME_OPTIONS: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "holiday", label: "Holiday", Icon: Snowflake },
];

/**
 * Theme switch in the nav pill: sun and moon (plus a snowflake in the holiday
 * season) sit in the track, and the knob slides over the active one. It is a
 * radio group, so each icon is its own target and arrow keys move between them.
 */
const ThemeSwitch = ({
  theme,
  onChange,
  withHoliday,
}: {
  theme: Theme;
  onChange: (theme: Theme) => void;
  withHoliday: boolean;
}) => {
  const options = withHoliday ? THEME_OPTIONS : THEME_OPTIONS.slice(0, 2);
  // Out of season a saved "holiday" theme shows as dark (index.html swaps it).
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
      className={`theme-switch relative z-10 ml-1 mr-0.5${withHoliday ? " theme-switch--three" : ""}`}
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
          title={value === "holiday" ? "Holiday theme" : `${label} mode`}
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
  const { theme, setTheme, holidayAvailable } = useTheme();
  const [activeHref, setActiveHref] = useState<string | null>(isHome ? "#home" : null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!isHome || !location.hash) return;
    const frame = window.requestAnimationFrame(() => navigateToSection(location.hash));
    return () => window.cancelAnimationFrame(frame);
  }, [isHome, location.hash]);

  // Highlight the nav item whose section sits under a line 40% down the viewport.
  useEffect(() => {
    if (!isHome) {
      setActiveHref(location.pathname.startsWith("/case-study") ? "#case-studies" : null);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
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
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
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
    setActiveHref(href);
    navigateToSection(href);
  };

  const colorFor = (href: string) =>
    activeHref === href ? "text-text-primary" : "text-[hsl(var(--nav-muted))] hover:text-text-primary";

  return (
    <nav
      aria-label="Main navigation"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4 pt-[calc(1rem+env(safe-area-inset-top,0px))]"
    >
      <div className={`pointer-events-auto relative flex items-center gap-0.5${holidayAvailable ? " nav-pill--three" : ""} rounded-full bg-[hsl(var(--nav-track)/0.85)] p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150`}>
        <span
          aria-hidden="true"
          className="absolute top-1 bottom-1 rounded-full bg-surface-primary shadow-[0_1px_3px_rgb(0_0_0/0.1),0_1px_2px_rgb(0_0_0/0.06)] transition-all duration-300 ease-out"
          style={{
            left: indicator?.left ?? 0,
            width: indicator?.width ?? 0,
            opacity: indicator ? 1 : 0,
          }}
        />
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
                  className="w-[calc(100vw-1.5rem)] rounded-2xl border border-swiss-light bg-surface-primary p-1.5 shadow-xl"
                >
                  {caseStudies.map((study, index) => (
                    <Fragment key={study.route}>
                      {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-swiss-light/70" />}
                      <DropdownMenuItem
                        onClick={() => navigate(study.route)}
                        data-track-label={`Work menu: ${study.company}`}
                        className="min-h-[3.25rem] cursor-pointer rounded-xl px-4 py-3 text-base font-medium leading-6 text-text-primary focus:bg-surface-secondary focus:text-text-primary"
                      >
                        {study.title}
                      </DropdownMenuItem>
                    </Fragment>
                  ))}
                  <div aria-hidden="true" className="mx-4 h-px bg-swiss-light/70" />
                  <DropdownMenuItem
                    onClick={() => goToSection(item.href)}
                    className="min-h-[3.25rem] cursor-pointer rounded-xl px-4 py-3 text-base font-medium leading-6 text-text-secondary focus:bg-surface-secondary focus:text-text-primary"
                  >
                    View all case studies
                  </DropdownMenuItem>
                </DropdownMenuContent>
              ) : (
                // Desktop: a small card per case study, styled like the home carousel cards.
                <DropdownMenuContent
                  data-track-section="nav"
                  align="center"
                  sideOffset={10}
                  collisionPadding={16}
                  className="w-[min(48rem,calc(100vw-2rem))] rounded-2xl border border-swiss-light bg-surface-primary/95 p-4 shadow-lg backdrop-blur-xl"
                >
                  <div className="grid grid-cols-3 gap-4">
                    {caseStudies.map((study) => (
                      <DropdownMenuItem key={study.route} asChild className="nav-case-card focus:bg-surface-primary focus:text-text-primary">
                        <Link to={study.route} data-track-label={`Work menu: ${study.company}`}>
                          <span className="nav-case-card-image">
                            <img src={study.image} alt="" draggable={false} />
                          </span>
                          <span className="nav-case-card-copy">
                            <span className="nav-case-card-company">{study.company}</span>
                            <span className="nav-case-card-title">{study.headline}</span>
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    {/* Fills the empty cell next to the fifth card. */}
                    <DropdownMenuItem
                      onClick={() => goToSection(item.href)}
                      className="nav-case-card nav-case-card-all focus:bg-surface-secondary"
                    >
                      <span>View all case studies</span>
                      <ArrowRight size={18} aria-hidden="true" />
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
        <ThemeSwitch theme={theme} onChange={setTheme} withHoliday={holidayAvailable} />
      </div>
    </nav>
  );
};

export default Navigation;
