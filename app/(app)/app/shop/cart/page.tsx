"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react"
import { PiShoppingBagFill } from "react-icons/pi"

import { PageHeader } from "@/components/shared/page-header"
import { CheckoutForm } from "@/components/shop/checkout-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  getCart,
  updateQuantity,
  removeFromCart,
  type CartItem,
} from "@/lib/cart"

export default function CartPage() {
  const [items, setItems] = React.useState<CartItem[]>([])

  const refresh = React.useCallback(() => {
    setItems(getCart())
  }, [])

  React.useEffect(() => {
    refresh()
    window.addEventListener("cart-updated", refresh)
    return () => window.removeEventListener("cart-updated", refresh)
  }, [refresh])

  function handleQuantity(productId: string, delta: number) {
    const item = items.find((i) => i.productId === productId)
    if (!item) return
    const next = item.quantity + delta
    if (next <= 0) {
      removeFromCart(productId)
    } else {
      updateQuantity(productId, next)
    }
    refresh()
  }

  function handleRemove(productId: string) {
    removeFromCart(productId)
    refresh()
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Checkout" description="Review your cart and place your order">
        <Button variant="outline" size="sm" asChild>
          <Link href="/app/shop">
            <ArrowLeft className="size-3.5" />
            Back to Shop
          </Link>
        </Button>
      </PageHeader>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-muted">
            <PiShoppingBagFill className="size-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-lg font-semibold">
            Your cart is empty
          </h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Head to the Farm Shop to browse fresh produce from our partner
            farms.
          </p>
          <Button asChild>
            <Link href="/app/shop">Browse Shop</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Cart Items */}
          <div className="space-y-3 lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>
                  Cart ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-4 rounded-lg border p-3"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-20 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="flex flex-1 flex-col justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-medium">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          {item.farmName}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="outline"
                            size="icon-xs"
                            onClick={() =>
                              handleQuantity(item.productId, -1)
                            }
                          >
                            <Minus className="size-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon-xs"
                            onClick={() =>
                              handleQuantity(item.productId, 1)
                            }
                          >
                            <Plus className="size-3" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => handleRemove(item.productId)}
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="pt-6">
                <CheckoutForm />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
