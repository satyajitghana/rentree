"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "motion/react"
import Autoplay from "embla-carousel-autoplay"
import { PiMapPinFill, PiStarFill } from "react-icons/pi"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { farmHeroes } from "@/lib/unsplash"

const farms = [
  {
    name: "Green Valley Organic Farm",
    location: "Pune, Maharashtra",
    rating: 4.9,
    price: 4500,
    image: farmHeroes[0],
  },
  {
    name: "Sahyadri Orchards",
    location: "Ratnagiri, Maharashtra",
    rating: 4.8,
    price: 3500,
    image: farmHeroes[1],
  },
  {
    name: "Nilgiri Hills Estate",
    location: "Ooty, Tamil Nadu",
    rating: 4.9,
    price: 5000,
    image: farmHeroes[2],
  },
  {
    name: "Coorg Valley Orchard",
    location: "Coorg, Karnataka",
    rating: 4.7,
    price: 4000,
    image: farmHeroes[3],
  },
  {
    name: "Munnar Tea & Spice Gardens",
    location: "Munnar, Kerala",
    rating: 5.0,
    price: 2500,
    image: farmHeroes[4],
  },
  {
    name: "Konkan Citrus Grove",
    location: "Sindhudurg, Maharashtra",
    rating: 4.8,
    price: 8000,
    image: farmHeroes[5],
  },
] as const

export function FeaturedFarmsCarousel() {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Featured Farms
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover organic farms ready for you to explore
          </p>
        </div>

        {/* Carousel */}
        <div className="scroll-reveal mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: true,
                stopOnMouseEnter: true,
              }),
            ]}
            className="mx-auto w-full max-w-6xl"
          >
            <CarouselContent className="-ml-4">
              {farms.map((farm) => (
                <CarouselItem
                  key={farm.name}
                  className="basis-full pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <Card className="overflow-hidden border-0 shadow-sm transition-shadow hover:shadow-md">
                      {/* Farm image */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={farm.image}
                          alt={farm.name}
                          className="absolute inset-0 size-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        {/* Organic badge */}
                        <div className="absolute top-3 left-3 rounded-full bg-green-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                          100% Organic
                        </div>
                      </div>

                      <CardContent className="p-4">
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          {farm.name}
                        </h3>

                        <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
                          <PiMapPinFill className="size-3.5" />
                          {farm.location}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <PiStarFill className="size-4 fill-amber-400 text-amber-400" />
                            <span className="text-sm font-medium">
                              {farm.rating}
                            </span>
                          </div>
                          <span className="text-sm font-semibold text-foreground">
                            From ₹{farm.price.toLocaleString()}/season
                          </span>
                        </div>

                        <Link
                          href="/farms"
                          className="mt-3 inline-flex text-sm font-medium text-primary transition-colors hover:text-primary/80"
                        >
                          View Farm &rarr;
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 hidden border-primary/20 bg-background text-primary hover:bg-primary hover:text-primary-foreground sm:-left-5 sm:flex" />
            <CarouselNext className="-right-4 hidden border-primary/20 bg-background text-primary hover:bg-primary hover:text-primary-foreground sm:-right-5 sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
