"use client"

import { ExternalLink } from "lucide-react"
import { PiPackageFill, PiMapPinFill } from "react-icons/pi"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { ShipmentTracker } from "./shipment-tracker"

export type Shipment = {
  id: string
  trackingNumber?: string | null
  carrier?: string | null
  status: string
  estimatedDelivery?: string | null
  actualDelivery?: string | null
  address: string
  weight?: string | null
  createdAt: string
  reservationId: string
}

export function ShipmentCard({
  shipment,
  className,
}: {
  shipment: Shipment
  className?: string
}) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <PiPackageFill className="size-4" />
          </div>
          <div>
            <CardTitle className="text-sm">
              {shipment.trackingNumber ?? "Preparing..."}
            </CardTitle>
            {shipment.carrier && (
              <p className="text-xs text-muted-foreground">{shipment.carrier}</p>
            )}
          </div>
        </div>
        <StatusBadge status={shipment.status} type="shipment" />
      </CardHeader>

      <CardContent className="space-y-4">
        <ShipmentTracker status={shipment.status} />

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              Estimated Delivery
            </p>
            <p className="text-sm">
              {shipment.estimatedDelivery
                ? new Date(shipment.estimatedDelivery).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "Calculating..."}
            </p>
          </div>
          {shipment.actualDelivery && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Delivered On
              </p>
              <p className="text-sm">
                {new Date(shipment.actualDelivery).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          )}
          {shipment.weight && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">Weight</p>
              <p className="text-sm">{shipment.weight}</p>
            </div>
          )}
        </div>

        <div className="flex items-start gap-2 rounded-lg bg-muted/50 p-3">
          <PiMapPinFill className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">{shipment.address}</p>
        </div>

        {shipment.trackingNumber && shipment.carrier && (
          <Badge variant="outline" className="gap-1.5">
            <ExternalLink className="size-3" />
            Track with {shipment.carrier}
          </Badge>
        )}
      </CardContent>
    </Card>
  )
}
