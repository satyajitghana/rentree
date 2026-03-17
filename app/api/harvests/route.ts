import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { eq, inArray } from "drizzle-orm"
import { nanoid } from "nanoid"
import { format } from "date-fns"

import { db } from "@/lib/db"
import { harvests, reservations, farms, plots, trees } from "@/lib/db/schema"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const farmerId = cookieStore.get("rentree-user-id")?.value ?? "farmer-1"

    const farmerFarms = await db
      .select()
      .from(farms)
      .where(eq(farms.farmerId, farmerId))

    const farmIds = farmerFarms.map((f) => f.id)
    if (farmIds.length === 0) {
      return NextResponse.json([])
    }

    const farmerPlots = await db.select().from(plots).where(inArray(plots.farmId, farmIds))
    const farmerTrees = await db.select().from(trees).where(inArray(trees.farmId, farmIds))

    const plotIds = farmerPlots.map((p) => p.id)
    const treeIds = farmerTrees.map((t) => t.id)

    const allRes = await db.select().from(reservations)
    const farmerRes = allRes.filter(
      (r) =>
        (r.plotId && plotIds.includes(r.plotId)) ||
        (r.treeId && treeIds.includes(r.treeId))
    )

    const resIds = farmerRes.map((r) => r.id)
    if (resIds.length === 0) {
      return NextResponse.json([])
    }

    const farmerHarvests = await db
      .select()
      .from(harvests)
      .where(inArray(harvests.reservationId, resIds))

    return NextResponse.json(farmerHarvests)
  } catch (error) {
    console.error("Get harvests error:", error)
    return NextResponse.json(
      { error: "Failed to get harvests" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { reservationId, yieldAmount, quality, notes, photo, shipDate } = body

    const photos = photo ? JSON.stringify([photo]) : null

    const harvest = {
      id: nanoid(),
      reservationId,
      yieldAmount,
      quality,
      harvestDate: format(new Date(), "yyyy-MM-dd"),
      shipDate: shipDate || null,
      notes: notes || null,
      photos,
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    }

    await db.insert(harvests).values(harvest)

    // Update reservation status to harvested
    await db.update(reservations)
      .set({ status: "harvested" })
      .where(eq(reservations.id, reservationId))

    return NextResponse.json(harvest, { status: 201 })
  } catch (error) {
    console.error("Create harvest error:", error)
    return NextResponse.json(
      { error: "Failed to create harvest" },
      { status: 500 }
    )
  }
}
