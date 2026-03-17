import { cookies } from "next/headers"
import { eq, inArray } from "drizzle-orm"

import { db } from "@/lib/db"
import { farms, plots, trees, reservations, users } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { ReservationsTable } from "./reservations-table"

async function getFarmerId() {
  const cookieStore = await cookies()
  return cookieStore.get("rentree-user-id")?.value ?? "farmer-1"
}

export default async function FarmerReservationsPage() {
  const farmerId = await getFarmerId()

  const farmerFarms = db
    .select()
    .from(farms)
    .where(eq(farms.farmerId, farmerId))
    .all()

  const farmIds = farmerFarms.map((f) => f.id)
  if (farmIds.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Incoming Reservations"
          description="Manage reservations from consumers"
        />
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No farms found. Add a farm first to receive reservations.
          </CardContent>
        </Card>
      </div>
    )
  }

  const farmerPlots = db.select().from(plots).where(inArray(plots.farmId, farmIds)).all()
  const farmerTrees = db.select().from(trees).where(inArray(trees.farmId, farmIds)).all()

  const plotIds = farmerPlots.map((p) => p.id)
  const treeIds = farmerTrees.map((t) => t.id)

  let farmerReservations: (typeof reservations.$inferSelect)[] = []
  if (plotIds.length > 0 || treeIds.length > 0) {
    const allRes = db.select().from(reservations).all()
    farmerReservations = allRes.filter(
      (r) =>
        (r.plotId && plotIds.includes(r.plotId)) ||
        (r.treeId && treeIds.includes(r.treeId))
    )
  }

  const userIds = [...new Set(farmerReservations.map((r) => r.userId))]
  const allUsers = userIds.length > 0
    ? db.select().from(users).where(inArray(users.id, userIds)).all()
    : []
  const userMap = Object.fromEntries(allUsers.map((u) => [u.id, u]))

  const plotMap = Object.fromEntries(farmerPlots.map((p) => [p.id, p]))
  const treeMap = Object.fromEntries(farmerTrees.map((t) => [t.id, t]))

  const enriched = farmerReservations.map((r) => ({
    ...r,
    status: r.status ?? "pending",
    userName: userMap[r.userId]?.name ?? "Unknown",
    itemName: r.plotId
      ? plotMap[r.plotId]?.name ?? "Plot"
      : r.treeId
        ? treeMap[r.treeId]?.treeNumber ?? "Tree"
        : "Unknown",
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Incoming Reservations"
        description="Review and manage consumer reservations"
      />
      <ReservationsTable reservations={enriched} />
    </div>
  )
}
