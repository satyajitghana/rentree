import { NextRequest, NextResponse } from "next/server"
import { getShipments } from "@/lib/db/queries"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const userId = searchParams.get("userId")

  if (!userId) {
    return NextResponse.json(
      { error: "userId is required" },
      { status: 400 }
    )
  }

  const shipments = await getShipments(userId)
  return NextResponse.json(shipments)
}
