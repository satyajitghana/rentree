"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { PiEyeFill, PiLeafFill, PiUsersFill } from "react-icons/pi"

import { Card, CardContent } from "@/components/ui/card"
import { farmHeroes } from "@/lib/unsplash"

const values = [
  {
    icon: PiEyeFill,
    title: "Transparency",
    description:
      "Every step of the journey is visible. From planting to harvesting, you see exactly what happens to your food with QR-verified provenance.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: PiLeafFill,
    title: "Sustainability",
    description:
      "We partner only with certified organic farms. Shorter supply chains mean less waste, fewer emissions, and fresher food on your table.",
    color: "bg-green-100 text-green-700",
  },
  {
    icon: PiUsersFill,
    title: "Community",
    description:
      "We believe food connects people. Rentree builds direct relationships between families and the farmers who feed them.",
    color: "bg-amber-100 text-amber-700",
  },
] as const

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
            >
              About Rentree
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              We are on a mission to reconnect people with the land that feeds
              them. By letting anyone rent a plot or a tree on an organic farm,
              we make fresh, traceable food accessible to everyone — while
              giving farmers the stability they deserve.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story + Image */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                Our Story
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Rentree started with a simple question: why is organic food
                  so expensive when it costs less to grow? The answer was
                  middlemen — layers of distributors, retailers, and markups
                  that disconnect farmers from families.
                </p>
                <p>
                  We built a platform that removes those layers entirely. When
                  you rent a plot or a tree on Rentree, you pay a fair deposit
                  directly to the farmer. They grow your food with care, send
                  you photo updates along the way, and harvest it fresh just
                  for you.
                </p>
                <p>
                  The result? Produce that is fresher, more affordable, and
                  100% traceable — from soil to your doorstep. And farmers get
                  guaranteed income before the first seed hits the ground.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl"
            >
              <Image
                src={farmHeroes[6]}
                alt="Organic farm with lush greenery"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/40 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Our Values
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three principles that guide everything we do
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.15,
                  ease: "easeOut",
                }}
              >
                <Card className="h-full border-0 shadow-sm">
                  <CardContent className="p-8">
                    <div
                      className={`inline-flex rounded-xl p-3 ${value.color}`}
                    >
                      <value.icon className="size-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
