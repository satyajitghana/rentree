import { NextRequest, NextResponse } from "next/server"
import { eq } from "drizzle-orm"

import { db, schema } from "@/lib/db"

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const reservation = db
      .select()
      .from(schema.reservations)
      .where(eq(schema.reservations.id, id))
      .get()

    if (!reservation) {
      return NextResponse.json(
        { error: "Reservation not found" },
        { status: 404 }
      )
    }

    db.update(schema.reservations)
      .set({ status: "confirmed" })
      .where(eq(schema.reservations.id, id))
      .run()

    return NextResponse.json({ success: true, status: "confirmed" })
  } catch (error) {
    console.error("Confirm reservation error:", error)
    return NextResponse.json(
      { error: "Failed to confirm reservation" },
      { status: 500 }
    )
  }
}
