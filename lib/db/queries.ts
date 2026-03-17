import { db, schema } from "@/lib/db"
import { eq, desc, and, like, sql, count, inArray } from "drizzle-orm"

const {
  farms,
  plots,
  trees,
  reservations,
  cropUpdates,
  harvests,
  shipments,
  reviews,
  users,
  products,
  orders,
  orderItems,
} = schema

// ---------------------------------------------------------------------------
// Farms
// ---------------------------------------------------------------------------

export type FarmFilters = {
  search?: string
  location?: string
  cropType?: string
  sort?: "rating" | "price" | "newest"
  page?: number
  perPage?: number
}

export async function getFarms(filters?: FarmFilters) {
  const page = filters?.page ?? 1
  const perPage = filters?.perPage ?? 12
  const offset = (page - 1) * perPage

  const conditions: ReturnType<typeof eq>[] = []

  if (filters?.search) {
    conditions.push(like(farms.name, `%${filters.search}%`))
  }
  if (filters?.location) {
    conditions.push(like(farms.location, `%${filters.location}%`))
  }

  const whereClause =
    conditions.length > 0 ? and(...conditions) : undefined

  // Get farms with plot/tree counts
  const farmRows = await db
    .select({
      farm: farms,
      plotCount: sql<number>`(SELECT COUNT(*) FROM plots WHERE plots.farm_id = ${farms.id} AND plots.status = 'available')`,
      treeCount: sql<number>`(SELECT COUNT(*) FROM trees WHERE trees.farm_id = ${farms.id} AND trees.status = 'available')`,
      minPrice: sql<number>`(SELECT MIN(price_total) FROM plots WHERE plots.farm_id = ${farms.id})`,
      maxPrice: sql<number>`(SELECT MAX(price_total) FROM plots WHERE plots.farm_id = ${farms.id})`,
    })
    .from(farms)
    .where(whereClause)
    .orderBy(
      filters?.sort === "price"
        ? sql`(SELECT MIN(price_total) FROM plots WHERE plots.farm_id = ${farms.id})`
        : filters?.sort === "newest"
          ? desc(farms.createdAt)
          : desc(farms.rating)
    )
    .limit(perPage)
    .offset(offset)

  // Optional crop type filtering on the result set
  if (filters?.cropType) {
    const farmIdsWithCrop = await db
      .selectDistinct({ farmId: plots.farmId })
      .from(plots)
      .where(like(plots.cropType, `%${filters.cropType}%`))

    const ids = new Set(farmIdsWithCrop.map((r) => r.farmId))
    return {
      farms: farmRows.filter((r) => ids.has(r.farm.id)),
      total: farmRows.filter((r) => ids.has(r.farm.id)).length,
    }
  }

  const totalResult = await db
    .select({ count: count() })
    .from(farms)
    .where(whereClause)

  return {
    farms: farmRows,
    total: totalResult[0]?.count ?? 0,
  }
}

export async function getFarmById(id: string) {
  const farm = await db.select().from(farms).where(eq(farms.id, id)).limit(1)
  if (!farm[0]) return null

  const farmPlots = await db
    .select()
    .from(plots)
    .where(eq(plots.farmId, id))
    .orderBy(plots.cropType)

  const farmTrees = await db
    .select()
    .from(trees)
    .where(eq(trees.farmId, id))
    .orderBy(trees.treeType)

  const farmReviews = await db
    .select({
      review: reviews,
      user: {
        id: users.id,
        name: users.name,
        avatar: users.avatar,
      },
    })
    .from(reviews)
    .innerJoin(users, eq(reviews.userId, users.id))
    .where(eq(reviews.farmId, id))
    .orderBy(desc(reviews.createdAt))

  const farmer = await db
    .select()
    .from(users)
    .where(eq(users.id, farm[0].farmerId))
    .limit(1)

  return {
    ...farm[0],
    plots: farmPlots,
    trees: farmTrees,
    reviews: farmReviews,
    farmer: farmer[0] ?? null,
  }
}

// ---------------------------------------------------------------------------
// Reservations
// ---------------------------------------------------------------------------

export async function getUserReservations(userId: string, status?: string) {
  const conditions = [eq(reservations.userId, userId)]
  if (status && status !== "all") {
    if (status === "active") {
      conditions.push(
        inArray(reservations.status, [
          "pending",
          "confirmed",
          "growing",
          "ready_to_harvest",
          "harvested",
          "shipped",
        ])
      )
    } else if (status === "completed") {
      conditions.push(
        inArray(reservations.status, ["delivered", "completed"])
      )
    } else if (status === "cancelled") {
      conditions.push(eq(reservations.status, "cancelled"))
    }
  }

  const rows = await db
    .select({
      reservation: reservations,
      plot: plots,
      tree: trees,
    })
    .from(reservations)
    .leftJoin(plots, eq(reservations.plotId, plots.id))
    .leftJoin(trees, eq(reservations.treeId, trees.id))
    .where(and(...conditions))
    .orderBy(desc(reservations.createdAt))

  // Fetch farm info for each reservation
  const farmIds = new Set<string>()
  rows.forEach((r) => {
    if (r.plot?.farmId) farmIds.add(r.plot.farmId)
    if (r.tree?.farmId) farmIds.add(r.tree.farmId)
  })

  const farmIdArr = Array.from(farmIds)
  const farmMap = new Map<string, typeof farms.$inferSelect>()
  if (farmIdArr.length > 0) {
    const farmRows = await db
      .select()
      .from(farms)
      .where(inArray(farms.id, farmIdArr))
    farmRows.forEach((f) => farmMap.set(f.id, f))
  }

  // Get latest crop updates for growth percentage
  const resIds = rows.map((r) => r.reservation.id)
  const latestUpdates = new Map<string, { growthPercentage: number | null }>()
  if (resIds.length > 0) {
    const updates = await db
      .select({
        reservationId: cropUpdates.reservationId,
        growthPercentage: cropUpdates.growthPercentage,
      })
      .from(cropUpdates)
      .where(inArray(cropUpdates.reservationId, resIds))
      .orderBy(desc(cropUpdates.createdAt))

    updates.forEach((u) => {
      if (!latestUpdates.has(u.reservationId)) {
        latestUpdates.set(u.reservationId, {
          growthPercentage: u.growthPercentage,
        })
      }
    })
  }

  return rows.map((r) => ({
    ...r.reservation,
    plot: r.plot,
    tree: r.tree,
    farm: r.plot?.farmId
      ? farmMap.get(r.plot.farmId) ?? null
      : r.tree?.farmId
        ? farmMap.get(r.tree.farmId) ?? null
        : null,
    growthPercentage:
      latestUpdates.get(r.reservation.id)?.growthPercentage ?? null,
  }))
}

export async function getReservationById(id: string) {
  const rows = await db
    .select({
      reservation: reservations,
      plot: plots,
      tree: trees,
    })
    .from(reservations)
    .leftJoin(plots, eq(reservations.plotId, plots.id))
    .leftJoin(trees, eq(reservations.treeId, trees.id))
    .where(eq(reservations.id, id))
    .limit(1)

  if (!rows[0]) return null

  const r = rows[0]
  const farmId = r.plot?.farmId ?? r.tree?.farmId

  const farm = farmId
    ? (await db.select().from(farms).where(eq(farms.id, farmId)).limit(1))[0] ??
      null
    : null

  const updates = await db
    .select()
    .from(cropUpdates)
    .where(eq(cropUpdates.reservationId, id))
    .orderBy(desc(cropUpdates.createdAt))

  const harvestRows = await db
    .select()
    .from(harvests)
    .where(eq(harvests.reservationId, id))
    .orderBy(desc(harvests.createdAt))
    .limit(1)

  const shipmentRows = await db
    .select()
    .from(shipments)
    .where(eq(shipments.reservationId, id))
    .orderBy(desc(shipments.createdAt))
    .limit(1)

  return {
    ...r.reservation,
    plot: r.plot,
    tree: r.tree,
    farm,
    cropUpdates: updates,
    harvest: harvestRows[0] ?? null,
    shipment: shipmentRows[0] ?? null,
  }
}

// ---------------------------------------------------------------------------
// Dashboard Stats
// ---------------------------------------------------------------------------

export async function getUserDashboardStats(userId: string) {
  const activeRes = await db
    .select({ count: count() })
    .from(reservations)
    .where(
      and(
        eq(reservations.userId, userId),
        inArray(reservations.status, [
          "pending",
          "confirmed",
          "growing",
          "ready_to_harvest",
        ])
      )
    )

  const upcomingHarvests = await db
    .select({ count: count() })
    .from(reservations)
    .where(
      and(
        eq(reservations.userId, userId),
        inArray(reservations.status, ["ready_to_harvest", "harvested"])
      )
    )

  const inTransit = await db
    .select({ count: count() })
    .from(shipments)
    .innerJoin(reservations, eq(shipments.reservationId, reservations.id))
    .where(
      and(
        eq(reservations.userId, userId),
        inArray(shipments.status, ["in_transit", "out_for_delivery", "picked_up"])
      )
    )

  const totalSpent = await db
    .select({
      total: sql<number>`COALESCE(SUM(${reservations.depositPaid}), 0)`,
    })
    .from(reservations)
    .where(eq(reservations.userId, userId))

  return {
    activeReservations: activeRes[0]?.count ?? 0,
    upcomingHarvests: upcomingHarvests[0]?.count ?? 0,
    inTransitShipments: inTransit[0]?.count ?? 0,
    totalSpent: totalSpent[0]?.total ?? 0,
  }
}

// ---------------------------------------------------------------------------
// Shipments
// ---------------------------------------------------------------------------

export async function getShipments(userId: string) {
  const rows = await db
    .select({
      shipment: shipments,
      reservation: reservations,
      harvest: harvests,
    })
    .from(shipments)
    .innerJoin(reservations, eq(shipments.reservationId, reservations.id))
    .innerJoin(harvests, eq(shipments.harvestId, harvests.id))
    .where(eq(reservations.userId, userId))
    .orderBy(desc(shipments.createdAt))

  // Get farm names
  const resIds = rows.map((r) => r.reservation.id)
  const plotFarms = new Map<string, string>()
  const treeFarms = new Map<string, string>()

  if (resIds.length > 0) {
    const resWithPlots = await db
      .select({ resId: reservations.id, plotId: reservations.plotId, treeId: reservations.treeId })
      .from(reservations)
      .where(inArray(reservations.id, resIds))

    const plotIds = resWithPlots.filter((r) => r.plotId).map((r) => r.plotId!)
    const treeIds = resWithPlots.filter((r) => r.treeId).map((r) => r.treeId!)

    if (plotIds.length > 0) {
      const plotRows = await db
        .select({ plotId: plots.id, farmId: plots.farmId })
        .from(plots)
        .where(inArray(plots.id, plotIds))
      plotRows.forEach((p) => plotFarms.set(p.plotId, p.farmId))
    }

    if (treeIds.length > 0) {
      const treeRows = await db
        .select({ treeId: trees.id, farmId: trees.farmId })
        .from(trees)
        .where(inArray(trees.id, treeIds))
      treeRows.forEach((t) => treeFarms.set(t.treeId, t.farmId))
    }
  }

  const allFarmIds = new Set([...plotFarms.values(), ...treeFarms.values()])
  const farmMap = new Map<string, string>()
  if (allFarmIds.size > 0) {
    const farmRows = await db
      .select({ id: farms.id, name: farms.name })
      .from(farms)
      .where(inArray(farms.id, Array.from(allFarmIds)))
    farmRows.forEach((f) => farmMap.set(f.id, f.name))
  }

  return rows.map((r) => {
    const plotId = r.reservation.plotId
    const treeId = r.reservation.treeId
    const farmId = plotId
      ? plotFarms.get(plotId)
      : treeId
        ? treeFarms.get(treeId)
        : undefined
    return {
      ...r.shipment,
      reservation: r.reservation,
      harvest: r.harvest,
      farmName: farmId ? farmMap.get(farmId) ?? "Unknown Farm" : "Unknown Farm",
    }
  })
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export type ProductFilters = {
  search?: string
  category?: string
  farmId?: string
  page?: number
  perPage?: number
}

export async function getProducts(filters?: ProductFilters) {
  const page = filters?.page ?? 1
  const perPage = filters?.perPage ?? 12
  const offset = (page - 1) * perPage

  const conditions: ReturnType<typeof eq>[] = []

  if (filters?.search) {
    conditions.push(like(products.name, `%${filters.search}%`))
  }
  if (filters?.category) {
    conditions.push(eq(products.category, filters.category))
  }
  if (filters?.farmId) {
    conditions.push(eq(products.farmId, filters.farmId))
  }

  const whereClause =
    conditions.length > 0 ? and(...conditions) : undefined

  const rows = await db
    .select({
      product: products,
      farmName: farms.name,
    })
    .from(products)
    .innerJoin(farms, eq(products.farmId, farms.id))
    .where(whereClause)
    .orderBy(desc(products.createdAt))
    .limit(perPage)
    .offset(offset)

  const totalResult = await db
    .select({ count: count() })
    .from(products)
    .where(whereClause)

  return {
    products: rows,
    total: totalResult[0]?.count ?? 0,
  }
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export async function getOrders(userId: string) {
  const orderRows = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt))

  const orderIdArr = orderRows.map((o) => o.id)
  const itemRows =
    orderIdArr.length > 0
      ? await db
          .select({
            item: orderItems,
            productName: products.name,
            productImage: products.image,
          })
          .from(orderItems)
          .innerJoin(products, eq(orderItems.productId, products.id))
          .where(inArray(orderItems.orderId, orderIdArr))
      : []

  const itemsByOrder = new Map<string, typeof itemRows>()
  itemRows.forEach((i) => {
    const arr = itemsByOrder.get(i.item.orderId) ?? []
    arr.push(i)
    itemsByOrder.set(i.item.orderId, arr)
  })

  return orderRows.map((o) => ({
    ...o,
    items: itemsByOrder.get(o.id) ?? [],
  }))
}

// ---------------------------------------------------------------------------
// Recent crop updates for a user (across all their reservations)
// ---------------------------------------------------------------------------

export async function getRecentCropUpdates(userId: string, limit = 5) {
  const userResIds = await db
    .select({ id: reservations.id })
    .from(reservations)
    .where(eq(reservations.userId, userId))

  const resIds = userResIds.map((r) => r.id)
  if (resIds.length === 0) return []

  const updates = await db
    .select()
    .from(cropUpdates)
    .where(inArray(cropUpdates.reservationId, resIds))
    .orderBy(desc(cropUpdates.createdAt))
    .limit(limit)

  return updates
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export async function getFirstConsumer() {
  const user = await db
    .select()
    .from(users)
    .where(eq(users.role, "consumer"))
    .limit(1)
  return user[0] ?? null
}

export async function getUserById(userId: string) {
  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1)
  return user[0] ?? null
}

export async function getDistinctLocations() {
  const rows = await db
    .selectDistinct({ location: farms.location })
    .from(farms)
    .orderBy(farms.location)
  return rows.map((r) => r.location)
}

export async function getDistinctCropTypes() {
  const rows = await db
    .selectDistinct({ cropType: plots.cropType })
    .from(plots)
    .orderBy(plots.cropType)
  return rows.map((r) => r.cropType)
}
