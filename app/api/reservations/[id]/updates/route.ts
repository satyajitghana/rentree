import { NextRequest, NextResponse } from "next/server"
import { eq, desc } from "drizzle-orm"
import { nanoid } from "nanoid"
import { format } from "date-fns"

import { db, schema } from "@/lib/db"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  // Verify reservation exists
  const reservation = await db
    .select({ id: schema.reservations.id })
    .from(schema.reservations)
    .where(eq(schema.reservations.id, id))
    .limit(1)

  if (!reservation[0]) {
    return NextResponse.json(
      { error: "Reservation not found" },
      { status: 404 }
    )
  }

  const updates = await db
    .select()
    .from(schema.cropUpdates)
    .where(eq(schema.cropUpdates.reservationId, id))
    .orderBy(desc(schema.cropUpdates.createdAt))

  return NextResponse.json(updates)
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: reservationId } = await params
    const body = await request.json()

    const { type, title, notes, growthPercentage, photo } = body

    const photos = photo ? JSON.stringify([photo]) : null

    const update = {
      id: nanoid(),
      reservationId,
      type: type || "update",
      status: type === "issue" ? "issue reported" : "posted",
      title,
      notes: notes || null,
      photos,
      growthPercentage: growthPercentage ?? null,
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    }

    await db.insert(schema.cropUpdates).values(update)

    return NextResponse.json(update, { status: 201 })
  } catch (error) {
    console.error("Create crop update error:", error)
    return NextResponse.json(
      { error: "Failed to create crop update" },
      { status: 500 }
    )
  }
}
