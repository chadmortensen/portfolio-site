import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * A pill of mutually exclusive options with a white thumb that slides to the
 * selected one. Same track, thumb and shadow as the floating nav pill.
 * Works as a radio group: arrow keys, Home and End move the selection.
 *
 * controls  id of the element the options filter, for aria-controls
 * size      md (default, the homepage filter) or sm (compact toolbars, like the Chad, mapped map)
 */
export type SegmentedControlOption<T extends string> = { value: T; label: string };

export type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedControlOption<T>[];
  value: NoInfer<T>;
  onChange: (value: NoInfer<T>) => void;
  /** Accessible name for the group, e.g. "Filter case studies". */
  label: string;
  controls?: string;
  size?: "sm" | "md";
  className?: string;
};

export const SegmentedControl = <T extends string>({ options, value, onChange, label, controls, size = "md", className }: SegmentedControlProps<T>) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Partial<Record<T, HTMLButtonElement | null>>>({});
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (groupRef.current) observer.observe(groupRef.current);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [value]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = options.findIndex((option) => option.value === value);
    const last = options.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    onChange(options[next].value);
    optionRefs.current[options[next].value]?.focus();
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn("relative inline-flex items-center gap-0.5 rounded-pill bg-nav-track p-1", className)}
    >
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 rounded-pill bg-surface-primary shadow-nav-indicator transition-all duration-300 ease-out motion-reduce:transition-none"
        style={{ left: thumb?.left ?? 0, width: thumb?.width ?? 0, opacity: thumb ? 1 : 0 }}
      />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => (optionRefs.current[option.value] = el)}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-controls={controls}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative z-10 whitespace-nowrap rounded-pill font-medium leading-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-2",
              size === "sm" ? "px-3.5 py-1 text-sm" : "px-4 py-2 text-sm sm:px-5",
              selected ? "text-text-primary" : "text-nav-muted hover:text-text-primary",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
