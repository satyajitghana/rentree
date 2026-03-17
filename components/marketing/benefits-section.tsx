"use client"

import * as React from "react"
import { motion } from "motion/react"
import { PiCheckCircleFill } from "react-icons/pi"

const consumerBenefits = [
  "Know exactly where your food comes from",
  "100% organic, guaranteed",
  "Fresher than any store — harvested for you",
  "Up to 40% less than retail organic",
  "Track every step with photo updates",
] as const

const farmerBenefits = [
  "Guaranteed income before harvest",
  "Direct relationships with customers",
  "Fair prices, no middleman markup",
  "Upfront capital through deposits",
  "Build a loyal community",
] as const

function useScrollDrivenSupport() {
  const [supported, setSupported] = React.useState(false)
  React.useEffect(() => {
    if (
      typeof CSS !== "undefined" &&
      CSS.supports?.("animation-timeline", "scroll()")
    ) {
      setSupported(true)
    }
  }, [])
  return supported
}

export function BenefitsSection() {
  const scrollDriven = useScrollDrivenSupport()

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everyone Wins
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A marketplace that puts people and planet first
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* For You (Consumer) */}
          <motion.div
            initial={scrollDriven ? undefined : { opacity: 0, x: -40 }}
            whileInView={scrollDriven ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`rounded-2xl border border-green-200/60 bg-emerald-50 p-8 dark:border-emerald-800/40 dark:bg-emerald-950/30 sm:p-10${scrollDriven ? " scroll-slide-left" : ""}`}
          >
            <h3 className="font-display text-2xl font-semibold text-foreground">
              For You
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              As a consumer, here is what you get
            </p>
            <ul className="mt-8 space-y-4">
              {consumerBenefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <PiCheckCircleFill className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm leading-relaxed text-foreground">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* For Farmers */}
          <motion.div
            initial={scrollDriven ? undefined : { opacity: 0, x: 40 }}
            whileInView={scrollDriven ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`rounded-2xl border border-amber-200/60 bg-amber-50 p-8 dark:border-amber-800/40 dark:bg-amber-950/30 sm:p-10${scrollDriven ? " scroll-slide-right" : ""}`}
          >
            <h3 className="font-display text-2xl font-semibold text-foreground">
              For Farmers
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              As a farmer, here is what you get
            </p>
            <ul className="mt-8 space-y-4">
              {farmerBenefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <PiCheckCircleFill className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span className="text-sm leading-relaxed text-foreground">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
