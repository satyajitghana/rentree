"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SearchIcon, SlidersHorizontalIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function FarmFilters({
  locations,
  cropTypes,
}: {
  locations: string[]
  cropTypes: string[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [search, setSearch] = React.useState(
    searchParams.get("search") ?? ""
  )

  function updateParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete("page")
    router.push(`/app/farms?${params.toString()}`)
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    updateParams("search", search)
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <form onSubmit={handleSearchSubmit} className="relative min-w-64 flex-1">
        <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search farms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </form>

      <Select
        defaultValue={searchParams.get("location") ?? "all"}
        onValueChange={(v) => updateParams("location", v)}
      >
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Location" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Locations</SelectItem>
          {locations.map((loc) => (
            <SelectItem key={loc} value={loc}>
              {loc}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        defaultValue={searchParams.get("cropType") ?? "all"}
        onValueChange={(v) => updateParams("cropType", v)}
      >
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Crop Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Crops</SelectItem>
          {cropTypes.map((ct) => (
            <SelectItem key={ct} value={ct}>
              {ct}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        defaultValue={searchParams.get("sort") ?? "rating"}
        onValueChange={(v) => updateParams("sort", v)}
      >
        <SelectTrigger className="w-36">
          <SlidersHorizontalIcon className="size-3.5" />
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="rating">Top Rated</SelectItem>
          <SelectItem value="price">Price</SelectItem>
          <SelectItem value="newest">Newest</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
