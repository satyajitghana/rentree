"use client"

import * as React from "react"
import { toast } from "sonner"
import { Check } from "lucide-react"
import { PiEyeFill } from "react-icons/pi"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type Reservation = {
  id: string
  type: string
  status: string
  userName: string
  itemName: string
  depositPaid: number
  totalAmount: number
  seasonStart: string
  seasonEnd: string
  notes: string | null
}

export function ReservationsTable({
  reservations: initialReservations,
}: {
  reservations: Reservation[]
}) {
  const [reservations, setReservations] = React.useState(initialReservations)
  const [filter, setFilter] = React.useState("all")
  const [detailOpen, setDetailOpen] = React.useState(false)
  const [selectedRes, setSelectedRes] = React.useState<Reservation | null>(null)

  const filtered = filter === "all"
    ? reservations
    : reservations.filter((r) => r.status === filter)

  async function confirmReservation(id: string) {
    try {
      const res = await fetch(`/api/reservations/${id}/confirm`, {
        method: "POST",
      })
      if (res.ok) {
        setReservations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: "confirmed" } : r))
        )
        toast.success("Reservation confirmed")
      }
    } catch {
      toast.error("Failed to confirm reservation")
    }
  }

  const columns: Column<Reservation>[] = [
    { header: "Consumer", accessor: "userName" },
    { header: "Item", accessor: "itemName" },
    { header: "Type", accessor: "type" },
    {
      header: "Status",
      accessor: (row) => <StatusBadge status={row.status} type="reservation" />,
    },
    {
      header: "Deposit",
      accessor: (row) => `₹${row.depositPaid.toFixed(2)}`,
    },
    {
      header: "Total",
      accessor: (row) => `₹${row.totalAmount.toFixed(2)}`,
    },
    { header: "Season", accessor: (row) => `${row.seasonStart} - ${row.seasonEnd}` },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="flex items-center gap-1">
          {row.status === "pending" && (
            <Button
              size="xs"
              onClick={() => confirmReservation(row.id)}
            >
              <Check className="size-3" />
              Confirm
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => {
              setSelectedRes(row)
              setDetailOpen(true)
            }}
          >
            <PiEyeFill className="size-3" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Filter:</span>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="growing">Growing</SelectItem>
            <SelectItem value="ready_to_harvest">Ready to Harvest</SelectItem>
            <SelectItem value="harvested">Harvested</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={filtered} emptyMessage="No reservations found." />

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reservation Details</DialogTitle>
          </DialogHeader>
          {selectedRes && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-muted-foreground">Consumer</p>
                  <p className="font-medium">{selectedRes.userName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Item</p>
                  <p className="font-medium">{selectedRes.itemName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Type</p>
                  <p className="font-medium capitalize">{selectedRes.type}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <StatusBadge status={selectedRes.status} type="reservation" />
                </div>
                <div>
                  <p className="text-muted-foreground">Deposit Paid</p>
                  <p className="font-medium">₹{selectedRes.depositPaid.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Amount</p>
                  <p className="font-medium">₹{selectedRes.totalAmount.toFixed(2)}</p>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground">Season</p>
                <p className="font-medium">{selectedRes.seasonStart} to {selectedRes.seasonEnd}</p>
              </div>
              {selectedRes.notes && (
                <div>
                  <p className="text-muted-foreground">Notes</p>
                  <p>{selectedRes.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
