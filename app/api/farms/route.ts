import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { nanoid } from "nanoid"
import { format } from "date-fns"

import { db } from "@/lib/db"
import { farms } from "@/lib/db/schema"
import { getFarms } from "@/lib/db/queries"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl

  const filters = {
    search: searchParams.get("search") ?? undefined,
    location: searchParams.get("location") ?? undefined,
    cropType: searchParams.get("cropType") ?? undefined,
    sort: (searchParams.get("sort") as "rating" | "price" | "newest") ?? undefined,
    page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
    perPage: searchParams.get("perPage") ? parseInt(searchParams.get("perPage")!, 10) : 12,
  }

  const result = await getFarms(filters)

  return NextResponse.json(result)
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const farmerId = cookieStore.get("rentree-user-id")?.value ?? "farmer-1"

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
      : ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80&fit=crop"]

    const farm = {
      id: nanoid(),
      farmerId,
      name,
      description,
      location,
      farmSize: farmSize || null,
      isOrganic: isOrganic ?? true,
      certifications: certifications || null,
      images: JSON.stringify(imageList),
      rating: 0,
      reviewCount: 0,
      isActive: true,
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    }

    await db.insert(farms).values(farm)

    return NextResponse.json(farm, { status: 201 })
  } catch (error) {
    console.error("Create farm error:", error)
    return NextResponse.json(
      { error: "Failed to create farm" },
      { status: 500 }
    )
  }
}
