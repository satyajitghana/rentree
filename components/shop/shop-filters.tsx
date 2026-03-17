"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Filter, ArrowUpDown } from "lucide-react"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

const CATEGORIES = [
  "All",
  "Vegetables",
  "Fruits",
  "Grains",
  "Herbs",
  "Honey",
  "Dairy",
] as const

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name", label: "Name A-Z" },
] as const

export function ShopFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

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

  function handleReset() {
    router.push("/app/shop", { scroll: false })
    setPriceRange([0, 100])
  }

  const hasFilters =
    currentCategory !== "All" ||
    currentOrganic ||
    currentSort !== "newest" ||
    currentMinPrice > 0 ||
    currentMaxPrice < 100

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 ring-1 ring-foreground/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Filter className="size-4 text-muted-foreground" />
          Filters
        </div>
        {hasFilters && (
          <Button variant="ghost" size="xs" onClick={handleReset}>
            Reset
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Category */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Category</Label>
          <Select
            value={currentCategory}
            onValueChange={(value) => updateParams({ category: value })}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            <ArrowUpDown className="inline size-3" /> Sort by
          </Label>
          <Select
            value={currentSort}
            onValueChange={(value) => updateParams({ sort: value })}
          >
            <SelectTrigger className="w-full">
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

        {/* Price Range */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            Price: ${priceRange[0]} &ndash; ${priceRange[1]}
          </Label>
          <div className="px-1 pt-2">
            <Slider
              min={0}
              max={100}
              step={5}
              value={priceRange}
              onValueChange={setPriceRange}
              onValueCommit={handlePriceCommit}
            />
          </div>
        </div>

        {/* Organic toggle */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Organic only</Label>
          <div className="flex items-center gap-2 pt-1.5">
            <Switch
              checked={currentOrganic}
              onCheckedChange={(checked) =>
                updateParams({ organic: checked ? "true" : null })
              }
            />
            <span className="text-sm text-muted-foreground">
              {currentOrganic ? "On" : "Off"}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
