"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { PiLeafFill } from "react-icons/pi"

import { Button } from "@/components/ui/button"

export function CtaSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-primary cta-gradient-scroll py-24 sm:py-32">
      {/* Decorative floating leaves */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className={prefersReducedMotion ? "" : "leaf-drift"}>
          <PiLeafFill className="absolute top-12 left-[10%] size-16 rotate-45 text-primary-foreground/5" />
        </div>
        <div className={prefersReducedMotion ? "" : "leaf-drift-delayed"}>
          <PiLeafFill className="absolute right-[15%] bottom-16 size-20 -rotate-12 text-primary-foreground/5" />
        </div>
        <div className={prefersReducedMotion ? "" : "leaf-drift-slow"}>
          <PiLeafFill className="absolute top-1/2 left-[60%] size-12 rotate-90 text-primary-foreground/5" />
        </div>
        <PiLeafFill className="absolute top-20 right-[30%] size-10 rotate-180 text-primary-foreground/5" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl"
        >
          Start Your Farm Journey
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80"
        >
          Join thousands of families getting farm-fresh, organic produce delivered.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.2 }}
          className="mt-10"
        >
          <Button
            size="lg"
            className="bg-background text-primary shadow-lg hover:bg-background/90"
            asChild
          >
            <Link href="/farms">Browse Farms</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
