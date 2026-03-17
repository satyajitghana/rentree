import { cookies } from "next/headers"
import { eq, and, inArray } from "drizzle-orm"
import Link from "next/link"
import {
  Plus,
  FileText,
  Wheat,
  AlertCircle,
  CalendarCheck,
  Clock,
} from "lucide-react"

import { db } from "@/lib/db"
import { farms, reservations, plots, trees, harvests } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { FarmerStatsCards } from "@/components/farmer/stats-cards"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { FarmerRevenueChart } from "./revenue-chart"

async function getFarmerId() {
  const cookieStore = await cookies()
  return cookieStore.get("rentree-user-id")?.value ?? "farmer-1"
}

export default async function FarmerDashboardPage() {
  const farmerId = await getFarmerId()

  const farmerFarms = await db
    .select()
    .from(farms)
    .where(eq(farms.farmerId, farmerId))

  const farmIds = farmerFarms.map((f) => f.id)

  let farmerReservations: typeof reservations.$inferSelect[] = []
  let farmerHarvests: typeof harvests.$inferSelect[] = []

  if (farmIds.length > 0) {
    const farmerPlots = await db
      .select()
      .from(plots)
      .where(inArray(plots.farmId, farmIds))

    const farmerTrees = await db
      .select()
      .from(trees)
      .where(inArray(trees.farmId, farmIds))

    const plotIds = farmerPlots.map((p) => p.id)
    const treeIds = farmerTrees.map((t) => t.id)

    if (plotIds.length > 0 || treeIds.length > 0) {
      const allReservations = await db.select().from(reservations)
      farmerReservations = allReservations.filter(
        (r) =>
          (r.plotId && plotIds.includes(r.plotId)) ||
          (r.treeId && treeIds.includes(r.treeId))
      )
    }

    const resIds = farmerReservations.map((r) => r.id)
    if (resIds.length > 0) {
      farmerHarvests = await db
        .select()
        .from(harvests)
        .where(inArray(harvests.reservationId, resIds))
    }
  }

  const activeFarms = farmerFarms.filter((f) => f.isActive).length
  const activeReservations = farmerReservations.filter(
    (r) => !["completed", "cancelled"].includes(r.status ?? "")
  ).length
  const pendingHarvests = farmerReservations.filter(
    (r) => r.status === "ready_to_harvest"
  ).length
  const revenue = farmerReservations
    .filter((r) => !["cancelled"].includes(r.status ?? ""))
    .reduce((sum, r) => sum + (r.depositPaid ?? 0), 0)

  const pendingConfirm = farmerReservations.filter(
    (r) => r.status === "pending"
  )
  const readyToHarvest = farmerReservations.filter(
    (r) => r.status === "ready_to_harvest"
  )
  const growing = farmerReservations.filter((r) => r.status === "growing")

  const revenueData = [
    { month: "Oct", revenue: Math.round(revenue * 0.12) },
    { month: "Nov", revenue: Math.round(revenue * 0.18) },
    { month: "Dec", revenue: Math.round(revenue * 0.15) },
    { month: "Jan", revenue: Math.round(revenue * 0.22) },
    { month: "Feb", revenue: Math.round(revenue * 0.16) },
    { month: "Mar", revenue: Math.round(revenue * 0.17) },
  ]

  return (
    <div className="space-y-8">
      <PageHeader
        title="Farmer Dashboard"
        description="Overview of your farms, reservations, and revenue"
      />

      <FarmerStatsCards
        activeFarms={activeFarms}
        activeReservations={activeReservations}
        pendingHarvests={pendingHarvests}
        revenue={Math.round(revenue)}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Monthly Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <FarmerRevenueChart data={revenueData} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/app/farmer/farms/new">
                  <Plus className="size-4 text-emerald-600 dark:text-emerald-400" />
                  Add New Farm
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/app/farmer/updates">
                  <FileText className="size-4 text-amber-600 dark:text-amber-400" />
                  Post Crop Update
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/app/farmer/harvests">
                  <Wheat className="size-4 text-teal-600 dark:text-teal-400" />
                  Record Harvest
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {activeFarms === 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-display text-lg font-semibold">Get Started</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Set up your farm in three easy steps
            </p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">1</div>
                <span>Add your first farm</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex size-6 items-center justify-center rounded-full bg-muted text-xs font-bold">2</div>
                <span>Create plots or register trees</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex size-6 items-center justify-center rounded-full bg-muted text-xs font-bold">3</div>
                <span>Start accepting reservations</span>
              </div>
            </div>
            <Button className="mt-4" size="sm" asChild>
              <Link href="/app/farmer/farms/new">Add Your First Farm</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-display">Pending Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pendingConfirm.length > 0 && (
              <div className="flex items-start gap-3 rounded-lg border p-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <AlertCircle className="size-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {pendingConfirm.length} reservation{pendingConfirm.length > 1 ? "s" : ""} awaiting confirmation
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Review and confirm incoming reservations
                  </p>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href="/app/farmer/reservations">Review</Link>
                </Button>
              </div>
            )}

            {readyToHarvest.length > 0 && (
              <div className="flex items-start gap-3 rounded-lg border p-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                  <Wheat className="size-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {readyToHarvest.length} harvest{readyToHarvest.length > 1 ? "s" : ""} ready
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Record harvest details and prepare for shipping
                  </p>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href="/app/farmer/harvests">Manage</Link>
                </Button>
              </div>
            )}

            {growing.length > 0 && (
              <div className="flex items-start gap-3 rounded-lg border p-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <Clock className="size-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {growing.length} active growing season{growing.length > 1 ? "s" : ""}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Keep your customers updated with crop progress
                  </p>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href="/app/farmer/updates">Post Update</Link>
                </Button>
              </div>
            )}

            {pendingConfirm.length === 0 &&
              readyToHarvest.length === 0 &&
              growing.length === 0 && (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  All caught up. Your crops are doing the work.
                </p>
              )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
