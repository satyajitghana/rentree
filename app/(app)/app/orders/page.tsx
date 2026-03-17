"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp } from "lucide-react"
import { PiPackageFill } from "react-icons/pi"
import { motion, AnimatePresence } from "motion/react"

import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useCurrentUser } from "@/hooks/use-current-user"

type OrderItem = {
  id: string
  productId: string
  quantity: number
  unitPrice: number
  totalPrice: number
  productName: string
  productImage: string | null
}

type Order = {
  id: string
  status: string
  subtotal: number
  serviceFee: number
  shippingCost: number
  totalAmount: number
  shippingAddress: string
  notes: string | null
  createdAt: string
  items: OrderItem[]
}

function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = React.useState(false)

  return (
    <Card>
      <CardHeader
        className="cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <PiPackageFill className="size-5" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">
                  Order #{order.id.slice(0, 8)}
                </span>
                <StatusBadge status={order.status} type="order" />
              </div>
              <p className="text-xs text-muted-foreground">
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}{" "}
                &middot; {order.items.length} item
                {order.items.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-semibold text-primary">
              ₹{order.totalAmount.toFixed(2)}
            </span>
            <Button variant="ghost" size="icon-xs">
              {expanded ? (
                <ChevronUp className="size-4" />
              ) : (
                <ChevronDown className="size-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <CardContent className="space-y-4 border-t pt-4">
              {/* Items */}
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg bg-muted/50 p-2"
                  >
                    {item.productImage && (
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="size-10 rounded-md object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {item.productName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity} &times; ₹{item.unitPrice.toFixed(2)}
                      </p>
                    </div>
                    <span className="text-sm font-medium">
                      ₹{item.totalPrice.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-1 rounded-lg border p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service fee</span>
                  <span>₹{order.serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>₹{order.shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t pt-1 font-semibold">
                  <span>Total</span>
                  <span className="text-primary">
                    ₹{order.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Shipping address */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Shipping to
                </p>
                <p className="text-sm">{order.shippingAddress}</p>
              </div>

              {order.notes && (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Notes
                  </p>
                  <p className="text-sm">{order.notes}</p>
                </div>
              )}
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

export default function OrdersPage() {
  const { user, isLoaded } = useCurrentUser()
  const [orders, setOrders] = React.useState<Order[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    if (!isLoaded) return
    if (!user) {
      setLoading(false)
      return
    }

    fetch(`/api/orders?userId=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data)
      })
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [user, isLoaded])

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Orders"
        description="Track your shop orders and delivery status"
      />

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-muted">
            <PiPackageFill className="size-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-lg font-semibold">Your pantry awaits</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Browse the Farm Shop to discover fresh, seasonal produce from our
            partner farms.
          </p>
          <Button variant="outline" asChild>
            <Link href="/app/shop">Visit the Farm Shop</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
