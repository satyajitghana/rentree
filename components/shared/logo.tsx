"use client"

import { PiTreeDuotone } from "react-icons/pi"

import { cn } from "@/lib/utils"

const sizeMap = {
  sm: { icon: 20, text: "text-lg" },
  md: { icon: 28, text: "text-2xl" },
  lg: { icon: 36, text: "text-3xl" },
} as const

export function Logo({
  variant = "full",
  size = "md",
  className,
}: {
  variant?: "full" | "compact" | "stacked"
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const { icon, text } = sizeMap[size]

  const iconElement = (
    <PiTreeDuotone className="text-primary" size={icon} />
  )

  if (variant === "compact") {
    return (
      <div className={cn("inline-flex items-center", className)}>
        {iconElement}
      </div>
    )
  }

  if (variant === "stacked") {
    return (
      <div className={cn("inline-flex flex-col items-center gap-1", className)}>
        {iconElement}
        <span className={cn("font-display font-semibold text-foreground", text)}>
          rentree
        </span>
      </div>
    )
  }

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      {iconElement}
      <span className={cn("font-display font-semibold text-foreground", text)}>
        rentree
      </span>
    </div>
  )
}
