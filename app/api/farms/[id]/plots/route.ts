import { NextRequest, NextResponse } from "next/server"
import { eq } from "drizzle-orm"
import { nanoid } from "nanoid"
import { format } from "date-fns"

import { db } from "@/lib/db"
import { plots } from "@/lib/db/schema"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const farmPlots = db
    .select()
    .from(plots)
    .where(eq(plots.farmId, id))
    .all()

  return NextResponse.json(farmPlots)
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: farmId } = await params
    const body = await request.json()

    // Handle delete action
    if (body._action === "delete") {
      db.delete(plots).where(eq(plots.id, body.id)).run()
      return NextResponse.json({ success: true })
    }

    const { name, size, cropType, season, farmPrice, status } = body

    // Handle update (if id provided)
    if (body.id) {
      db.update(plots)
        .set({
          name,
          size,
          cropType,
          season,
          farmPrice,
          status: status || "available",
        })
        .where(eq(plots.id, body.id))
        .run()

      const updated = db.select().from(plots).where(eq(plots.id, body.id)).get()
      return NextResponse.json(updated)
    }

    // Create new plot
    const serviceFee = Math.round(farmPrice * 0.15 * 100) / 100
    const shippingEstimate = 15
    const priceTotal = farmPrice + serviceFee + shippingEstimate
    const depositAmount = Math.round(priceTotal * 0.3 * 100) / 100

    const plot = {
      id: nanoid(),
      farmId,
      name,
      size,
      cropType,
      season,
      farmPrice,
      serviceFee,
      shippingEstimate,
      priceTotal,
      depositAmount,
      status: status || "available",
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    }

    db.insert(plots).values(plot).run()
    return NextResponse.json(plot, { status: 201 })
  } catch (error) {
    console.error("Plot operation error:", error)
    return NextResponse.json(
      { error: "Failed to process plot operation" },
      { status: 500 }
    )
  }
}
