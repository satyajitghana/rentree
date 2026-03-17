"use client"

import { Sprout, CalendarCheck, Wheat, DollarSign } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"

export function FarmerStatsCards({
  activeFarms = 0,
  activeReservations = 0,
  pendingHarvests = 0,
  revenue = 0,
}: {
  activeFarms?: number
  activeReservations?: number
  pendingHarvests?: number
  revenue?: number
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active Farms"
        value={activeFarms}
        icon={<Sprout className="size-5" />}
        trend={{ value: 12, label: "vs last season" }}
      />
      <StatCard
        title="Active Reservations"
        value={activeReservations}
        icon={<CalendarCheck className="size-5" />}
        trend={{ value: 8, label: "vs last month" }}
      />
      <StatCard
        title="Pending Harvests"
        value={pendingHarvests}
        icon={<Wheat className="size-5" />}
        description="Ready for harvest"
      />
      <StatCard
        title="Revenue This Season"
        value={`$${revenue.toLocaleString()}`}
        icon={<DollarSign className="size-5" />}
        trend={{ value: 15, label: "vs last season" }}
      />
    </div>
  )
}
