import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * The site's pill button. Every color, radius and type size comes from a token.
 *
 * variant  default    filled, the main action ("View My Work")
 *          secondary  outlined, the action beside it ("More About Me")
 *          tertiary   soft grey fill, the same grey as the carousel arrows; a quiet
 *                     supporting action ("View all case studies"). Use size md.
 *          ghost      no fill until hover, for low-emphasis actions
 *          link       text only
 * size     default    compact, for actions inside a section
 *          sm         smaller still
 *          md         44px tall, between default and lg; the tertiary button's size
 *          lg         the hero's buttons: body-size text, more padding
 *          icon       square, for a single icon
 *
 * Tertiary buttons have no border or shadow; their grey (and its dark-mode
 * version) lives in .btn-tertiary in src/index.css, next to the carousel arrows.
 *
 * Filled and outlined buttons use .btn-shadow (src/index.css): a soft shadow that
 * deepens and lifts 2px on hover, like the case study cards.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill transition-colors focus:outline-2 focus:outline-accent-blue focus:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "btn-shadow bg-text-primary text-surface-primary hover:bg-button-primary-hover",
        secondary: "btn-shadow border border-swiss-light bg-surface-primary text-text-primary",
        tertiary: "btn-tertiary text-text-primary",
        ghost: "text-text-primary hover:bg-surface-secondary",
        link: "text-accent-blue underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2 text-sm font-medium",
        sm: "h-9 px-3 text-sm font-medium",
        md: "h-11 px-[1.375rem] text-[0.9375rem] font-medium leading-none",
        lg: "px-6 py-3 text-body",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (a Link, say) with the button's styles instead of a <button>. */
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
