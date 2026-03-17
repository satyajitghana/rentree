import {
  CalendarIcon,
  TruckIcon,
  SproutIcon,
  RulerIcon,
} from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"

type PlotCardProps = {
  plot: {
    id: string
    name: string
    size: string
    cropType: string
    season: string
    farmPrice: number
    serviceFee: number
    shippingEstimate: number
    priceTotal: number
    depositAmount: number
    status: string | null
    estimatedHarvestDate: string | null
    estimatedDeliveryDate: string | null
    image: string | null
  }
  onReserve?: (plotId: string) => void
}

export function PlotCard({ plot, onReserve }: PlotCardProps) {
  const isAvailable = plot.status === "available"

  return (
    <Card>
      {plot.image && (
        <div className="aspect-[3/2] overflow-hidden">
          <img
            src={plot.image}
            alt={plot.cropType}
            className="size-full object-cover"
          />
        </div>
      )}
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-display">{plot.cropType}</CardTitle>
          <StatusBadge status={plot.status ?? "available"} type="plot" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <RulerIcon className="size-3.5" />
            <span>{plot.size}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <SproutIcon className="size-3.5" />
            <span>{plot.season}</span>
          </div>
          {plot.estimatedHarvestDate && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <CalendarIcon className="size-3.5" />
              <span>Harvest: {plot.estimatedHarvestDate}</span>
            </div>
          )}
          {plot.estimatedDeliveryDate && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <TruckIcon className="size-3.5" />
              <span>Delivery: {plot.estimatedDeliveryDate}</span>
            </div>
          )}
        </div>

        <div className="space-y-1 rounded-lg bg-muted/50 p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Farm price</span>
            <span>${plot.farmPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service fee</span>
            <span>${plot.serviceFee.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping est.</span>
            <span>${plot.shippingEstimate.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-t pt-1 font-medium">
            <span>Total</span>
            <span>${plot.priceTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-primary">
            <span className="font-medium">Deposit due now</span>
            <span className="font-semibold">${plot.depositAmount.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
      {isAvailable && (
        <CardFooter>
          <Button
            className="w-full"
            onClick={() => onReserve?.(plot.id)}
          >
            Reserve This Plot
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
