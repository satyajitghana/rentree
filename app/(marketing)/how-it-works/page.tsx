"use client"

import Image from "next/image"
import { motion, useInView } from "motion/react"
import { useRef } from "react"
import {
  LandPlotIcon,
  TreesIcon,
  SparklesIcon,
  ShoppingBagIcon,
  QrCodeIcon,
  SatelliteIcon,
} from "lucide-react"

import { HowItWorksSection } from "@/components/marketing/how-it-works-section"
import {
  farmHeroes,
  cropCloseups,
  smartFarming,
  delivery,
  produceShots,
  growthStages,
} from "@/lib/unsplash"

const features = [
  {
    title: "Plot Rental",
    description:
      "Reserve a plot on an organic farm. Your farmer plants, tends, and harvests crops on your behalf. Choose from seasonal vegetable plots, herb gardens, or mixed produce beds. You get everything that grows on your plot, delivered fresh.",
    icon: LandPlotIcon,
    image: farmHeroes[2],
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Tree Rental",
    description:
      "Rent a fruit tree — mangoes, oranges, apples, or olives. Your tree is cared for year-round by the farmer, and you receive the full harvest when it is ready. Watch your tree grow through regular photo updates.",
    icon: TreesIcon,
    image: cropCloseups.oranges[0],
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "The Matchmaker",
    description:
      "Not sure what to grow or which farm to choose? Our Matchmaker algorithm considers your location, taste preferences, dietary needs, and budget to pair you with the perfect farm and produce plan.",
    icon: SparklesIcon,
    image: growthStages[3],
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Farm Shop",
    description:
      "Browse and buy surplus produce from farms in the network. Every item in the Farm Shop is organic, seasonal, and harvested within the last 48 hours. One-off purchases, no commitment required.",
    icon: ShoppingBagIcon,
    image: produceShots[0],
    color: "bg-rose-100 text-rose-700",
  },
  {
    title: "QR Provenance (Trace)",
    description:
      "Every delivery comes with a QR code. Scan it to see the full story of your food — the farm, the farmer, the soil, the planting date, growth photos, and the exact harvest timestamp. True farm-to-table transparency.",
    icon: QrCodeIcon,
    image: delivery[0],
    color: "bg-teal-100 text-teal-700",
  },
  {
    title: "Canopy Monitoring",
    description:
      "Our Canopy system uses satellite imagery and on-farm IoT sensors to monitor crop health, soil moisture, and weather conditions. Farmers get actionable insights, and you get peace of mind that your food is in good hands.",
    icon: SatelliteIcon,
    image: smartFarming[1],
    color: "bg-sky-100 text-sky-700",
  },
] as const

function FeatureRow({
  feature,
  index,
}: {
  feature: (typeof features)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const isReversed = index % 2 === 1

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
    >
      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={isReversed ? "lg:order-2" : ""}
      >
        <div className={`inline-flex rounded-xl p-3 ${feature.color}`}>
          <feature.icon className="size-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
          {feature.title}
        </h3>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </motion.div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? -30 : 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg ${isReversed ? "lg:order-1" : ""}`}
      >
        <Image
          src={feature.image}
          alt={feature.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </motion.div>
    </div>
  )
}

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
            >
              How Rentree Works
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="mt-6 text-lg leading-relaxed text-muted-foreground"
            >
              From finding the perfect farm to receiving your harvest at your
              door — here is everything Rentree offers.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Reuse the 4-step section */}
      <HowItWorksSection />

      {/* Detailed feature sections */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:space-y-32 lg:px-8">
          {features.map((feature, i) => (
            <FeatureRow key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </section>
    </>
  )
}
