import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-raduke-blue text-white shadow-[0_0_0_rgba(21,87,255,0)] hover:shadow-[0_0_28px_rgba(21,87,255,0.45)]",
        outline:
          "border border-raduke-blue bg-transparent text-raduke-blue hover:bg-raduke-cyan/8 hover:shadow-[0_0_20px_rgba(22,201,212,0.35)]",
        ghost:
          "border border-black/20 bg-transparent text-raduke-black hover:border-raduke-blue hover:text-raduke-blue",
      },
      size: {
        default: "h-auto px-7 py-3.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
