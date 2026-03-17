"use client"

import * as React from "react"
import { toast } from "sonner"
import { Plus, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"

type Plot = {
  id: string
  name: string
  size: string
  cropType: string
  season: string
  farmPrice: number
  status: string
}

export function PlotManager({
  farmId,
  initialPlots = [],
}: {
  farmId: string
  initialPlots?: Plot[]
}) {
  const [plots, setPlots] = React.useState<Plot[]>(initialPlots)
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [editingPlot, setEditingPlot] = React.useState<Plot | null>(null)

  async function fetchPlots() {
    try {
      const res = await fetch(`/api/farms/${farmId}/plots`)
      if (res.ok) {
        const data = await res.json()
        setPlots(data)
      }
    } catch {
      // ignore
    }
  }

  React.useEffect(() => {
    if (initialPlots.length === 0) {
      fetchPlots()
    }
  }, [farmId]) // eslint-disable-line react-hooks/exhaustive-deps

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const body = {
      name: formData.get("name") as string,
      size: formData.get("size") as string,
      cropType: formData.get("cropType") as string,
      season: formData.get("season") as string,
      farmPrice: parseFloat(formData.get("farmPrice") as string),
      status: formData.get("status") as string || "available",
    }

    try {
      const res = await fetch(`/api/farms/${farmId}/plots`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPlot ? { ...body, id: editingPlot.id } : body),
      })

      if (!res.ok) throw new Error("Failed to save plot")

      toast.success(editingPlot ? "Plot updated" : "Plot added")
      setOpen(false)
      setEditingPlot(null)
      fetchPlots()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  async function deletePlot(plotId: string) {
    try {
      const res = await fetch(`/api/farms/${farmId}/plots`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _action: "delete", id: plotId }),
      })
      if (res.ok) {
        toast.success("Plot deleted")
        fetchPlots()
      }
    } catch {
      toast.error("Failed to delete plot")
    }
  }

  const columns: Column<Plot>[] = [
    { header: "Name", accessor: "name" },
    { header: "Crop", accessor: "cropType" },
    { header: "Size", accessor: "size" },
    { header: "Price", accessor: (row) => `₹${row.farmPrice}` },
    {
      header: "Status",
      accessor: (row) => <StatusBadge status={row.status} type="plot" />,
    },
    { header: "Season", accessor: "season" },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => {
              setEditingPlot(row)
              setOpen(true)
            }}
          >
            <Pencil className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => deletePlot(row.id)}
          >
            <Trash2 className="size-3" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-medium">Plots</h3>
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setEditingPlot(null) }}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="size-4" />
              Add Plot
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingPlot ? "Edit Plot" : "Add New Plot"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plot-name">Name</Label>
                <Input id="plot-name" name="name" placeholder="e.g. Plot A-1" defaultValue={editingPlot?.name} required />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="plot-crop">Crop Type</Label>
                  <Input id="plot-crop" name="cropType" placeholder="e.g. Tomatoes" defaultValue={editingPlot?.cropType} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plot-size">Size</Label>
                  <Input id="plot-size" name="size" placeholder="e.g. 500 sqft" defaultValue={editingPlot?.size} required />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="plot-price">Price (₹)</Label>
                  <Input id="plot-price" name="farmPrice" type="number" step="0.01" placeholder="150" defaultValue={editingPlot?.farmPrice} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plot-season">Season</Label>
                  <Input id="plot-season" name="season" placeholder="e.g. Spring 2026" defaultValue={editingPlot?.season} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select name="status" defaultValue={editingPlot?.status ?? "available"}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="reserved">Reserved</SelectItem>
                    <SelectItem value="growing">Growing</SelectItem>
                    <SelectItem value="harvesting">Harvesting</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : editingPlot ? "Update Plot" : "Add Plot"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable columns={columns} data={plots} emptyMessage="No plots yet. Add your first plot." />
    </div>
  )
}
