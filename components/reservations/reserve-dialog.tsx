"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2Icon } from "lucide-react"
import { PiCalendarCheckFill, PiTruckFill } from "react-icons/pi"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type ReserveDialogProps = {
  trigger: React.ReactNode
  userId: string
  type: "plot" | "tree"
  item: {
    id: string
    name: string
    farmPrice: number
    serviceFee: number
    shippingEstimate: number
    total: number
    depositAmount: number
    estimatedHarvestDate?: string | null
    estimatedDeliveryDate?: string | null
  }
}

export function ReserveDialog({
  trigger,
  userId,
  type,
  item,
}: ReserveDialogProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  async function handleConfirm() {
    setLoading(true)
    try {
      const body: Record<string, string> = {
        userId,
        type,
      }
      if (type === "plot") body.plotId = item.id
      else body.treeId = item.id

      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Failed to create reservation" }))
        throw new Error(err.error ?? "Failed to create reservation")
      }

      const data = await res.json()
      toast.success("You're in! Welcome to the farm", {
        description: `Your ${type} has been reserved. Deposit: ₹${item.depositAmount}`,
      })
      setOpen(false)
      router.push(`/app/reservations/${data.id}`)
      router.refresh()
    } catch (err: any) {
      toast.error(err.message ?? "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">
            Reserve {item.name}
          </DialogTitle>
          <DialogDescription>
            Review the pricing breakdown and confirm your reservation.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-1.5 rounded-lg bg-muted/50 p-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Farm price</span>
              <span>₹{item.farmPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Service fee</span>
              <span>₹{item.serviceFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping estimate</span>
              <span>₹{item.shippingEstimate.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t pt-1.5 font-medium">
              <span>Total</span>
              <span>₹{item.total.toLocaleString()}</span>
            </div>
          </div>

          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-center">
            <p className="text-xs text-muted-foreground">Deposit due now</p>
            <p className="font-display text-2xl font-semibold text-primary">
              ₹{item.depositAmount.toLocaleString()}
            </p>
          </div>

          <div className="flex gap-4 text-xs text-muted-foreground">
            {item.estimatedHarvestDate && (
              <div className="flex items-center gap-1">
                <PiCalendarCheckFill className="size-3" />
                Harvest: {item.estimatedHarvestDate}
              </div>
            )}
            {item.estimatedDeliveryDate && (
              <div className="flex items-center gap-1">
                <PiTruckFill className="size-3" />
                Delivery: {item.estimatedDeliveryDate}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full sm:w-auto"
          >
            {loading && <Loader2Icon className="size-4 animate-spin" />}
            {loading ? "Reserving..." : "Confirm Reservation"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
