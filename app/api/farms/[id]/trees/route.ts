import { NextRequest, NextResponse } from "next/server"
import { eq } from "drizzle-orm"
import { nanoid } from "nanoid"
import { format } from "date-fns"

import { db } from "@/lib/db"
import { trees } from "@/lib/db/schema"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const farmTrees = db
    .select()
    .from(trees)
    .where(eq(trees.farmId, id))
    .all()

  return NextResponse.json(farmTrees)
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
      db.delete(trees).where(eq(trees.id, body.id)).run()
      return NextResponse.json({ success: true })
    }

    const { treeNumber, treeType, estimatedYield, farmPrice, status } = body

    const serviceFee = Math.round(farmPrice * 0.15 * 100) / 100
    const shippingEstimate = 20
    const pricePerSeason = farmPrice + serviceFee + shippingEstimate
    const depositAmount = Math.round(pricePerSeason * 0.3 * 100) / 100

    const tree = {
      id: nanoid(),
      farmId,
      treeNumber,
      treeType,
      qrCode: `RENTREE-${farmId.slice(0, 4)}-${treeNumber}-${nanoid(6)}`,
      estimatedYield: estimatedYield || null,
      farmPrice,
      serviceFee,
      shippingEstimate,
      pricePerSeason,
      depositAmount,
      status: status || "available",
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    }

    db.insert(trees).values(tree).run()
    return NextResponse.json(tree, { status: 201 })
  } catch (error) {
    console.error("Tree operation error:", error)
    return NextResponse.json(
      { error: "Failed to process tree operation" },
      { status: 500 }
    )
  }
}
