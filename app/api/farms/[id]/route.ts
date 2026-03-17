import { NextRequest, NextResponse } from "next/server"
import { eq } from "drizzle-orm"

import { db } from "@/lib/db"
import { farms } from "@/lib/db/schema"
import { getFarmById } from "@/lib/db/queries"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const farm = await getFarmById(id)

  if (!farm) {
    return NextResponse.json({ error: "Farm not found" }, { status: 404 })
  }

  return NextResponse.json(farm)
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
      location,
      farmSize,
      isOrganic,
      certifications,
      images,
    } = body

    const imageList = images
      ? images.split(",").map((s: string) => s.trim()).filter(Boolean)
      : undefined

    const updates: Record<string, unknown> = {}
    if (name) updates.name = name
    if (description) updates.description = description
    if (location) updates.location = location
    if (farmSize !== undefined) updates.farmSize = farmSize || null
    if (isOrganic !== undefined) updates.isOrganic = isOrganic
    if (certifications !== undefined) updates.certifications = certifications || null
    if (imageList) updates.images = JSON.stringify(imageList)

    await db.update(farms).set(updates).where(eq(farms.id, id))

    const [updated] = await db.select().from(farms).where(eq(farms.id, id))
    return NextResponse.json(updated)
  } catch (error) {
    console.error("Update farm error:", error)
    return NextResponse.json(
      { error: "Failed to update farm" },
      { status: 500 }
    )
  }
}
