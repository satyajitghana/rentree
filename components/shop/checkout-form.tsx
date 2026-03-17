"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { PiCheckCircleFill } from "react-icons/pi"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useCurrentUser } from "@/hooks/use-current-user"
import { getCart, clearCart, type CartItem } from "@/lib/cart"

const SERVICE_FEE_RATE = 0.08
const SHIPPING_FLAT = 99

export function CheckoutForm() {
  const router = useRouter()
  const { user } = useCurrentUser()
  const [items, setItems] = React.useState<CartItem[]>([])
  const [address, setAddress] = React.useState("")
  const [notes, setNotes] = React.useState("")
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    setItems(getCart())
  }, [])

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const serviceFee = subtotal * SERVICE_FEE_RATE
  const shipping = items.length > 0 ? SHIPPING_FLAT : 0
  const total = subtotal + serviceFee + shipping

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault()
    if (!user) {
      toast.error("You'll need to log in first")
      return
    }
    if (items.length === 0) {
      toast.error("Your cart is empty — add some produce first")
      return
    }
    if (!address.trim()) {
      toast.error("Where should we send this? Add a shipping address")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            unitPrice: i.price,
          })),
          shippingAddress: address,
          notes: notes || undefined,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? "Failed to place order")
      }

      clearCart()
      toast.success("Order placed! Fresh produce is on its way", {
        icon: <PiCheckCircleFill className="size-4 text-green-600" />,
        description: "You can track it from My Orders",
      })
      router.push("/app/orders")
    } catch (err: any) {
      toast.error(err.message ?? "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handlePlaceOrder} className="space-y-6">
      {/* Order Summary */}
      <div className="space-y-3">
        <h3 className="font-display text-base font-semibold">Order Summary</h3>
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-muted-foreground">
                {item.name} &times; {item.quantity}{item.unit ? ` ${item.unit}` : ""}
              </span>
              <span className="font-medium">
                ₹{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <Separator />

        <div className="space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Service fee (8%)</span>
            <span>₹{serviceFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>₹{shipping.toFixed(2)}</span>
          </div>
        </div>

        <Separator />

        <div className="flex justify-between font-display text-lg font-bold">
          <span>Total</span>
          <span className="text-primary">₹{total.toFixed(2)}</span>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="space-y-1.5">
        <Label htmlFor="address">Shipping Address</Label>
        <Textarea
          id="address"
          placeholder="Enter your full shipping address..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <Label htmlFor="notes">Order Notes (optional)</Label>
        <Textarea
          id="notes"
          placeholder="Any special instructions, delivery preferences..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      {/* Place Order */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={loading || items.length === 0}
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Placing Order...
          </>
        ) : (
          <>
            <PiCheckCircleFill className="size-4" />
            Place Order &mdash; ₹{total.toFixed(2)}
          </>
        )}
      </Button>
    </form>
  )
}
