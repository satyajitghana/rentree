import { NextRequest, NextResponse } from "next/server"
import { eq } from "drizzle-orm"

import { db } from "@/lib/db"
import { products } from "@/lib/db/schema"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const [product] = await db.select().from(products).where(eq(products.id, id))
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 })
  }

  return NextResponse.json(product)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const {
      name,
      description,
      category,
      unit,
      pricePerUnit,
      availableQuantity,
      status,
      image,
    } = body

    const updates: Record<string, unknown> = {}
    if (name) updates.name = name
    if (description !== undefined) updates.description = description || null
    if (category) updates.category = category
    if (unit) updates.unit = unit
    if (pricePerUnit !== undefined) {
      updates.pricePerUnit = pricePerUnit
      const serviceFee = Math.round(pricePerUnit * 0.12 * 100) / 100
      const shippingEstimate = 5
      updates.serviceFee = serviceFee
      updates.totalPrice = pricePerUnit + serviceFee + shippingEstimate
    }
    if (availableQuantity !== undefined) updates.availableQuantity = availableQuantity
    if (status) updates.status = status
    if (image !== undefined) updates.image = image || null

    await db.update(products).set(updates).where(eq(products.id, id))

    const [updated] = await db.select().from(products).where(eq(products.id, id))
    return NextResponse.json(updated)
  } catch (error) {
    console.error("Update product error:", error)
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await db.delete(products).where(eq(products.id, id))
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete product error:", error)
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    )
  }
}
