"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { PiStarFill } from "react-icons/pi"

import { Button } from "@/components/ui/button"
import { farmerPortraits } from "@/lib/unsplash"

// Full-bleed hero image — wide cinematic farm landscape
// photo-1500382017468-9049fed747ef: golden wheat field at sunrise
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=85&fit=crop&crop=center"

const avatarImages = farmerPortraits.slice(0, 4)

const spring = {
  snappy: { type: "spring" as const, stiffness: 300, damping: 25 },
  gentle: { type: "spring" as const, stiffness: 120, damping: 18 },
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const init = (from: Record<string, number>) =>
    prefersReducedMotion ? false : from
  const d = (s: number) => (prefersReducedMotion ? 0 : s)

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Full-bleed background image */}
      <div className="hero-image-parallax absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt=""
          className="size-full object-cover"
          aria-hidden="true"
        />
        {/* Dark overlay gradient — heavier at center for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0.4) 100%)",
          }}
          aria-hidden="true"
        />
        {/* Warm golden-hour tint */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, rgba(218, 165, 32, 0.08) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content — centered */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 py-32 text-center sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={init({ opacity: 0, y: 12 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring.gentle, delay: d(0.1) }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-white/90">
            Organic farms, now accepting reservations
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {["From", "soil", "to", "your", "doorstep."].map((word, i) => (
            <motion.span
              key={i}
              initial={init({ opacity: 0, y: 24 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                ...spring.snappy,
                delay: d(0.3 + i * 0.08),
              }}
              className="mr-[0.25em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={init({ opacity: 0, y: 16 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring.gentle, delay: d(0.8) }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl"
        >
          Rent a plot. Rent a tree. Watch it grow. Get organic produce
          delivered — fresh from the farm, at fair prices.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={init({ opacity: 0, y: 16 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring.gentle, delay: d(1.0) }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Button
            size="lg"
            variant="secondary"
            className="border-0 bg-white text-gray-900 shadow-lg hover:bg-primary hover:text-primary-foreground"
            asChild
          >
            <Link href="/app/farms">Browse Farms</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href="/how-it-works">See How It Works</Link>
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={init({ opacity: 0 })}
          animate={{ opacity: 1 }}
          transition={{ ...spring.gentle, delay: d(1.3) }}
          className="mt-10 flex items-center gap-4"
        >
          {/* Overlapping avatars */}
          <div className="flex -space-x-2">
            {avatarImages.map((src, i) => (
              <div
                key={i}
                className="relative size-8 overflow-hidden rounded-full border-2 border-white/40"
              >
                <img
                  src={src}
                  alt="Community member"
                  className="size-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-medium text-white">
              Trusted by 2,000+ families
            </span>
            <span className="flex items-center gap-1 text-sm text-white/70">
              <PiStarFill className="size-3.5 text-amber-400" />
              4.9 average rating
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade to page background */}
      <div
        className="absolute right-0 bottom-0 left-0 h-32"
        style={{
          background:
            "linear-gradient(to top, var(--background) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  )
}
