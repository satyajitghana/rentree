import { NextRequest, NextResponse } from "next/server"
import { eq } from "drizzle-orm"

import { db, schema } from "@/lib/db"
import { getReservationById } from "@/lib/db/queries"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const reservation = await getReservationById(id)

  if (!reservation) {
    return NextResponse.json(
      { error: "Reservation not found" },
      { status: 404 }
    )
  }

  return NextResponse.json(reservation)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  const existing = await db
    .select()
    .from(schema.reservations)
    .where(eq(schema.reservations.id, id))
    .limit(1)

  if (!existing[0]) {
    return NextResponse.json(
      { error: "Reservation not found" },
      { status: 404 }
    )
  }

  const allowedFields: (keyof typeof schema.reservations.$inferInsert)[] = [
    "status",
    "notes",
    "adjustedAmount",
    "creditAmount",
    "cancelledAt",
    "cancellationReason",
  ]

  const updates: Record<string, unknown> = {}
  for (const field of allowedFields) {
    if (field in body) {
      updates[field] = body[field]
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "No valid fields to update" },
      { status: 400 }
    )
  }

  await db
    .update(schema.reservations)
    .set(updates)
    .where(eq(schema.reservations.id, id))

  const updated = await getReservationById(id)
  return NextResponse.json(updated)
}
