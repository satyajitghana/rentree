import { NextRequest, NextResponse } from "next/server"
import { nanoid } from "nanoid"
import { format } from "date-fns"
import { db } from "@/lib/db"
import { orders, orderItems, products } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      )
    }

    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt))

    // Get items for each order
    const result = await Promise.all(
      rows.map(async (order) => {
        const items = await db
          .select({
            id: orderItems.id,
            productId: orderItems.productId,
            quantity: orderItems.quantity,
            unitPrice: orderItems.unitPrice,
            totalPrice: orderItems.totalPrice,
            productName: products.name,
            productImage: products.image,
          })
          .from(orderItems)
          .innerJoin(products, eq(orderItems.productId, products.id))
          .where(eq(orderItems.orderId, order.id))

        return { ...order, items }
      })
    )

    return NextResponse.json(result)
  } catch (error) {
    console.error("Orders GET error:", error)
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      userId,
      items,
      shippingAddress,
      notes,
    } = body as {
      userId: string
      items: { productId: string, quantity: number, unitPrice: number }[]
      shippingAddress: string
      notes?: string
    }

    if (!userId || !items?.length || !shippingAddress) {
      return NextResponse.json(
        { error: "userId, items, and shippingAddress are required" },
        { status: 400 }
      )
    }

    const subtotal = items.reduce(
      (sum, i) => sum + i.unitPrice * i.quantity,
      0
    )
    const serviceFee = subtotal * 0.08
    const shippingCost = 5.99
    const totalAmount = subtotal + serviceFee + shippingCost

    const orderId = nanoid()
    const now = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss")

    await db.insert(orders).values({
      id: orderId,
      userId,
      status: "pending",
      subtotal,
      serviceFee,
      shippingCost,
      totalAmount,
      shippingAddress,
      notes: notes ?? null,
      createdAt: now,
    })

    for (const item of items) {
      await db.insert(orderItems).values({
        id: nanoid(),
        orderId,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.unitPrice * item.quantity,
      })
    }

    return NextResponse.json({
      id: orderId,
      status: "pending",
      totalAmount,
    })
  } catch (error) {
    console.error("Orders POST error:", error)
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    )
  }
}
