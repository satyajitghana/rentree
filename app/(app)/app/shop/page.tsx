"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"

import { PageHeader } from "@/components/shared/page-header"
import { ShopFilters } from "@/components/shop/shop-filters"
import { ProductCard, type Product } from "@/components/shop/product-card"
import { CartIndicator } from "@/components/shop/cart-sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { ShoppingBasket } from "lucide-react"

export default function ShopPage() {
  const searchParams = useSearchParams()
  const [products, setProducts] = React.useState<Product[]>([])
  const [loading, setLoading] = React.useState(true)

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
      <PageHeader
        title="Farm Shop"
        description="Fresh produce, ready to ship in 2-3 days"
      />

      <React.Suspense fallback={null}>
        <ShopFilters />
      </React.Suspense>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[4/3] w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-muted">
            <ShoppingBasket className="size-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-lg font-semibold">
            No products found
          </h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Try adjusting your filters or check back later for fresh produce
            from our partner farms.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <CartIndicator />
    </div>
  )
}
