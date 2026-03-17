"use client"

import { PiShoppingCartFill, PiLeafFill, PiTagFill, PiPlantFill } from "react-icons/pi"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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

function StockDot({ status, quantity }: { status: string, quantity: number }) {
  if (status === "sold_out") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
        <span className="size-1.5 rounded-full bg-red-500" />
        Sold out
      </span>
    )
  }
  if (status === "low_stock") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
        <span className="size-1.5 rounded-full bg-amber-500" />
        Only {quantity} left
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
      <span className="size-1.5 rounded-full bg-green-500" />
      In stock
    </span>
  )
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
      unit: product.unit,
    })
  }

  return (
    <Card className={cn("group relative overflow-hidden transition-shadow hover:shadow-md", className)}>
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-muted">
            <PiPlantFill className="size-12 text-muted-foreground/30" />
          </div>
        )}

        {/* Overlaid badges */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
          {product.isOrganic && (
            <Badge className="bg-green-600/90 text-white backdrop-blur-sm">
              <PiLeafFill className="size-3" />
              Organic
            </Badge>
          )}
          <Badge variant="secondary" className="bg-white/80 text-foreground backdrop-blur-sm dark:bg-black/50 dark:text-white">
            <PiTagFill className="size-3" />
            {product.category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <CardContent className="space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-semibold leading-snug">
              {product.name}
            </h3>
            <span className="shrink-0 font-display text-lg font-bold text-primary">
              ₹{product.totalPrice.toFixed(0)}<span className="text-xs font-normal text-muted-foreground">/{product.unit}</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {product.farmName}
          </p>
        </div>

        {/* Ships badge + stock */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-green-600 dark:text-green-400">
            Ships in 2-3 days
          </span>
          <StockDot status={product.status} quantity={product.availableQuantity} />
        </div>

        <Button
          className="w-full"
          variant={isSoldOut ? "secondary" : "outline"}
          size="lg"
          disabled={isSoldOut}
          onClick={handleAddToCart}
        >
          <PiShoppingCartFill className="size-4" />
          {isSoldOut ? "Sold Out" : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  )
}
