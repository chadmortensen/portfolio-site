import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button, SegmentedControl } from "@/components/ds";
import { cn } from "@/lib/utils";

type CaseStudyVersion = {
  /** Short name for the control under the image. */
  name: string;
  src: string;
  alt: string;
  caption: string;
};

type CaseStudyVersionsProps = {
  /** Accessible name for the control, e.g. "Versions of the Career view". */
  label: string;
  /** Oldest first. The images need to share one size. */
  versions: CaseStudyVersion[];
};

/** How long each version stays up before the next one fades in. */
const HOLD_MS = 8000;

/**
 * Versions of one design, shown one at a time and crossfading in order. It starts when it scrolls into view,
 * plays through once and stops on the last version. The button in the top right corner pauses it, or plays it
 * again. Picking a version stops it there. Visitors who prefer reduced motion see the first version until
 * they press play or pick another.
 */
export const CaseStudyVersions = ({ label, versions }: CaseStudyVersionsProps) => {
  const id = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const last = versions.length - 1;

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setIndex(index + 1), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [playing, inView, index, last]);

  const toggle = () => {
    if (!playing && index === last) setIndex(0);
    setPlaying(!playing);
  };

  const pick = (value: string) => {
    setPlaying(false);
    setIndex(Number(value));
  };

  const Icon = playing ? Pause : Play;
  const fade = "col-start-1 row-start-1 transition-opacity duration-500 ease-in-out motion-reduce:transition-none";

  return (
    <div className="not-prose my-6">
      <div ref={frameRef} id={id} className="relative">
        <div className="case-study-screenshot !my-0 grid overflow-hidden">
          {versions.map((version, i) => (
            <img
              key={version.src}
              src={version.src}
              alt={version.alt}
              aria-hidden={i !== index}
              decoding="async"
              className={cn(fade, "!m-0 block w-full", i === index ? "opacity-100" : "opacity-0")}
            />
          ))}
        </div>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={toggle}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="absolute right-2 top-2 focus:-outline-offset-4 md:right-3 md:top-3 dark:right-[18px] dark:top-[18px] md:dark:right-[22px] md:dark:top-[22px]"
        >
          <Icon fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
        </Button>
      </div>
      <div className="mt-5 flex flex-col items-center gap-3 text-center">
        <SegmentedControl
          label={label}
          controls={id}
          options={versions.map((version, i) => ({ value: String(i), label: version.name }))}
          value={String(index)}
          onChange={pick}
          arrows
        />
        {/* Every caption takes up space, so the page doesn't move when they change. */}
        <div className="grid" aria-live={playing ? "off" : "polite"}>
          {versions.map((version, i) => (
            <span
              key={version.src}
              aria-hidden={i !== index}
              className={cn(fade, "text-balance text-caption text-text-secondary", i === index ? "opacity-100" : "opacity-0")}
            >
              {version.caption}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
