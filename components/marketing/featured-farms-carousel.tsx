"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import Autoplay from "embla-carousel-autoplay"
import { MapPinIcon, StarIcon } from "lucide-react"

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
    name: "Green Valley Farm",
    location: "Napa Valley, CA",
    rating: 4.9,
    price: 89,
    image: farmHeroes[0],
  },
  {
    name: "Sunrise Orchards",
    location: "Hood River, OR",
    rating: 4.8,
    price: 65,
    image: farmHeroes[1],
  },
  {
    name: "Meadow Creek Ranch",
    location: "Fredericksburg, TX",
    rating: 4.9,
    price: 72,
    image: farmHeroes[2],
  },
  {
    name: "Blue Ridge Organics",
    location: "Asheville, NC",
    rating: 4.7,
    price: 55,
    image: farmHeroes[3],
  },
  {
    name: "Golden Terrace Farm",
    location: "Bali, Indonesia",
    rating: 5.0,
    price: 45,
    image: farmHeroes[4],
  },
  {
    name: "Heritage Vineyards",
    location: "Sonoma, CA",
    rating: 4.8,
    price: 95,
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
        <div className="mt-12">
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
                  <Card className="overflow-hidden border-0 shadow-sm transition-shadow hover:shadow-md">
                    {/* Farm image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={farm.image}
                        alt={farm.name}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                        <MapPinIcon className="size-3.5" />
                        {farm.location}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <StarIcon className="size-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-medium">
                            {farm.rating}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          From ${farm.price}/season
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
