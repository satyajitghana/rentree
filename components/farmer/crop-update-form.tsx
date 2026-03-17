"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Reservation = {
  id: string
  label: string
}

export function CropUpdateForm({
  reservations = [],
}: {
  reservations?: Reservation[]
}) {
  const [loading, setLoading] = React.useState(false)
  const [growth, setGrowth] = React.useState([50])
  const [selectedReservation, setSelectedReservation] = React.useState("")
  const [updateType, setUpdateType] = React.useState("update")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!selectedReservation) {
      toast.error("Please select a reservation")
      return
    }

    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const body = {
      type: updateType,
      title: formData.get("title") as string,
      notes: formData.get("notes") as string,
      growthPercentage: growth[0],
      photo: formData.get("photo") as string,
    }

    try {
      const res = await fetch(`/api/reservations/${selectedReservation}/updates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error("Failed to post update")

      toast.success("Update posted. Your customers will love seeing this")
      e.currentTarget.reset()
      setGrowth([50])
      setSelectedReservation("")
      setUpdateType("update")
    } catch {
      toast.error("That didn't go through. Give it another try?")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display">Post Crop Update</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label>Reservation</Label>
            <Select value={selectedReservation} onValueChange={setSelectedReservation}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a reservation" />
              </SelectTrigger>
              <SelectContent>
                {reservations.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Update Type</Label>
            <Select value={updateType} onValueChange={setUpdateType}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="update">Update</SelectItem>
                <SelectItem value="milestone">Milestone</SelectItem>
                <SelectItem value="issue">Issue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-title">Title</Label>
            <Input
              id="update-title"
              name="title"
              placeholder="e.g. Seedlings sprouting nicely"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-notes">Notes</Label>
            <Textarea
              id="update-notes"
              name="notes"
              placeholder="Detailed notes about the crop progress..."
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Growth Percentage</Label>
              <span className="text-sm font-medium text-primary">{growth[0]}%</span>
            </div>
            <Slider
              value={growth}
              onValueChange={setGrowth}
              min={0}
              max={100}
              step={5}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="update-photo">Photo URL</Label>
            <Input
              id="update-photo"
              name="photo"
              placeholder="https://images.unsplash.com/..."
            />
            <p className="text-xs text-muted-foreground">
              Use an Unsplash URL for demo purposes
            </p>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Posting..." : "Post Update"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
