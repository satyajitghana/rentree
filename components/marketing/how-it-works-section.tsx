"use client"

import { motion } from "motion/react"
import { SearchIcon, CalendarCheckIcon, SproutIcon, TruckIcon } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: SearchIcon,
    title: "Find a Farm",
    description: "Browse organic farms growing the produce you love.",
    color: "bg-primary/10 text-primary",
  },
  {
    number: "02",
    icon: CalendarCheckIcon,
    title: "Reserve Your Space",
    description:
      "Pick a plot or rent a tree. Pay a small deposit to secure your spot.",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  },
  {
    number: "03",
    icon: SproutIcon,
    title: "Watch It Grow",
    description:
      "Get regular photo updates from your farmer. Track growth from seed to harvest.",
    color: "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400",
  },
  {
    number: "04",
    icon: TruckIcon,
    title: "Get It Delivered",
    description:
      "Fresh produce, harvested and shipped straight to your door. QR-verified.",
    color: "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
  },
] as const

export function HowItWorksSection() {
  return (
    <section className="py-24 sm:py-32" id="how-it-works">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Four simple steps to farm-fresh produce
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting dotted line (desktop only) */}
          <div className="absolute top-14 right-[12.5%] left-[12.5%] hidden h-px border-t-2 border-dashed border-border lg:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: i * 0.15,
                ease: "easeOut",
              }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Number circle */}
              <div className="relative z-10 flex size-28 flex-col items-center justify-center rounded-2xl bg-card shadow-sm ring-1 ring-foreground/5">
                <span className="font-display text-xs font-bold tracking-widest text-muted-foreground">
                  {step.number}
                </span>
                <div className={`mt-2 rounded-xl p-2.5 ${step.color}`}>
                  <step.icon className="size-5" />
                </div>
              </div>

              {/* Text */}
              <h3 className="mt-6 font-display text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
