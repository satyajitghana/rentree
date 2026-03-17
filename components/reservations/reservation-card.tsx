import Link from "next/link"
import { CalendarIcon, MapPinIcon } from "lucide-react"
import { format } from "date-fns"

import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { Progress } from "@/components/ui/progress"

type ReservationCardProps = {
  reservation: {
    id: string
    type: string
    status: string | null
    depositPaid: number
    totalAmount: number
    seasonStart: string
    seasonEnd: string
    createdAt: string
    plot: {
      cropType: string
      image: string | null
      farmId: string
    } | null
    tree: {
      treeType: string
      treeNumber: string
      image: string | null
      farmId: string
    } | null
    farm: {
      name: string
      location: string
    } | null
    growthPercentage: number | null
  }
}

export function ReservationCard({ reservation }: ReservationCardProps) {
  const r = reservation
  const cropName = r.type === "plot" ? r.plot?.cropType : r.tree?.treeType
  const image = r.type === "plot" ? r.plot?.image : r.tree?.image
  const subtitle = r.type === "tree" && r.tree ? `Tree ${r.tree.treeNumber}` : r.type === "plot" ? "Plot Reservation" : ""

  return (
    <Link href={`/app/reservations/${r.id}`} className="group block">
      <Card className="overflow-hidden transition-shadow hover:shadow-lg hover:shadow-primary/5">
        <div className="flex">
          {image && (
            <div className="hidden w-32 shrink-0 sm:block">
              <img
                src={image}
                alt={cropName ?? "Crop"}
                className="size-full object-cover"
              />
            </div>
          )}
          <CardContent className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <h3 className="font-display text-base font-semibold">
                  {cropName ?? "Reservation"}
                </h3>
                <p className="text-xs text-muted-foreground">{subtitle}</p>
              </div>
              <StatusBadge
                status={r.status ?? "pending"}
                type="reservation"
              />
            </div>

            {r.farm && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPinIcon className="size-3.5" />
                <span>{r.farm.name}</span>
              </div>
            )}

            {r.growthPercentage != null && r.growthPercentage > 0 && (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Growth progress</span>
                  <span className="font-medium">{r.growthPercentage}%</span>
                </div>
                <Progress value={r.growthPercentage} className="h-1.5" />
              </div>
            )}

            <div className="flex items-center justify-between border-t pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <CalendarIcon className="size-3" />
                <span>
                  {format(new Date(r.seasonStart), "MMM d")} -{" "}
                  {format(new Date(r.seasonEnd), "MMM d, yyyy")}
                </span>
              </div>
              <span className="font-medium text-foreground">
                ${r.totalAmount.toLocaleString()}
              </span>
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  )
}
