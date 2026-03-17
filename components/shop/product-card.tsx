"use client"

import { ShoppingCart, Leaf, Clock, Tag } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { addToCart } from "@/lib/cart"

export type Product = {
  id: string
  name: string
  farmName: string
  farmId: string
  category: string
  pricePerUnit: number
  unit: string
  totalPrice: number
  isOrganic: boolean
  image?: string | null
  status: string
  availableQuantity: number
  description?: string | null
}

export function ProductCard({
  product,
  className,
}: {
  product: Product
  className?: string
}) {
  const isSoldOut = product.status === "sold_out"

  function handleAddToCart() {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.totalPrice,
      image: product.image ?? undefined,
      farmName: product.farmName,
    })
  }

  return (
    <Card className={cn("group relative overflow-hidden", className)}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={
            product.image ??
            "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80&fit=crop"
          }
          alt={product.name}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
          {product.isOrganic && (
            <Badge className="bg-green-600 text-white">
              <Leaf className="size-3" />
              Organic
            </Badge>
          )}
          <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300">
            <Clock className="size-3" />
            Ships in 2-3 days
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <StatusBadge status={product.status} />
        </div>
      </div>

      <CardContent className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-semibold leading-snug">
              {product.name}
            </h3>
            <span className="shrink-0 font-display text-lg font-bold text-primary">
              ${product.totalPrice.toFixed(2)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {product.farmName} &middot; per {product.unit}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Tag className="size-3" />
            {product.category}
          </Badge>
          {product.status === "low_stock" && (
            <span className="text-xs text-amber-600 dark:text-amber-400">
              Only {product.availableQuantity} left
            </span>
          )}
        </div>

        <Button
          className="w-full"
          size="lg"
          disabled={isSoldOut}
          onClick={handleAddToCart}
        >
          <ShoppingCart className="size-4" />
          {isSoldOut ? "Sold Out" : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  )
}
