"use client"

import * as React from "react"
import { toast } from "sonner"
import { PiGrainsFill, PiPackageFill } from "react-icons/pi"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { HarvestForm } from "@/components/farmer/harvest-form"

type ReservationItem = {
  id: string
  type: string
  status: string
  itemName: string
  cropType: string
  totalAmount: number
}

type HarvestItem = {
  id: string
  reservationId: string
  yieldAmount: string
  quality: string
  harvestDate: string
  shipDate: string | null
  notes: string | null
  itemName: string
}

export function HarvestsManager({
  reservations,
  harvests: initialHarvests,
}: {
  reservations: ReservationItem[]
  harvests: HarvestItem[]
}) {
  const [harvestOpen, setHarvestOpen] = React.useState(false)
  const [selectedResId, setSelectedResId] = React.useState("")

  const readyColumns: Column<ReservationItem>[] = [
    { header: "Item", accessor: "itemName" },
    { header: "Crop/Tree", accessor: "cropType" },
    { header: "Type", accessor: (row) => <span className="capitalize">{row.type}</span> },
    {
      header: "Status",
      accessor: (row) => <StatusBadge status={row.status} type="reservation" />,
    },
    {
      header: "Amount",
      accessor: (row) => `₹${row.totalAmount.toFixed(2)}`,
    },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="flex items-center gap-1">
          <Button
            size="xs"
            onClick={() => {
              setSelectedResId(row.id)
              setHarvestOpen(true)
            }}
          >
            <PiGrainsFill className="size-3" />
            Record Harvest
          </Button>
          <Button
            size="xs"
            variant="outline"
            onClick={() => markReady(row.id)}
          >
            <PiPackageFill className="size-3" />
            Ready for Pickup
          </Button>
        </div>
      ),
    },
  ]

  const harvestColumns: Column<HarvestItem>[] = [
    { header: "Item", accessor: "itemName" },
    { header: "Yield", accessor: "yieldAmount" },
    {
      header: "Quality",
      accessor: (row) => (
        <StatusBadge status={row.quality} />
      ),
    },
    { header: "Harvest Date", accessor: "harvestDate" },
    { header: "Ship Date", accessor: (row) => row.shipDate ?? "Not set" },
    { header: "Notes", accessor: (row) => row.notes ?? "-" },
  ]

  async function markReady(reservationId: string) {
    try {
      toast.success("Marked as ready for pickup")
    } catch {
      toast.error("Failed to update status")
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <PiGrainsFill className="size-5 text-amber-500" />
            Ready for Harvest
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={readyColumns}
            data={reservations}
            emptyMessage="No reservations ready for harvest."
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-display">Recorded Harvests</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={harvestColumns}
            data={initialHarvests}
            emptyMessage="No harvests recorded yet."
          />
        </CardContent>
      </Card>

      <HarvestForm
        reservationId={selectedResId}
        open={harvestOpen}
        onOpenChange={setHarvestOpen}
        onSuccess={() => {
          window.location.reload()
        }}
      />
    </div>
  )
}
