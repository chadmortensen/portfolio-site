import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronRight, Moon, Sun } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useTheme } from "@/hooks/use-theme";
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
  "relative z-10 flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2.5 text-[0.9375rem] font-medium leading-6 max-[374px]:px-2 max-[374px]:text-[0.875rem] max-[359px]:px-1.5 sm:px-4 sm:py-1.5 sm:text-[0.95rem] sm:leading-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-2";

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isMobile = useIsMobile();
  const { theme, toggleTheme } = useTheme();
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
      <div className="pointer-events-auto relative flex items-center gap-0.5 rounded-full bg-[hsl(var(--nav-track)/0.85)] p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150">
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
                // Phones: a full-width sheet under the pill (12px gutters, like the pill), 52px rows.
                <DropdownMenuContent
                  data-track-section="nav"
                  align="center"
                  sideOffset={8}
                  collisionPadding={12}
                  className="w-[calc(100vw-1.5rem)] rounded-2xl border border-swiss-light bg-surface-primary p-1.5 shadow-xl"
                >
                  {caseStudies.map((study) => (
                    <DropdownMenuItem
                      key={study.route}
                      onClick={() => navigate(study.route)}
                      data-track-label={`Work menu: ${study.company}`}
                      className="min-h-[3.25rem] cursor-pointer justify-between gap-3 rounded-xl px-4 py-3 text-base font-medium leading-6 text-text-primary focus:bg-surface-secondary focus:text-text-primary"
                    >
                      {study.title}
                      <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-text-secondary" />
                    </DropdownMenuItem>
                  ))}
                  <div aria-hidden="true" className="mx-4 my-1 h-px bg-swiss-light" />
                  <DropdownMenuItem
                    onClick={() => goToSection(item.href)}
                    className="min-h-[3.25rem] cursor-pointer justify-between gap-3 rounded-xl px-4 py-3 text-base font-medium leading-6 text-text-secondary focus:bg-surface-secondary focus:text-text-primary"
                  >
                    View all case studies
                    <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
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
        {/* Light/dark switch: sun and moon sit in the track, the knob slides over the active one. */}
        <button
          type="button"
          role="switch"
          aria-checked={theme === "dark"}
          aria-label="Dark mode"
          onClick={toggleTheme}
          data-track-label={theme === "dark" ? "Nav theme: light" : "Nav theme: dark"}
          className="theme-switch relative z-10 ml-1 mr-0.5 focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-2"
        >
          <Sun className="theme-switch__icon theme-switch__icon--sun" size={13} aria-hidden="true" />
          <Moon className="theme-switch__icon theme-switch__icon--moon" size={13} aria-hidden="true" />
          <span className="theme-switch__knob" aria-hidden="true">
            {theme === "dark" ? <Moon size={13} /> : <Sun size={13} />}
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
