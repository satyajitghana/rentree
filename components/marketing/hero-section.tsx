"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "motion/react"
import { StarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { farmHeroes, farmerPortraits } from "@/lib/unsplash"

const headlineWords = ["From", "soil", "to", "your", "doorstep."]

const floatingBadges = [
  {
    label: "100% Organic",
    className:
      "bg-green-100 text-green-800 border border-green-200 dark:bg-green-950/60 dark:text-green-300 dark:border-green-800/50",
    position: "top-4 -right-3 sm:top-6 sm:-right-6",
    delay: 0.8,
  },
  {
    label: "Farm Direct",
    className:
      "bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/50",
    position: "-bottom-2 -left-3 sm:bottom-4 sm:-left-6",
    delay: 1.0,
  },
  {
    label: "Canopy Monitored",
    className:
      "bg-teal-100 text-teal-800 border border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/50",
    position: "bottom-16 -right-3 sm:bottom-20 sm:-right-8",
    delay: 1.2,
  },
] as const

const avatarImages = farmerPortraits.slice(0, 4)

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/30 pt-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-4 py-20 sm:px-6 lg:flex-row lg:gap-16 lg:px-8">
        {/* Left side — copy */}
        <div className="flex w-full flex-col items-start lg:w-[60%]">
          {/* Headline with staggered word animation */}
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.1,
                  ease: "easeOut",
                }}
                className="mr-[0.25em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Rent a plot. Rent a tree. Watch it grow. Get organic produce
            delivered — fresh from the farm, at fair prices.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button size="lg" asChild>
              <Link href="/farms">Browse Farms</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/how-it-works">See How It Works</Link>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="mt-10 flex items-center gap-4"
          >
            {/* Overlapping avatars */}
            <div className="flex -space-x-2">
              {avatarImages.map((src, i) => (
                <div
                  key={i}
                  className="relative size-8 overflow-hidden rounded-full border-2 border-background"
                >
                  <Image
                    src={src}
                    alt="User"
                    fill
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Trusted by 2,000+ families
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <StarIcon className="size-3.5 fill-amber-400 text-amber-400" />
                4.9 average rating
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right side — image with floating badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative w-full lg:w-[40%]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-2xl sm:aspect-[3/4]">
            <Image
              src={farmHeroes[0]}
              alt="Lush green organic farm field"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>

          {/* Floating badges */}
          {floatingBadges.map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: badge.delay },
                scale: { duration: 0.5, delay: badge.delay },
                y: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: badge.delay,
                },
              }}
              className={`absolute z-10 rounded-full px-3 py-1.5 text-xs font-semibold shadow-md ${badge.position} ${badge.className}`}
            >
              {badge.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
