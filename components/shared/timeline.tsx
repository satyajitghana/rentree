"use client"

import { CheckIcon } from "lucide-react"
import { PiWarningFill } from "react-icons/pi"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export type TimelineItem = {
  id: string
  title: string
  description?: string
  date: string
  icon?: React.ReactNode
  status?: "completed" | "current" | "upcoming" | "issue"
  photos?: string[]
}

function TimelineDot({ status = "upcoming" }: { status?: TimelineItem["status"] }) {
  if (status === "completed") {
    return (
      <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
        <CheckIcon className="size-3.5" />
      </div>
    )
  }

  if (status === "current") {
    return (
      <div className="relative flex size-6 shrink-0 items-center justify-center">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40" />
        <span className="relative inline-flex size-3 rounded-full bg-primary" />
      </div>
    )
  }

  if (status === "issue") {
    return (
      <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white">
        <PiWarningFill className="size-3.5" />
      </div>
    )
  }

  return (
    <div className="flex size-6 shrink-0 items-center justify-center">
      <span className="inline-flex size-3 rounded-full bg-muted-foreground/30" />
    </div>
  )
}

export function Timeline({
  items,
  className,
}: {
  items: TimelineItem[]
  className?: string
}) {
  return (
    <div className={cn("relative space-y-0", className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.08, ease: "easeOut" }}
          className="relative flex gap-4 pb-8 last:pb-0"
        >
          {/* Vertical line */}
          {index < items.length - 1 && (
            <div className="absolute left-3 top-6 h-[calc(100%-1.5rem)] w-px -translate-x-1/2 bg-border" />
          )}

          {/* Dot */}
          <TimelineDot status={item.status} />

          {/* Content */}
          <div className="flex-1 space-y-1 pt-0.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium leading-snug">{item.title}</p>
              <time className="shrink-0 text-xs text-muted-foreground">
                {item.date}
              </time>
            </div>
            {item.description && (
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            )}
            {item.photos && item.photos.length > 0 && (
              <div className="flex gap-2 pt-1">
                {item.photos.map((photo, photoIndex) => (
                  <img
                    key={photoIndex}
                    src={photo}
                    alt=""
                    className="size-16 rounded-md object-cover ring-1 ring-border"
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
