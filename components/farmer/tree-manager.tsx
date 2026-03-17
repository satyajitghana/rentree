"use client"

import * as React from "react"
import { toast } from "sonner"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { PiQrCodeFill } from "react-icons/pi"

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
import { QrCodeDisplay } from "@/components/shared/qr-code-display"

type Tree = {
  id: string
  treeNumber: string
  treeType: string
  qrCode: string
  estimatedYield: string | null
  farmPrice: number
  status: string
}

export function TreeManager({
  farmId,
  initialTrees = [],
}: {
  farmId: string
  initialTrees?: Tree[]
}) {
  const [trees, setTrees] = React.useState<Tree[]>(initialTrees)
  const [open, setOpen] = React.useState(false)
  const [qrOpen, setQrOpen] = React.useState(false)
  const [selectedQr, setSelectedQr] = React.useState("")
  const [loading, setLoading] = React.useState(false)

  async function fetchTrees() {
    try {
      const res = await fetch(`/api/farms/${farmId}/trees`)
      if (res.ok) {
        const data = await res.json()
        setTrees(data)
      }
    } catch {
      // ignore
    }
  }

  React.useEffect(() => {
    if (initialTrees.length === 0) {
      fetchTrees()
    }
  }, [farmId]) // eslint-disable-line react-hooks/exhaustive-deps

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const body = {
      treeNumber: formData.get("treeNumber") as string,
      treeType: formData.get("treeType") as string,
      estimatedYield: formData.get("estimatedYield") as string,
      farmPrice: parseFloat(formData.get("farmPrice") as string),
      status: formData.get("status") as string || "available",
    }

    try {
      const res = await fetch(`/api/farms/${farmId}/trees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error("Failed to save tree")

      toast.success("Tree added")
      setOpen(false)
      fetchTrees()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  async function deleteTree(treeId: string) {
    try {
      const res = await fetch(`/api/farms/${farmId}/trees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _action: "delete", id: treeId }),
      })
      if (res.ok) {
        toast.success("Tree deleted")
        fetchTrees()
      }
    } catch {
      toast.error("Failed to delete tree")
    }
  }

  const columns: Column<Tree>[] = [
    { header: "Tree #", accessor: "treeNumber" },
    { header: "Type", accessor: "treeType" },
    {
      header: "QR Code",
      accessor: (row) => (
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={() => {
            setSelectedQr(row.qrCode)
            setQrOpen(true)
          }}
        >
          <PiQrCodeFill className="size-4" />
        </Button>
      ),
    },
    { header: "Est. Yield", accessor: (row) => row.estimatedYield ?? "-" },
    { header: "Price", accessor: (row) => `₹${row.farmPrice}` },
    {
      header: "Status",
      accessor: (row) => <StatusBadge status={row.status} type="tree" />,
    },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-xs" onClick={() => deleteTree(row.id)}>
            <Trash2 className="size-3" />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-medium">Trees</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="size-4" />
              Add Tree
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Tree</DialogTitle>
            </DialogHeader>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tree-number">Tree Number</Label>
                  <Input id="tree-number" name="treeNumber" placeholder="e.g. MNG-001" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tree-type">Tree Type</Label>
                  <Input id="tree-type" name="treeType" placeholder="e.g. Mango (Alphonso)" required />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tree-yield">Estimated Yield</Label>
                  <Input id="tree-yield" name="estimatedYield" placeholder="e.g. 80-100 kg" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tree-price">Price per Season (₹)</Label>
                  <Input id="tree-price" name="farmPrice" type="number" step="0.01" placeholder="250" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select name="status" defaultValue="available">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="rented">Rented</SelectItem>
                    <SelectItem value="fruiting">Fruiting</SelectItem>
                    <SelectItem value="harvesting">Harvesting</SelectItem>
                    <SelectItem value="dormant">Dormant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Add Tree"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable columns={columns} data={trees} emptyMessage="No trees yet. Add your first tree." />

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="sm:max-w-xs">
          <DialogHeader>
            <DialogTitle>QR Code</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center py-4">
            <QrCodeDisplay value={selectedQr} size={200} />
          </div>
          <p className="text-center text-xs text-muted-foreground">{selectedQr}</p>
        </DialogContent>
      </Dialog>
    </div>
  )
}
