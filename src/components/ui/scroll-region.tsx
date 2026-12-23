import * as React from "react"

import { cn } from "@/lib/utils"

type ScrollRegionProps = React.HTMLAttributes<HTMLDivElement> & {
  /** What the area holds, read by screen readers when it can scroll. */
  label: string
}

/**
 * A box whose content can scroll sideways. While it overflows it takes keyboard focus, so the arrow
 * keys can scroll it. When everything fits it's a plain box and adds no extra Tab stop.
 */
const ScrollRegion = ({ label, className, children, ...props }: ScrollRegionProps) => {
  const ref = React.useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = React.useState(false)

  React.useEffect(() => {
    const box = ref.current
    if (!box) return
    const measure = () => setScrolls(box.scrollWidth > box.clientWidth || box.scrollHeight > box.clientHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    for (const child of box.children) observer.observe(child)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-auto focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-blue",
        className
      )}
      {...(scrolls ? { tabIndex: 0, role: "region", "aria-label": label } : {})}
      {...props}
    >
      {children}
    </div>
  )
}

export { ScrollRegion }
