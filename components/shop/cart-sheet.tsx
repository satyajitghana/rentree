"use client"

import * as React from "react"
import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { PiShoppingBagFill } from "react-icons/pi"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  getCart,
  updateQuantity,
  removeFromCart,
  getCartCount,
  type CartItem,
} from "@/lib/cart"

const SERVICE_FEE_RATE = 0.08
const SHIPPING_FLAT = 99

export function CartSheet({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([])
  const [open, setOpen] = React.useState(false)

  const refresh = React.useCallback(() => {
    setItems(getCart())
  }, [])

  React.useEffect(() => {
    refresh()
    window.addEventListener("cart-updated", refresh)
    return () => window.removeEventListener("cart-updated", refresh)
  }, [refresh])

  React.useEffect(() => {
    if (open) refresh()
  }, [open, refresh])

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const serviceFee = subtotal * SERVICE_FEE_RATE
  const shipping = items.length > 0 ? SHIPPING_FLAT : 0
  const total = subtotal + serviceFee + shipping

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
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <PiShoppingBagFill className="size-5" />
            Your Cart
          </SheetTitle>
          <SheetDescription>
            {items.length === 0
              ? "Your cart is empty"
              : `${items.reduce((s, i) => s + i.quantity, 0)} item${items.length !== 1 ? "s" : ""} in your cart`}
          </SheetDescription>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <PiShoppingBagFill className="size-12 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                Browse the shop and add some fresh produce!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-3">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-16 shrink-0 rounded-lg object-cover ring-1 ring-border"
                    />
                  )}
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-snug">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.farmName}{item.unit ? ` · ₹${item.price.toFixed(0)}/${item.unit}` : ""}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon-xs"
                          onClick={() => handleQuantity(item.productId, -1)}
                        >
                          <Minus className="size-3" />
                        </Button>
                        <span className="w-6 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon-xs"
                          onClick={() => handleQuantity(item.productId, 1)}
                        >
                          <Plus className="size-3" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => handleRemove(item.productId)}
                        >
                          <Trash2 className="size-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Totals */}
        {items.length > 0 && (
          <SheetFooter className="border-t bg-transparent">
            <div className="w-full space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service fee</span>
                <span>₹{serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-display text-base font-semibold">
                <span>Total</span>
                <span className="text-primary">₹{total.toFixed(2)}</span>
              </div>
              <Button asChild className="mt-2 w-full" size="lg" onClick={() => setOpen(false)}>
                <Link href="/app/shop/cart">Checkout</Link>
              </Button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

export function CartIndicator() {
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    const update = () => setCount(getCartCount())
    update()
    window.addEventListener("cart-updated", update)
    return () => window.removeEventListener("cart-updated", update)
  }, [])

  return (
    <CartSheet>
      <Button
        size="lg"
        className="fixed right-6 bottom-6 z-40 h-12 gap-2 rounded-full shadow-lg"
      >
        <PiShoppingBagFill className="size-5" />
        Cart
        {count > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-white text-xs font-bold text-primary">
            {count}
          </span>
        )}
      </Button>
    </CartSheet>
  )
}
