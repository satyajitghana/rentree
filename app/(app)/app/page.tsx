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

function getGreeting(firstName: string) {
  const hour = new Date().getHours()
  if (hour < 12) {
    return {
      title: `Good morning, ${firstName}`,
      description: "Your farm plots are soaking up the morning sun",
    }
  }
  if (hour < 17) {
    return {
      title: `Good afternoon, ${firstName}`,
      description: "Here's what's growing for you today",
    }
  }
  if (hour < 21) {
    return {
      title: `Good evening, ${firstName}`,
      description: "Your crops are resting. Here's where things stand",
    }
  }
  return {
    title: `Burning the midnight oil, ${firstName}?`,
    description: "Everything's growing while you sleep",
  }
}

export default async function ConsumerDashboard() {
  const userId = await getServerUserId()
  const [stats, activeReservations, recentUpdates, user] = await Promise.all([
    getUserDashboardStats(userId),
    getUserReservations(userId, "active"),
    getRecentCropUpdates(userId, 4),
    getUserById(userId),
  ])

  const displayName = user?.name?.split(" ")[0] ?? "there"
  const { title, description } = getGreeting(displayName)

  return (
    <div className="space-y-8">
      <PageHeader
        title={title}
        description={description}
      />

      {stats.activeReservations === 0 && (
        <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-emerald-50 to-teal-50/30 p-6 dark:from-emerald-950/20 dark:to-teal-950/10">
          <h3 className="font-display text-lg font-semibold text-foreground">Welcome to Rentree</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Start by browsing farms near you. Pick a plot or adopt a tree, and we'll keep you updated as your crops grow.
          </p>
          <div className="mt-4 flex gap-3">
            <Button size="sm" asChild>
              <Link href="/app/farms">Browse Farms</Link>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <Link href="/app/match">Find a Match</Link>
            </Button>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Reservations"
          value={stats.activeReservations}
          icon={<CalendarDaysIcon className="size-5 text-emerald-600 dark:text-emerald-400" />}
          className="border-emerald-200/50 bg-emerald-50 dark:border-emerald-800/30 dark:bg-emerald-950/20"
          iconClassName="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
        />
        <StatCard
          title="Upcoming Harvests"
          value={stats.upcomingHarvests}
          icon={<SproutIcon className="size-5 text-amber-600 dark:text-amber-400" />}
          className="border-amber-200/50 bg-amber-50 dark:border-amber-800/30 dark:bg-amber-950/20"
          iconClassName="bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
        />
        <StatCard
          title="In Transit"
          value={stats.inTransitShipments}
          icon={<TruckIcon className="size-5 text-sky-600 dark:text-sky-400" />}
          className="border-sky-200/50 bg-sky-50 dark:border-sky-800/30 dark:bg-sky-950/20"
          iconClassName="bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-400"
        />
        <StatCard
          title="Total Invested"
          value={`₹${stats.totalSpent.toLocaleString()}`}
          icon={<WalletIcon className="size-5 text-violet-600 dark:text-violet-400" />}
          className="border-violet-200/50 bg-violet-50 dark:border-violet-800/30 dark:bg-violet-950/20"
          iconClassName="bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400"
        />
      </div>

      {/* CTA Card */}
      <Card className="border border-emerald-200/40 bg-gradient-to-r from-emerald-50 to-amber-50/50 dark:border-emerald-800/20 dark:from-emerald-950/20 dark:to-amber-950/10">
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
