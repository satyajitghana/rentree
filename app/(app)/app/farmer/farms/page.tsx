import { cookies } from "next/headers"
import { eq, inArray } from "drizzle-orm"
import Link from "next/link"
import { Plus } from "lucide-react"
import { PiMapPinFill, PiCalendarCheckFill, PiTreeFill, PiGridFourFill } from "react-icons/pi"

import { db } from "@/lib/db"
import { farms, plots, trees, reservations } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

async function getFarmerId() {
  const cookieStore = await cookies()
  return cookieStore.get("rentree-user-id")?.value ?? "farmer-1"
}

export default async function FarmerFarmsPage() {
  const farmerId = await getFarmerId()

  const farmerFarms = await db
    .select()
    .from(farms)
    .where(eq(farms.farmerId, farmerId))

  const farmIds = farmerFarms.map((f) => f.id)

  let allPlots: typeof plots.$inferSelect[] = []
  let allTrees: typeof trees.$inferSelect[] = []
  let allReservations: typeof reservations.$inferSelect[] = []

  if (farmIds.length > 0) {
    allPlots = await db.select().from(plots).where(inArray(plots.farmId, farmIds))
    allTrees = await db.select().from(trees).where(inArray(trees.farmId, farmIds))

    const plotIds = allPlots.map((p) => p.id)
    const treeIds = allTrees.map((t) => t.id)

    if (plotIds.length > 0 || treeIds.length > 0) {
      const all = await db.select().from(reservations)
      allReservations = all.filter(
        (r) =>
          (r.plotId && plotIds.includes(r.plotId)) ||
          (r.treeId && treeIds.includes(r.treeId))
      )
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Farms"
        description="Manage your farms, plots, and trees"
      >
        <Button asChild>
          <Link href="/app/farmer/farms/new">
            <Plus className="size-4" />
            Add New Farm
          </Link>
        </Button>
      </PageHeader>

      {farmerFarms.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <PiTreeFill className="size-8" />
            </div>
            <h3 className="font-display text-lg font-medium">Your first farm starts here</h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Get started by adding your first farm. You can then add plots and trees for consumers to rent.
            </p>
            <Button asChild className="mt-4">
              <Link href="/app/farmer/farms/new">
                <Plus className="size-4" />
                Add Your First Farm
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {farmerFarms.map((farm) => {
            const farmPlots = allPlots.filter((p) => p.farmId === farm.id)
            const farmTrees = allTrees.filter((t) => t.farmId === farm.id)
            const farmPlotIds = farmPlots.map((p) => p.id)
            const farmTreeIds = farmTrees.map((t) => t.id)
            const farmReservations = allReservations.filter(
              (r) =>
                (r.plotId && farmPlotIds.includes(r.plotId)) ||
                (r.treeId && farmTreeIds.includes(r.treeId))
            )
            const activeRes = farmReservations.filter(
              (r) => !["completed", "cancelled"].includes(r.status ?? "")
            )

            const images = (() => {
              try {
                return JSON.parse(farm.images)
              } catch {
                return [farm.images]
              }
            })()
            const heroImage = images[0] || "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop"

            return (
              <Link key={farm.id} href={`/app/farmer/farms/${farm.id}`}>
                <Card className="group cursor-pointer overflow-hidden transition-shadow hover:shadow-lg">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={heroImage}
                      alt={farm.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                    {farm.isOrganic && (
                      <Badge className="absolute top-3 left-3 bg-green-600 text-white">
                        Organic
                      </Badge>
                    )}
                  </div>
                  <CardContent className="space-y-3">
                    <div>
                      <h3 className="font-display text-base font-semibold">{farm.name}</h3>
                      <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <PiMapPinFill className="size-3" />
                        {farm.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <PiCalendarCheckFill className="size-3" />
                        {activeRes.length} active
                      </span>
                      <span className="flex items-center gap-1">
                        <PiGridFourFill className="size-3" />
                        {farmPlots.length} plots
                      </span>
                      <span className="flex items-center gap-1">
                        <PiTreeFill className="size-3" />
                        {farmTrees.length} trees
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
