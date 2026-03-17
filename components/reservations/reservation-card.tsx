import Link from "next/link"
import { PiCalendarCheckFill, PiMapPinFill, PiPlantFill } from "react-icons/pi"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"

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

const GROWTH_STAGES = [
  { label: "Planted", min: 0 },
  { label: "Sprouting", min: 10 },
  { label: "Growing", min: 25 },
  { label: "Flowering", min: 50 },
  { label: "Fruiting", min: 75 },
  { label: "Harvest ready", min: 95 },
] as const

function getGrowthStage(pct: number) {
  let label: string = GROWTH_STAGES[0].label
  let index = 0
  for (let i = GROWTH_STAGES.length - 1; i >= 0; i--) {
    if (pct >= GROWTH_STAGES[i].min) {
      label = GROWTH_STAGES[i].label
      index = i
      break
    }
  }
  return { label, index }
}

export function ReservationCard({ reservation }: ReservationCardProps) {
  const r = reservation
  const cropName = r.type === "plot" ? r.plot?.cropType : r.tree?.treeType
  const image = r.type === "plot" ? r.plot?.image : r.tree?.image
  const subtitle =
    r.type === "tree" && r.tree
      ? `Tree ${r.tree.treeNumber}`
      : r.type === "plot"
        ? "Plot Reservation"
        : ""

  const showGrowth =
    r.growthPercentage != null &&
    r.growthPercentage > 0 &&
    r.status !== "cancelled" &&
    r.status !== "completed"
  const stage = showGrowth ? getGrowthStage(r.growthPercentage!) : null

  return (
    <Link href={`/app/reservations/${r.id}`} className="group block h-full">
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-md">
        <div className="flex h-full">
          {/* Thumbnail */}
          <div className="relative w-24 shrink-0 overflow-hidden bg-muted sm:w-28">
            {image ? (
              <img
                src={image}
                alt={cropName ?? "Crop"}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex size-full items-center justify-center">
                <PiPlantFill className="size-8 text-muted-foreground/20" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
            {/* Top row: title + status */}
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate font-display text-sm font-semibold capitalize text-foreground sm:text-base">
                  {cropName ?? "Reservation"}
                </h3>
                <p className="text-[11px] text-muted-foreground">{subtitle}</p>
              </div>
              <StatusBadge
                status={r.status ?? "pending"}
                type="reservation"
              />
            </div>

            {/* Farm name */}
            {r.farm && (
              <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <PiMapPinFill className="size-3 shrink-0" />
                <span className="truncate">{r.farm.name}</span>
              </div>
            )}

            {/* Growth stage indicator */}
            {showGrowth && stage && (
              <div className="mt-2 space-y-1.5">
                {/* Stage dots */}
                <div className="flex items-center gap-1">
                  {GROWTH_STAGES.map((s, i) => (
                    <div
                      key={s.label}
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-colors",
                        i <= stage.index
                          ? "bg-emerald-500"
                          : "bg-muted"
                      )}
                    />
                  ))}
                </div>
                {/* Stage label */}
                <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {stage.label}
                </p>
              </div>
            )}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Footer — date + price */}
            <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground sm:text-xs">
              <div className="flex items-center gap-1">
                <PiCalendarCheckFill className="size-3 shrink-0" />
                <span>
                  {format(new Date(r.seasonStart), "MMM d")} –{" "}
                  {format(new Date(r.seasonEnd), "MMM d, yyyy")}
                </span>
              </div>
              <span className="font-display text-xs font-semibold text-foreground sm:text-sm">
                ₹{r.totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
