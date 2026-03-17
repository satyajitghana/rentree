import { NextRequest, NextResponse } from "next/server"
import { nanoid } from "nanoid"
import { format, addMonths } from "date-fns"
import { eq } from "drizzle-orm"

import { db, schema } from "@/lib/db"
import { getUserReservations } from "@/lib/db/queries"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const userId = searchParams.get("userId")
  const status = searchParams.get("status") ?? undefined

  if (!userId) {
    return NextResponse.json(
      { error: "userId is required" },
      { status: 400 }
    )
  }

  const reservations = await getUserReservations(userId, status)
  return NextResponse.json(reservations)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, plotId, treeId, type } = body

    if (!userId || !type) {
      return NextResponse.json(
        { error: "userId and type are required" },
        { status: 400 }
      )
    }

    if (type === "plot" && !plotId) {
      return NextResponse.json(
        { error: "plotId is required for plot reservations" },
        { status: 400 }
      )
    }

    if (type === "tree" && !treeId) {
      return NextResponse.json(
        { error: "treeId is required for tree reservations" },
        { status: 400 }
      )
    }

    const now = new Date()
    const nowStr = format(now, "yyyy-MM-dd'T'HH:mm:ss")

    if (type === "plot") {
      // Get the plot
      const plot = await db
        .select()
        .from(schema.plots)
        .where(eq(schema.plots.id, plotId))
        .limit(1)

      if (!plot[0]) {
        return NextResponse.json(
          { error: "Plot not found" },
          { status: 404 }
        )
      }

      if (plot[0].status !== "available") {
        return NextResponse.json(
          { error: "Plot is not available" },
          { status: 400 }
        )
      }

      const p = plot[0]
      const reservationId = nanoid()

      // Create reservation
      await db.insert(schema.reservations).values({
        id: reservationId,
        userId,
        plotId,
        type: "plot",
        status: "pending",
        depositPaid: p.depositAmount,
        remainingAmount: p.priceTotal - p.depositAmount,
        totalAmount: p.priceTotal,
        seasonStart: format(now, "yyyy-MM-dd"),
        seasonEnd: format(addMonths(now, 4), "yyyy-MM-dd"),
        createdAt: nowStr,
      })

      // Update plot status
      await db
        .update(schema.plots)
        .set({ status: "reserved" })
        .where(eq(schema.plots.id, plotId))

      return NextResponse.json({ id: reservationId }, { status: 201 })
    }

    if (type === "tree") {
      // Get the tree
      const tree = await db
        .select()
        .from(schema.trees)
        .where(eq(schema.trees.id, treeId))
        .limit(1)

      if (!tree[0]) {
        return NextResponse.json(
          { error: "Tree not found" },
          { status: 404 }
        )
      }

      if (tree[0].status !== "available") {
        return NextResponse.json(
          { error: "Tree is not available for rent" },
          { status: 400 }
        )
      }

      const t = tree[0]
      const reservationId = nanoid()

      // Create reservation
      await db.insert(schema.reservations).values({
        id: reservationId,
        userId,
        treeId,
        type: "tree",
        status: "pending",
        depositPaid: t.depositAmount,
        remainingAmount: t.pricePerSeason - t.depositAmount,
        totalAmount: t.pricePerSeason,
        seasonStart: format(now, "yyyy-MM-dd"),
        seasonEnd: format(addMonths(now, 6), "yyyy-MM-dd"),
        createdAt: nowStr,
      })

      // Update tree status
      await db
        .update(schema.trees)
        .set({ status: "rented" })
        .where(eq(schema.trees.id, treeId))

      return NextResponse.json({ id: reservationId }, { status: 201 })
    }

    return NextResponse.json(
      { error: "Invalid type. Must be 'plot' or 'tree'" },
      { status: 400 }
    )
  } catch (err: any) {
    console.error("Error creating reservation:", err)
    return NextResponse.json(
      { error: err.message ?? "Internal server error" },
      { status: 500 }
    )
  }
}
