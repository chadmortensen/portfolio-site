import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ds";

type CaseStudyVideoProps = {
  src: string;
  poster?: string;
  alt: string;
};

/** How many times the recording plays before it stops on its last frame. */
const MAX_PLAYS = 3;

/**
 * A short, silent screen recording, styled like the case study screenshots. It starts when it scrolls into
 * view, plays three times and stops. The button in the top right corner pauses it, or plays it again. That's
 * the site's standard for looping video (see "Video" in DESIGN.md). Visitors who prefer reduced motion see
 * the poster until they press play.
 */
export const CaseStudyVideo = ({ src, poster, alt }: CaseStudyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const plays = useRef(0);
  /** False once the visitor pauses or the recording has finished, so scrolling back doesn't restart it. */
  const autoPlays = useRef(true);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    // The browser can refuse to play, such as in low power mode. The button then stays on "play".
    videoRef.current?.play().catch(() => setPlaying(false));
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    autoPlays.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (autoPlays.current) play();
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const onEnded = () => {
    plays.current += 1;
    if (plays.current < MAX_PLAYS) {
      play();
      return;
    }
    plays.current = 0;
    autoPlays.current = false;
    setPlaying(false);
  };

  const toggle = () => {
    autoPlays.current = !playing;
    if (playing) videoRef.current?.pause();
    else play();
  };

  const Icon = playing ? Pause : Play;

  return (
    <div className="not-prose relative my-6">
      <video
        ref={videoRef}
        className="case-study-screenshot !my-0 block w-full"
        src={src}
        poster={poster}
        aria-label={alt}
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={(event) => {
          // Also fires at the end of each play, where onEnded decides what happens next.
          if (!event.currentTarget.ended) setPlaying(false);
        }}
        onEnded={onEnded}
      />
      <Button
        type="button"
        variant="secondary"
        size="icon"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute right-2 top-2 focus:-outline-offset-4 md:right-3 md:top-3 dark:right-[18px] dark:top-[18px] md:dark:right-[22px] md:dark:top-[22px]"
      >
        <Icon fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
      </Button>
    </div>
  );
};
