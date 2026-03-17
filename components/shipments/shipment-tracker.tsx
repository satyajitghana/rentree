"use client"

import { Package, Truck, MapPin, Home, CheckCircle2 } from "lucide-react"

import { cn } from "@/lib/utils"

const STEPS = [
  { key: "preparing", label: "Preparing", icon: Package },
  { key: "picked_up", label: "Picked Up", icon: CheckCircle2 },
  { key: "in_transit", label: "In Transit", icon: Truck },
  { key: "out_for_delivery", label: "Out for Delivery", icon: MapPin },
  { key: "delivered", label: "Delivered", icon: Home },
] as const

export function ShipmentTracker({
  status,
  className,
}: {
  status: string
  className?: string
}) {
  const currentIndex = STEPS.findIndex((s) => s.key === status)
  const activeIndex = currentIndex === -1 ? 0 : currentIndex

  return (
    <div className={cn("flex items-center", className)}>
      {STEPS.map((step, index) => {
        const isCompleted = index < activeIndex
        const isCurrent = index === activeIndex
        const Icon = step.icon

        return (
          <div key={step.key} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2 transition-colors",
                  isCompleted &&
                    "border-green-600 bg-green-600 text-white",
                  isCurrent &&
                    "border-primary bg-primary/10 text-primary",
                  !isCompleted &&
                    !isCurrent &&
                    "border-muted-foreground/20 text-muted-foreground/40"
                )}
              >
                <Icon className="size-3.5" />
              </div>
              <span
                className={cn(
                  "max-w-16 text-center text-[10px] leading-tight",
                  isCompleted && "font-medium text-green-700 dark:text-green-400",
                  isCurrent && "font-medium text-primary",
                  !isCompleted && !isCurrent && "text-muted-foreground/60"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "mx-1 h-0.5 flex-1 rounded-full transition-colors",
                  index < activeIndex
                    ? "bg-green-600"
                    : "bg-muted-foreground/15"
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
