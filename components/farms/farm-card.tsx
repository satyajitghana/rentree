import Link from "next/link"
import { PiMapPinFill, PiStarFill, PiLeafFill } from "react-icons/pi"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type FarmCardProps = {
  farm: {
    id: string
    name: string
    location: string
    images: string
    rating: number | null
    reviewCount: number | null
    isOrganic: boolean | null
    description: string
  }
  plotCount: number
  treeCount: number
  minPrice: number | null
  maxPrice: number | null
  className?: string
}

export function FarmCard({
  farm,
  plotCount,
  treeCount,
  minPrice,
  maxPrice,
  className,
}: FarmCardProps) {
  const images: string[] = JSON.parse(farm.images || "[]")
  const heroImage = images[0] ?? "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop"
  const available = plotCount + treeCount

  return (
    <Link href={`/app/farms/${farm.id}`} className={cn("group block", className)}>
      <Card className="overflow-hidden transition-shadow hover:shadow-lg hover:shadow-primary/5">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={heroImage}
            alt={farm.name}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {farm.isOrganic && (
            <Badge className="absolute top-3 left-3 bg-green-600 text-white">
              <PiLeafFill className="size-3" />
              Organic
            </Badge>
          )}
        </div>
        <CardContent className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-semibold leading-snug">
              {farm.name}
            </h3>
            {farm.rating != null && farm.rating > 0 && (
              <div className="flex shrink-0 items-center gap-1 text-sm">
                <PiStarFill className="size-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium">{farm.rating.toFixed(1)}</span>
                {farm.reviewCount != null && farm.reviewCount > 0 && (
                  <span className="text-muted-foreground">
                    ({farm.reviewCount})
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <PiMapPinFill className="size-3.5 shrink-0" />
            <span className="truncate">{farm.location}</span>
          </div>

          <div className="flex items-center justify-between border-t pt-2 text-sm">
            <span className="text-muted-foreground">
              {available > 0 ? (
                <>
                  <span className="font-medium text-foreground">{available}</span>{" "}
                  {available === 1 ? "spot" : "spots"} available
                </>
              ) : (
                "Fully booked"
              )}
            </span>
            {minPrice != null && (
              <span className="font-medium text-primary">
                From ₹{minPrice.toLocaleString()}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
