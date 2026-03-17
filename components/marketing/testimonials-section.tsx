"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { PiQuotesFill } from "react-icons/pi"

import { Card, CardContent } from "@/components/ui/card"
import { farmerPortraits } from "@/lib/unsplash"

const testimonials = [
  {
    quote:
      "The tomatoes from Green Valley were unlike anything from the store. Watching them grow made it so special.",
    name: "Alex Chen",
    title: "Home Cook",
    avatar: farmerPortraits[1],
  },
  {
    quote:
      "Rentree changed my farm's economics. I know my produce is sold before I even plant.",
    name: "Priya Sharma",
    title: "Green Valley Farm",
    avatar: farmerPortraits[5],
  },
  {
    quote:
      "I rent three mango trees. My kids love checking the weekly updates!",
    name: "Sarah Kim",
    title: "Austin, TX",
    avatar: farmerPortraits[3],
  },
] as const

export function TestimonialsSection() {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What People Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real stories from our community
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: i * 0.15,
                ease: "easeOut",
              }}
            >
              <Card className="h-full border-0 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <CardContent className="flex h-full flex-col p-6">
                  <PiQuotesFill className="size-8 text-primary/30" />

                  <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-4">
                    <div className="relative size-10 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
