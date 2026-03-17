"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  SearchIcon,
  CalendarCheckIcon,
  SproutIcon,
  TruckIcon,
} from "lucide-react"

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
    color:
      "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
  },
] as const

/* ── Desktop horizontal vine path (gentle sine-wave undulation) ── */
const DESKTOP_PATH =
  "M 80,56 C 180,36 280,76 360,56 C 440,36 540,76 640,56 C 720,36 820,76 920,56"

/* ── Mobile vertical vine path (gentle lateral sway) ── */
const MOBILE_PATH =
  "M 24,0 C 32,80 16,160 24,240 C 32,320 16,400 24,480 C 32,560 16,640 24,720"

/* Node dot positions along each path (approximate parametric positions) */
const DESKTOP_DOTS = [
  { cx: 80, cy: 56 },
  { cx: 360, cy: 56 },
  { cx: 640, cy: 56 },
  { cx: 920, cy: 56 },
]

const MOBILE_DOTS = [
  { cx: 24, cy: 0 },
  { cx: 24, cy: 240 },
  { cx: 24, cy: 480 },
  { cx: 24, cy: 720 },
]

export function HowItWorksSection() {
  const prefersReducedMotion = useReducedMotion()
  const desktopPathRef = useRef<SVGPathElement>(null)
  const mobilePathRef = useRef<SVGPathElement>(null)
  const [desktopLen, setDesktopLen] = useState(0)
  const [mobileLen, setMobileLen] = useState(0)

  /* Measure path lengths for stroke-dasharray */
  useEffect(() => {
    if (desktopPathRef.current) {
      setDesktopLen(desktopPathRef.current.getTotalLength())
    }
    if (mobilePathRef.current) {
      setMobileLen(mobilePathRef.current.getTotalLength())
    }
  }, [])

  /* Check for scroll-driven animation support */
  const [supportsScrollTimeline, setSupportsScrollTimeline] = useState(false)
  useEffect(() => {
    setSupportsScrollTimeline(CSS.supports("animation-timeline", "scroll()"))
  }, [])

  const shouldAnimate = !prefersReducedMotion
  const useMotionFallback = shouldAnimate && !supportsScrollTimeline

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

        {/* ── Desktop layout (lg+) ── */}
        <div className="relative mt-16 hidden lg:block">
          {/* Vine SVG (behind cards) */}
          <svg
            viewBox="0 0 1000 112"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Ghost path — always visible at low opacity */}
            <path
              d={DESKTOP_PATH}
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="text-primary/15"
            />

            {/* Animated drawn path */}
            <path
              ref={desktopPathRef}
              d={DESKTOP_PATH}
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className={`text-primary/60 ${
                shouldAnimate && desktopLen ? "vine-draw" : ""
              }`}
              style={
                desktopLen
                  ? ({
                      "--path-length": desktopLen,
                      strokeDasharray: shouldAnimate ? desktopLen : undefined,
                      strokeDashoffset: shouldAnimate && !supportsScrollTimeline
                        ? 0
                        : shouldAnimate
                          ? desktopLen
                          : undefined,
                    } as React.CSSProperties)
                  : undefined
              }
            />

            {/* Node dots */}
            {DESKTOP_DOTS.map((dot, i) => (
              <circle
                key={i}
                cx={dot.cx}
                cy={dot.cy}
                r={5}
                fill="currentColor"
                className={`text-primary/70 ${
                  shouldAnimate ? "vine-dot" : ""
                }`}
                style={
                  shouldAnimate
                    ? ({
                        "--dot-delay": `${i * 15}%`,
                      } as React.CSSProperties)
                    : undefined
                }
              />
            ))}
          </svg>

          {/* Step cards — horizontal row */}
          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const card = (
                <div className="relative flex flex-col items-center text-center">
                  {/* Icon card */}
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
                </div>
              )

              /* Wrap in motion for hover + reveal */
              if (useMotionFallback) {
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.15,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -4 }}
                  >
                    {card}
                  </motion.div>
                )
              }

              return (
                <motion.div
                  key={step.number}
                  className={shouldAnimate ? "scroll-reveal" : ""}
                  style={
                    shouldAnimate
                      ? { animationDelay: `${i * 80}ms` }
                      : undefined
                  }
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                >
                  {card}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* ── Mobile layout (< lg) ── */}
        <div className="relative mt-16 lg:hidden">
          {/* Vine SVG — vertical, left side */}
          <svg
            viewBox="0 0 48 720"
            fill="none"
            className="pointer-events-none absolute top-0 left-0 h-full w-12"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Ghost path */}
            <path
              d={MOBILE_PATH}
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className="text-primary/15"
            />

            {/* Animated drawn path */}
            <path
              ref={mobilePathRef}
              d={MOBILE_PATH}
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              className={`text-primary/60 ${
                shouldAnimate && mobileLen ? "vine-draw" : ""
              }`}
              style={
                mobileLen
                  ? ({
                      "--path-length": mobileLen,
                      strokeDasharray: shouldAnimate ? mobileLen : undefined,
                      strokeDashoffset: shouldAnimate && !supportsScrollTimeline
                        ? 0
                        : shouldAnimate
                          ? mobileLen
                          : undefined,
                    } as React.CSSProperties)
                  : undefined
              }
            />

            {/* Node dots */}
            {MOBILE_DOTS.map((dot, i) => (
              <circle
                key={i}
                cx={dot.cx}
                cy={dot.cy}
                r={5}
                fill="currentColor"
                className={`text-primary/70 ${
                  shouldAnimate ? "vine-dot" : ""
                }`}
                style={
                  shouldAnimate
                    ? ({
                        "--dot-delay": `${i * 15}%`,
                      } as React.CSSProperties)
                    : undefined
                }
              />
            ))}
          </svg>

          {/* Step cards — stacked vertically */}
          <div className="flex flex-col gap-12 pl-16">
            {steps.map((step, i) => {
              const card = (
                <div className="flex flex-col items-start text-left">
                  {/* Icon card */}
                  <div className="relative z-10 flex size-20 flex-col items-center justify-center rounded-2xl bg-card shadow-sm ring-1 ring-foreground/5">
                    <span className="font-display text-xs font-bold tracking-widest text-muted-foreground">
                      {step.number}
                    </span>
                    <div className={`mt-1.5 rounded-xl p-2 ${step.color}`}>
                      <step.icon className="size-4" />
                    </div>
                  </div>

                  {/* Text */}
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              )

              if (useMotionFallback) {
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.1,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -4 }}
                  >
                    {card}
                  </motion.div>
                )
              }

              return (
                <motion.div
                  key={step.number}
                  className={shouldAnimate ? "scroll-reveal" : ""}
                  style={
                    shouldAnimate
                      ? { animationDelay: `${i * 80}ms` }
                      : undefined
                  }
                  whileHover={{ y: -4 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                >
                  {card}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
