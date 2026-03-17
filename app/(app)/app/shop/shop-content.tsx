"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  PiShoppingCartFill,
  PiStorefrontFill,
  PiCarrotFill,
  PiOrangeFill,
  PiGrainsFill,
  PiFlowerFill,
  PiDropFill,
  PiCowFill,
  PiLeafFill,
} from "react-icons/pi"
import { ArrowUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { ProductCard, type Product } from "@/components/shop/product-card"
import { CartIndicator } from "@/components/shop/cart-sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

const CATEGORIES = [
  { label: "All", value: "All", icon: PiStorefrontFill },
  { label: "Vegetables", value: "Vegetables", icon: PiCarrotFill },
  { label: "Fruits", value: "Fruits", icon: PiOrangeFill },
  { label: "Grains", value: "Grains", icon: PiGrainsFill },
  { label: "Herbs", value: "Herbs", icon: PiFlowerFill },
  { label: "Honey", value: "Honey", icon: PiDropFill },
  { label: "Dairy", value: "Dairy", icon: PiCowFill },
] as const

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name", label: "Name A-Z" },
] as const

export function ShopContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [products, setProducts] = React.useState<Product[]>([])
  const [loading, setLoading] = React.useState(true)

  const currentCategory = searchParams.get("category") ?? "All"
  const currentOrganic = searchParams.get("organic") === "true"
  const currentSort = searchParams.get("sort") ?? "newest"
  const currentMinPrice = Number(searchParams.get("minPrice") ?? 0)
  const currentMaxPrice = Number(searchParams.get("maxPrice") ?? 100)

  const [priceRange, setPriceRange] = React.useState([currentMinPrice, currentMaxPrice])

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "" || value === "All" || value === "false") {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    }
    router.push(`?${params.toString()}`, { scroll: false })
  }

  function handlePriceCommit(values: number[]) {
    updateParams({
      minPrice: values[0] > 0 ? String(values[0]) : null,
      maxPrice: values[1] < 100 ? String(values[1]) : null,
    })
  }

  React.useEffect(() => {
    let cancelled = false
    setLoading(true)

    const params = new URLSearchParams()
    const category = searchParams.get("category")
    const organic = searchParams.get("organic")
    const minPrice = searchParams.get("minPrice")
    const maxPrice = searchParams.get("maxPrice")
    const sort = searchParams.get("sort")

    if (category) params.set("category", category)
    if (organic) params.set("organic", organic)
    if (minPrice) params.set("minPrice", minPrice)
    if (maxPrice) params.set("maxPrice", maxPrice)
    if (sort) params.set("sort", sort)

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setProducts(data)
      })
      .catch(() => {
        if (!cancelled) setProducts([])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [searchParams])

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 px-6 py-8 text-white shadow-lg sm:px-10 sm:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="relative flex items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Farm Shop
            </h1>
            <p className="max-w-md text-sm text-emerald-100/90 sm:text-base">
              Fresh produce, picked at peak ripeness. Ready to ship in 2-3 days.
            </p>
          </div>
          <div className="hidden shrink-0 sm:block">
            <div className="flex size-20 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
              <PiStorefrontFill className="size-10 text-emerald-100" />
            </div>
          </div>
        </div>
      </div>

      {/* Category Quick-Nav */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon
          const isActive = currentCategory === cat.value
          return (
            <button
              key={cat.value}
              onClick={() => updateParams({ category: cat.value })}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4" />
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Compact Filters Row */}
      <div className="flex flex-wrap items-end gap-4 rounded-xl border border-border/50 bg-card/50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Switch
            id="organic-toggle"
            checked={currentOrganic}
            onCheckedChange={(checked) =>
              updateParams({ organic: checked ? "true" : null })
            }
          />
          <Label htmlFor="organic-toggle" className="flex items-center gap-1.5 text-sm">
            <PiLeafFill className="size-3.5 text-green-600" />
            Organic
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="size-3.5 text-muted-foreground" />
          <Select
            value={currentSort}
            onValueChange={(value) => updateParams({ sort: value })}
          >
            <SelectTrigger className="h-8 w-[160px] text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex min-w-[180px] flex-1 items-center gap-3">
          <Label className="shrink-0 text-xs text-muted-foreground">
            ₹{priceRange[0]}&ndash;₹{priceRange[1]}
          </Label>
          <Slider
            min={0}
            max={100}
            step={5}
            value={priceRange}
            onValueChange={setPriceRange}
            onValueCommit={handlePriceCommit}
            className="flex-1"
          />
        </div>
      </div>

      {/* Product Grid / Loading / Empty */}
      {loading ? (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border bg-card">
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="space-y-3 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <div className="flex items-center justify-between">
                  <Skeleton className="h-3 w-1/3" />
                  <Skeleton className="h-5 w-16" />
                </div>
                <Skeleton className="h-9 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/30">
            <PiStorefrontFill className="size-9 text-emerald-400" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-semibold">
              Nothing here right now
            </h3>
            <p className="mx-auto max-w-sm text-sm text-muted-foreground">
              Try adjusting your filters, or check back soon. New harvests
              arrive regularly from our partner farms.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <CartIndicator />
    </div>
  )
}
