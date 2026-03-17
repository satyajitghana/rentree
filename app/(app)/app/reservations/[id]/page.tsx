import { notFound } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeftIcon,
  MapPinIcon,
  CalendarIcon,
  TruckIcon,
  PackageIcon,
} from "lucide-react"
import { format } from "date-fns"

import { getReservationById } from "@/lib/db/queries"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { ReservationTimeline } from "@/components/reservations/reservation-timeline"
import { CropUpdateCard } from "@/components/reservations/crop-update-card"
import { PaymentSummary } from "@/components/reservations/payment-summary"

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function ReservationDetailPage({ params }: PageProps) {
  const { id } = await params
  const reservation = await getReservationById(id)

  if (!reservation) notFound()

  const r = reservation
  const cropName =
    r.type === "plot" ? r.plot?.cropType : r.tree?.treeType
  const image = r.type === "plot" ? r.plot?.image : r.tree?.image

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/app/reservations">
          <ArrowLeftIcon className="size-3.5" />
          Back to Reservations
        </Link>
      </Button>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              {cropName ?? "Reservation"}
            </h1>
            <StatusBadge
              status={r.status ?? "pending"}
              type="reservation"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {r.farm && (
              <div className="flex items-center gap-1">
                <MapPinIcon className="size-3.5" />
                {r.farm.name}
              </div>
            )}
            <div className="flex items-center gap-1">
              <CalendarIcon className="size-3.5" />
              {format(new Date(r.seasonStart), "MMM d")} -{" "}
              {format(new Date(r.seasonEnd), "MMM d, yyyy")}
            </div>
          </div>
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column - Timeline + Updates */}
        <div className="space-y-6 lg:col-span-2">
          {/* Crop image */}
          {image && (
            <div className="aspect-[2/1] overflow-hidden rounded-xl">
              <img
                src={image}
                alt={cropName ?? "Crop"}
                className="size-full object-cover"
              />
            </div>
          )}

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Reservation Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ReservationTimeline
                currentStatus={r.status ?? "pending"}
                createdAt={r.createdAt}
              />
            </CardContent>
          </Card>

          {/* Crop Updates */}
          {r.cropUpdates.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-lg font-semibold">
                Crop Updates ({r.cropUpdates.length})
              </h2>
              {r.cropUpdates.map((update) => (
                <CropUpdateCard key={update.id} update={update} />
              ))}
            </div>
          )}
        </div>

        {/* Right column - Payment + Farm + Shipment */}
        <div className="space-y-4">
          <PaymentSummary
            depositPaid={r.depositPaid}
            remainingAmount={r.remainingAmount}
            totalAmount={r.totalAmount}
            adjustedAmount={r.adjustedAmount}
            creditAmount={r.creditAmount}
          />

          {/* Farm info */}
          {r.farm && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Farm</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-medium">{r.farm.name}</p>
                <p className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPinIcon className="size-3.5" />
                  {r.farm.location}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Harvest info */}
          {r.harvest && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <PackageIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-sm">Harvest</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Yield</span>
                  <span>{r.harvest.yieldAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quality</span>
                  <span className="capitalize">{r.harvest.quality}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span>
                    {format(new Date(r.harvest.harvestDate), "MMM d, yyyy")}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Shipment tracker */}
          {r.shipment && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TruckIcon className="size-4 text-muted-foreground" />
                    <CardTitle className="text-sm">Shipment</CardTitle>
                  </div>
                  <StatusBadge
                    status={r.shipment.status ?? "preparing"}
                    type="shipment"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                {r.shipment.carrier && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Carrier</span>
                    <span>{r.shipment.carrier}</span>
                  </div>
                )}
                {r.shipment.trackingNumber && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tracking #</span>
                    <span className="font-mono text-xs">
                      {r.shipment.trackingNumber}
                    </span>
                  </div>
                )}
                {r.shipment.estimatedDelivery && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Est. delivery</span>
                    <span>
                      {format(
                        new Date(r.shipment.estimatedDelivery),
                        "MMM d, yyyy"
                      )}
                    </span>
                  </div>
                )}
                {r.shipment.weight && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Weight</span>
                    <span>{r.shipment.weight}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
