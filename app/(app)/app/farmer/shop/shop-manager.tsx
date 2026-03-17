"use client"

import * as React from "react"
import { toast } from "sonner"
import { Plus, Pencil, Trash2 } from "lucide-react"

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
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"

type Product = {
  id: string
  name: string
  category: string
  unit: string
  pricePerUnit: number
  availableQuantity: number
  status: string | null
  isOrganic: boolean | null
  farmId: string
  [key: string]: unknown
}

type Farm = {
  id: string
  name: string
}

export function ShopManager({
  initialProducts,
  farms,
  farmerId,
}: {
  initialProducts: Product[]
  farms: Farm[]
  farmerId: string
}) {
  const [products, setProducts] = React.useState<Product[]>(initialProducts)
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null)
  const [selectedFarm, setSelectedFarm] = React.useState(farms[0]?.id ?? "")
  const [status, setStatus] = React.useState("available")

  async function fetchProducts() {
    try {
      const res = await fetch("/api/products")
      if (res.ok) {
        const data = await res.json()
        setProducts(data.filter((p: Product) => p.farmId && farms.some((f) => f.id === p.farmId)))
      }
    } catch {
      // ignore
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const body = {
      farmId: selectedFarm,
      farmerId,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      unit: formData.get("unit") as string,
      pricePerUnit: parseFloat(formData.get("pricePerUnit") as string),
      availableQuantity: parseInt(formData.get("availableQuantity") as string),
      status,
      image: formData.get("image") as string,
    }

    try {
      const url = editingProduct ? `/api/products/${editingProduct.id}` : "/api/products"
      const method = editingProduct ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error("Failed to save product")

      toast.success(editingProduct ? "Product updated" : "Product added")
      setOpen(false)
      setEditingProduct(null)
      fetchProducts()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  async function deleteProduct(productId: string) {
    try {
      const res = await fetch(`/api/products/${productId}`, { method: "DELETE" })
      if (res.ok) {
        toast.success("Product deleted")
        setProducts((prev) => prev.filter((p) => p.id !== productId))
      }
    } catch {
      toast.error("Failed to delete product")
    }
  }

  const columns: Column<Product>[] = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Unit", accessor: "unit" },
    {
      header: "Price",
      accessor: (row) => `$${row.pricePerUnit.toFixed(2)}`,
    },
    { header: "Stock", accessor: (row) => row.availableQuantity.toString() },
    {
      header: "Status",
      accessor: (row) => <StatusBadge status={row.status ?? "available"} />,
    },
    {
      header: "Actions",
      accessor: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => {
              setEditingProduct(row)
              setSelectedFarm(row.farmId)
              setStatus(row.status ?? "available")
              setOpen(true)
            }}
          >
            <Pencil className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => deleteProduct(row.id)}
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
        <p className="text-sm text-muted-foreground">{products.length} product{products.length !== 1 ? "s" : ""}</p>
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setEditingProduct(null) }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Farm</Label>
                <Select value={selectedFarm} onValueChange={setSelectedFarm}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {farms.map((f) => (
                      <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-name">Product Name</Label>
                <Input id="product-name" name="name" placeholder="e.g. Fresh Tomatoes" defaultValue={editingProduct?.name} required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-desc">Description</Label>
                <Textarea id="product-desc" name="description" placeholder="Product description..." defaultValue={(editingProduct?.description as string) ?? ""} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="product-category">Category</Label>
                  <Input id="product-category" name="category" placeholder="e.g. Vegetables" defaultValue={editingProduct?.category} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product-unit">Unit</Label>
                  <Input id="product-unit" name="unit" placeholder="e.g. kg" defaultValue={editingProduct?.unit} required />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="product-price">Price per Unit ($)</Label>
                  <Input id="product-price" name="pricePerUnit" type="number" step="0.01" placeholder="5.99" defaultValue={editingProduct?.pricePerUnit} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product-qty">Available Quantity</Label>
                  <Input id="product-qty" name="availableQuantity" type="number" placeholder="100" defaultValue={editingProduct?.availableQuantity} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="low_stock">Low Stock</SelectItem>
                    <SelectItem value="sold_out">Sold Out</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-image">Image URL</Label>
                <Input id="product-image" name="image" placeholder="https://images.unsplash.com/..." defaultValue={(editingProduct?.image as string) ?? ""} />
              </div>

              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : editingProduct ? "Update Product" : "Add Product"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <DataTable columns={columns} data={products} emptyMessage="No products yet. Add your first product." />
    </div>
  )
}
