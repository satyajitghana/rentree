import { cookies } from "next/headers"
import { eq, inArray } from "drizzle-orm"

import { db } from "@/lib/db"
import { farms, plots, trees, reservations, harvests } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { HarvestsManager } from "./harvests-manager"

async function getFarmerId() {
  const cookieStore = await cookies()
  return cookieStore.get("rentree-user-id")?.value ?? "farmer-1"
}

export default async function FarmerHarvestsPage() {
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
          title="Harvest Management"
          description="Record and manage harvests"
        />
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No farms found. Add a farm first.
          </CardContent>
        </Card>
      </div>
    )
  }

  const farmerPlots = db.select().from(plots).where(inArray(plots.farmId, farmIds)).all()
  const farmerTrees = db.select().from(trees).where(inArray(trees.farmId, farmIds)).all()

  const plotIds = farmerPlots.map((p) => p.id)
  const treeIds = farmerTrees.map((t) => t.id)
  const plotMap = Object.fromEntries(farmerPlots.map((p) => [p.id, p]))
  const treeMap = Object.fromEntries(farmerTrees.map((t) => [t.id, t]))

  let farmerReservations: (typeof reservations.$inferSelect)[] = []
  if (plotIds.length > 0 || treeIds.length > 0) {
    const allRes = db.select().from(reservations).all()
    farmerReservations = allRes.filter(
      (r) =>
        (r.plotId && plotIds.includes(r.plotId)) ||
        (r.treeId && treeIds.includes(r.treeId))
    )
  }

  const harvestableReservations = farmerReservations.filter(
    (r) => ["ready_to_harvest", "growing", "confirmed"].includes(r.status ?? "")
  )

  const resIds = farmerReservations.map((r) => r.id)
  let existingHarvests: (typeof harvests.$inferSelect)[] = []
  if (resIds.length > 0) {
    existingHarvests = db
      .select()
      .from(harvests)
      .where(inArray(harvests.reservationId, resIds))
      .all()
  }

  const enrichedReservations = harvestableReservations.map((r) => ({
    id: r.id,
    type: r.type,
    status: r.status ?? "pending",
    itemName: r.plotId
      ? plotMap[r.plotId]?.name ?? "Plot"
      : r.treeId
        ? treeMap[r.treeId]?.treeNumber ?? "Tree"
        : "Unknown",
    cropType: r.plotId
      ? plotMap[r.plotId]?.cropType ?? ""
      : r.treeId
        ? treeMap[r.treeId]?.treeType ?? ""
        : "",
    totalAmount: r.totalAmount,
  }))

  const enrichedHarvests = existingHarvests.map((h) => {
    const res = farmerReservations.find((r) => r.id === h.reservationId)
    return {
      ...h,
      itemName: res?.plotId
        ? plotMap[res.plotId]?.name ?? "Plot"
        : res?.treeId
          ? treeMap[res.treeId]?.treeNumber ?? "Tree"
          : "Unknown",
    }
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Harvest Management"
        description="Record harvests and prepare for shipping"
      />
      <HarvestsManager
        reservations={enrichedReservations}
        harvests={enrichedHarvests}
      />
    </div>
  )
}
