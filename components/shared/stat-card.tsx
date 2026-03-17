"use client"

import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

export function StatCard({
  title,
  value,
  description,
  icon,
  trend,
  className,
  iconClassName,
}: {
  title: string
  value: string | number
  description?: string
  icon: React.ReactNode
  trend?: { value: number, label: string }
  className?: string
  iconClassName?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Card className={cn(className)}>
        <CardContent className="flex items-start gap-4">
          <div className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary",
            iconClassName
          )}>
            {icon}
          </div>
          <div className="flex-1 space-y-1">
            <p className="font-display text-2xl font-semibold tracking-tight">
              {value}
            </p>
            <p className="text-sm text-muted-foreground">{title}</p>
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
            {trend && (
              <div className="flex items-center gap-1 text-xs">
                {trend.value >= 0 ? (
                  <ArrowUpIcon className="size-3 text-green-600" />
                ) : (
                  <ArrowDownIcon className="size-3 text-red-600" />
                )}
                <span
                  className={cn(
                    "font-medium",
                    trend.value >= 0 ? "text-green-600" : "text-red-600"
                  )}
                >
                  {Math.abs(trend.value)}%
                </span>
                <span className="text-muted-foreground">{trend.label}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
