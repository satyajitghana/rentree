"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

export function HarvestForm({
  reservationId,
  open,
  onOpenChange,
  onSuccess,
}: {
  reservationId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
}) {
  const [loading, setLoading] = React.useState(false)
  const [quality, setQuality] = React.useState("standard")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const body = {
      reservationId,
      yieldAmount: formData.get("yieldAmount") as string,
      quality,
      notes: formData.get("notes") as string,
      photo: formData.get("photo") as string,
      shipDate: formData.get("shipDate") as string,
    }

    try {
      const res = await fetch("/api/harvests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error("Failed to record harvest")

      toast.success("Harvest recorded. Time to share the bounty")
      onOpenChange(false)
      onSuccess?.()
    } catch {
      toast.error("That didn't go through. Give it another try?")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Record Harvest</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="harvest-yield">Yield Amount</Label>
            <Input
              id="harvest-yield"
              name="yieldAmount"
              placeholder="e.g. 45 kg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Quality</Label>
            <Select value={quality} onValueChange={setQuality}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="premium">Premium</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="mixed">Mixed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="harvest-notes">Notes</Label>
            <Textarea
              id="harvest-notes"
              name="notes"
              placeholder="Quality notes, special handling instructions..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="harvest-photo">Photo URL</Label>
            <Input
              id="harvest-photo"
              name="photo"
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="harvest-ship-date">Ship Date</Label>
            <Input
              id="harvest-ship-date"
              name="shipDate"
              type="date"
            />
          </div>

          <DialogFooter>
            <Button type="submit" disabled={loading}>
              {loading ? "Recording..." : "Record Harvest"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
