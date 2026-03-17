import Link from "next/link"
import {
  CalendarDaysIcon,
  SproutIcon,
  TruckIcon,
  WalletIcon,
  MapIcon,
  ArrowRightIcon,
} from "lucide-react"

import { getServerUserId } from "@/lib/auth"
import {
  getUserDashboardStats,
  getUserReservations,
  getRecentCropUpdates,
  getUserById,
} from "@/lib/db/queries"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ReservationCard } from "@/components/reservations/reservation-card"
import { CropUpdateCard } from "@/components/reservations/crop-update-card"

export default async function ConsumerDashboard() {
  const userId = await getServerUserId()
  const [stats, activeReservations, recentUpdates, user] = await Promise.all([
    getUserDashboardStats(userId),
    getUserReservations(userId, "active"),
    getRecentCropUpdates(userId, 4),
    getUserById(userId),
  ])

  const displayName = user?.name?.split(" ")[0] ?? "there"

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${displayName}`}
        description="Track your farm reservations, harvests, and deliveries"
      />

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Reservations"
          value={stats.activeReservations}
          icon={<CalendarDaysIcon className="size-5" />}
        />
        <StatCard
          title="Upcoming Harvests"
          value={stats.upcomingHarvests}
          icon={<SproutIcon className="size-5" />}
        />
        <StatCard
          title="In Transit"
          value={stats.inTransitShipments}
          icon={<TruckIcon className="size-5" />}
        />
        <StatCard
          title="Total Invested"
          value={`$${stats.totalSpent.toLocaleString()}`}
          icon={<WalletIcon className="size-5" />}
        />
      </div>

      {/* CTA Card */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-transparent">
        <CardContent className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold">
              Find Your Perfect Farm Match
            </h3>
            <p className="text-sm text-muted-foreground">
              Browse organic farms, rent a plot, or adopt a tree. Fresh produce
              delivered to your door.
            </p>
          </div>
          <Button asChild>
            <Link href="/app/farms">
              <MapIcon className="size-4" />
              Browse Farms
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Active Reservations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">
            Active Reservations
          </h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/app/reservations">
              View all
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </Button>
        </div>

        {activeReservations.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {activeReservations.slice(0, 4).map((r) => (
              <ReservationCard key={r.id} reservation={r} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              No active reservations yet.{" "}
              <Link href="/app/farms" className="text-primary underline underline-offset-4">
                Browse farms
              </Link>{" "}
              to get started!
            </CardContent>
          </Card>
        )}
      </div>

      {/* Recent Crop Updates */}
      {recentUpdates.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-display text-lg font-semibold">
            Recent Crop Updates
          </h2>
          <div className="space-y-3">
            {recentUpdates.map((update) => (
              <CropUpdateCard key={update.id} update={update} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
