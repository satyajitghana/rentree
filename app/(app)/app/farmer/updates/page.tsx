import { cookies } from "next/headers"
import { eq, inArray } from "drizzle-orm"

import { db } from "@/lib/db"
import {
  farms,
  plots,
  trees,
  reservations,
  cropUpdates,
} from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { CropUpdateForm } from "@/components/farmer/crop-update-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"

async function getFarmerId() {
  const cookieStore = await cookies()
  return cookieStore.get("rentree-user-id")?.value ?? "farmer-1"
}

export default async function FarmerUpdatesPage() {
  const farmerId = await getFarmerId()

  const farmerFarms = db
    .select()
    .from(farms)
    .where(eq(farms.farmerId, farmerId))
    .all()

  const farmIds = farmerFarms.map((f) => f.id)

  let farmerReservations: (typeof reservations.$inferSelect)[] = []
  let recentUpdates: (typeof cropUpdates.$inferSelect)[] = []

  if (farmIds.length > 0) {
    const farmerPlots = db.select().from(plots).where(inArray(plots.farmId, farmIds)).all()
    const farmerTrees = db.select().from(trees).where(inArray(trees.farmId, farmIds)).all()

    const plotIds = farmerPlots.map((p) => p.id)
    const treeIds = farmerTrees.map((t) => t.id)
    const plotMap = Object.fromEntries(farmerPlots.map((p) => [p.id, p]))
    const treeMap = Object.fromEntries(farmerTrees.map((t) => [t.id, t]))

    if (plotIds.length > 0 || treeIds.length > 0) {
      const allRes = db.select().from(reservations).all()
      farmerReservations = allRes.filter(
        (r) =>
          (r.plotId && plotIds.includes(r.plotId)) ||
          (r.treeId && treeIds.includes(r.treeId))
      )
    }

    const resIds = farmerReservations.map((r) => r.id)
    if (resIds.length > 0) {
      recentUpdates = db
        .select()
        .from(cropUpdates)
        .where(inArray(cropUpdates.reservationId, resIds))
        .all()
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 20)
    }
  }

  const activeReservations = farmerReservations.filter(
    (r) => ["confirmed", "growing", "ready_to_harvest"].includes(r.status ?? "")
  )

  const reservationOptions = activeReservations.map((r) => ({
    id: r.id,
    label: `${r.type === "plot" ? "Plot" : "Tree"} — ${r.id.slice(0, 8)}... (${r.status})`,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Post Crop Update"
        description="Keep consumers informed about their crops"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <CropUpdateForm reservations={reservationOptions} />

        <Card>
          <CardHeader>
            <CardTitle className="font-display">Recent Updates</CardTitle>
          </CardHeader>
          <CardContent>
            {recentUpdates.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No updates posted yet
              </p>
            ) : (
              <div className="space-y-4">
                {recentUpdates.map((update) => (
                  <div key={update.id} className="flex gap-3 border-b pb-3 last:border-0">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <span className="text-xs font-bold">
                        {update.growthPercentage ?? 0}%
                      </span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{update.title}</p>
                        <StatusBadge status={update.type ?? "update"} />
                      </div>
                      {update.notes && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {update.notes}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {new Date(update.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
