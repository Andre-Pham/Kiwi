import { font } from "@/components/ui/font"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"
import type { ComponentProps } from "react"

function Link({
  className,
  children,
  target = "_blank",
  rel = "noopener noreferrer",
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      className={cn("flex w-fit items-center gap-1", className)}
      target={target}
      rel={rel}
      {...props}
    >
      <span className={cn(font.mono1, "underline underline-offset-2")}>
        {children}
      </span>

      <ArrowUpRight className="size-4" />

      {target === "_blank" && (
        <span className="sr-only"> (opens in a new tab)</span>
      )}
    </a>
  )
}

export { Link }
