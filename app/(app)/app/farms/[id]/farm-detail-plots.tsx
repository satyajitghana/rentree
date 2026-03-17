"use client"

import { PlotCard } from "@/components/farms/plot-card"
import { ReserveDialog } from "@/components/reservations/reserve-dialog"
import { Button } from "@/components/ui/button"

type Plot = {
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

export function FarmDetailPlots({
  plots,
  userId,
}: {
  plots: Plot[]
  userId: string
}) {
  if (plots.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No plots available at the moment. Check back soon!
      </p>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {plots.map((plot) => (
        <div key={plot.id}>
          <ReserveDialog
            userId={userId}
            type="plot"
            item={{
              id: plot.id,
              name: plot.cropType,
              farmPrice: plot.farmPrice,
              serviceFee: plot.serviceFee,
              shippingEstimate: plot.shippingEstimate,
              total: plot.priceTotal,
              depositAmount: plot.depositAmount,
              estimatedHarvestDate: plot.estimatedHarvestDate,
              estimatedDeliveryDate: plot.estimatedDeliveryDate,
            }}
            trigger={
              <div>
                <PlotCard plot={plot} />
              </div>
            }
          />
        </div>
      ))}
    </div>
  )
}
