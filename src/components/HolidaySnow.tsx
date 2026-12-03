import { useEffect, useRef, useState } from "react";

/**
 * Faint snow for dark mode in the holiday season. One fixed canvas under the nav,
 * drawn only while <html> has the .holiday class (see use-theme.ts). Flakes fade
 * out as they fall toward the bottom of the page gradient (--framed-gradient-end
 * on the home page, about one screen elsewhere), and nothing is drawn once you
 * scroll past it.
 *
 * Kept light: one canvas, at most 90 flakes, device pixel ratio capped at 2,
 * paused when the tab is hidden or the gradient is off screen. With
 * prefers-reduced-motion the flakes hold still (redrawn only on scroll/resize).
 */

type Flake = {
  x: number;
  y: number;
  r: number; // dot radius, or glyph size for crystals
  vy: number;
  drift: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  crystal: boolean;
  spin: number;
  angle: number;
};

const MAX_FLAKES = 90;
const AREA_PER_FLAKE = 14000; // px² per flake: ~90 on a laptop, ~24 on a phone
const FADE_START = 0.3; // fraction of the gradient height where fading begins

const rand = (min: number, max: number) => min + Math.random() * (max - min);

const makeFlake = (w: number, h: number, anywhere: boolean): Flake => {
  const crystal = Math.random() < 0.14;
  const r = crystal ? rand(7, 12) : rand(0.6, 1.8);
  // Bigger flakes are "closer": they fall a little faster.
  const vy = crystal ? rand(18, 30) : 10 + r * rand(8, 14);
  return {
    x: rand(-0.1 * w, w),
    y: anywhere ? rand(-20, h) : rand(-40, -10),
    r,
    vy,
    drift: vy * rand(0.1, 0.22),
    swayAmp: rand(4, 14),
    swaySpeed: rand(0.6, 1.4),
    phase: rand(0, Math.PI * 2),
    alpha: crystal ? rand(0.16, 0.3) : rand(0.22, 0.5),
    crystal,
    spin: rand(-0.4, 0.4),
    angle: rand(0, Math.PI * 2),
  };
};

/** A six-armed crystal drawn once to an offscreen canvas, then stamped with drawImage. */
const makeCrystalSprite = (dpr: number) => {
  const size = 32;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size * dpr;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  ctx.scale(dpr, dpr);
  ctx.translate(size / 2, size / 2);
  ctx.strokeStyle = "#fff";
  ctx.lineCap = "round";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -13);
    ctx.moveTo(0, -8);
    ctx.lineTo(-3.5, -11.5);
    ctx.moveTo(0, -8);
    ctx.lineTo(3.5, -11.5);
    ctx.stroke();
  }
  return sprite;
};

const useHolidayClass = () => {
  const [active, setActive] = useState(() => document.documentElement.classList.contains("holiday"));
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => setActive(root.classList.contains("holiday")));
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return active;
};

const HolidaySnow = () => {
  const active = useHolidayClass();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!active || !canvas || !ctx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let dpr = 1;
    let width = 0;
    let height = 0;
    let gradientEnd = 0;
    let flakes: Flake[] = [];
    let sprite = makeCrystalSprite(1);
    let frame = 0;
    let last = 0;
    let cleared = false;

    const readGradientEnd = () => {
      const fromHero = parseFloat(root.style.getPropertyValue("--framed-gradient-end"));
      gradientEnd = Number.isFinite(fromHero) && fromHero > 0 ? fromHero : height * 1.1;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      sprite = makeCrystalSprite(dpr);
      const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE));
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(makeFlake(width, height, true));
      readGradientEnd();
    };

    // 1 at the top of the page, easing to 0 at the bottom of the gradient.
    const fadeAt = (docY: number) => {
      const start = gradientEnd * FADE_START;
      if (docY <= start) return 1;
      if (docY >= gradientEnd) return 0;
      const t = (docY - start) / (gradientEnd - start);
      return 1 - t * t * (3 - 2 * t);
    };

    const offScreen = () => window.scrollY >= gradientEnd;

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (offScreen()) {
        cleared = true;
        return;
      }
      cleared = false;
      const scrollY = window.scrollY;
      const seconds = time / 1000;
      ctx.fillStyle = "#fff";
      for (const f of flakes) {
        const fade = fadeAt(scrollY + f.y);
        if (fade <= 0.01) continue;
        const x = f.x + Math.sin(seconds * f.swaySpeed + f.phase) * f.swayAmp;
        const flicker = 0.8 + 0.2 * Math.sin(seconds * f.swaySpeed * 1.7 + f.phase);
        ctx.globalAlpha = f.alpha * fade * flicker;
        if (f.crystal) {
          ctx.save();
          ctx.translate(x, f.y);
          ctx.rotate(f.angle);
          ctx.drawImage(sprite, -f.r / 2, -f.r / 2, f.r, f.r);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const step = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += f.drift * dt;
        f.angle += f.spin * dt;
        if (f.y > height + 20 || f.x > width + 30) flakes[i] = makeFlake(width, height, false);
      }
      draw(time);
      frame = offScreen() || document.hidden ? 0 : requestAnimationFrame(step);
    };

    const start = () => {
      if (frame || document.hidden) return;
      if (reducedQuery.matches) {
        draw(0);
        return;
      }
      if (offScreen()) {
        if (!cleared) draw(0);
        return;
      }
      last = 0;
      frame = requestAnimationFrame(step);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onResize = () => {
      resize();
      if (reducedQuery.matches || !frame) draw(0);
      start();
    };
    const onScroll = () => {
      if (reducedQuery.matches) draw(0);
      else start();
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotionChange = () => {
      stop();
      start();
    };

    // The hero updates --framed-gradient-end as the page lays out.
    const styleObserver = new MutationObserver(readGradientEnd);
    styleObserver.observe(root, { attributes: true, attributeFilter: ["style"] });

    resize();
    start();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      styleObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedQuery.removeEventListener("change", onMotionChange);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="holiday-snow" aria-hidden="true" />;
};

export default HolidaySnow;
