import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { nanoid } from "nanoid"
import { format } from "date-fns"
import { db } from "@/lib/db"
import { products, farms } from "@/lib/db/schema"
import { eq, and, gte, lte, desc, asc, like } from "drizzle-orm"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const organic = searchParams.get("organic")
    const minPrice = searchParams.get("minPrice")
    const maxPrice = searchParams.get("maxPrice")
    const sort = searchParams.get("sort")

    const conditions: any[] = []

    if (category && category !== "All") {
      conditions.push(eq(products.category, category))
    }
    if (organic === "true") {
      conditions.push(eq(products.isOrganic, true))
    }
    if (minPrice) {
      conditions.push(gte(products.totalPrice, Number(minPrice)))
    }
    if (maxPrice) {
      conditions.push(lte(products.totalPrice, Number(maxPrice)))
    }

    let orderBy: any = desc(products.createdAt)
    if (sort === "price_asc") orderBy = asc(products.totalPrice)
    if (sort === "price_desc") orderBy = desc(products.totalPrice)
    if (sort === "name") orderBy = asc(products.name)

    const rows = await db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        category: products.category,
        unit: products.unit,
        pricePerUnit: products.pricePerUnit,
        totalPrice: products.totalPrice,
        serviceFee: products.serviceFee,
        shippingEstimate: products.shippingEstimate,
        availableQuantity: products.availableQuantity,
        isOrganic: products.isOrganic,
        image: products.image,
        status: products.status,
        createdAt: products.createdAt,
        farmId: products.farmId,
        farmName: farms.name,
      })
      .from(products)
      .innerJoin(farms, eq(products.farmId, farms.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(orderBy)

    return NextResponse.json(rows)
  } catch (error) {
    console.error("Products GET error:", error)
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const farmerId = cookieStore.get("rentree-user-id")?.value ?? "farmer-1"

    const body = await request.json()
    const {
      farmId,
      name,
      description,
      category,
      unit,
      pricePerUnit,
      availableQuantity,
      status,
      image,
    } = body

    const serviceFee = Math.round(pricePerUnit * 0.12 * 100) / 100
    const shippingEstimate = 5
    const totalPrice = pricePerUnit + serviceFee + shippingEstimate

    const product = {
      id: nanoid(),
      farmId,
      farmerId,
      name,
      description: description || null,
      category,
      unit,
      pricePerUnit,
      serviceFee,
      shippingEstimate,
      totalPrice,
      availableQuantity,
      isOrganic: true,
      status: status || "available",
      image: image || null,
      createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    }

    db.insert(products).values(product).run()
    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Create product error:", error)
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    )
  }
}
