"use client"

import { PiPlantFill, PiCalendarCheckFill, PiGrainsFill, PiCurrencyInrFill } from "react-icons/pi"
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
        icon={<PiPlantFill className="size-5 text-emerald-600 dark:text-emerald-400" />}
        className="border-emerald-200/50 bg-emerald-50 dark:border-emerald-800/30 dark:bg-emerald-950/20"
        iconClassName="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400"
        trend={{ value: 12, label: "vs last season" }}
      />
      <StatCard
        title="Active Reservations"
        value={activeReservations}
        icon={<PiCalendarCheckFill className="size-5 text-amber-600 dark:text-amber-400" />}
        className="border-amber-200/50 bg-amber-50 dark:border-amber-800/30 dark:bg-amber-950/20"
        iconClassName="bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400"
        trend={{ value: 8, label: "vs last month" }}
      />
      <StatCard
        title="Pending Harvests"
        value={pendingHarvests}
        icon={<PiGrainsFill className="size-5 text-teal-600 dark:text-teal-400" />}
        className="border-teal-200/50 bg-teal-50 dark:border-teal-800/30 dark:bg-teal-950/20"
        iconClassName="bg-teal-100 text-teal-600 dark:bg-teal-900/40 dark:text-teal-400"
        description="Ready for harvest"
      />
      <StatCard
        title="Revenue This Season"
        value={`₹${revenue.toLocaleString()}`}
        icon={<PiCurrencyInrFill className="size-5 text-violet-600 dark:text-violet-400" />}
        className="border-violet-200/50 bg-violet-50 dark:border-violet-800/30 dark:bg-violet-950/20"
        iconClassName="bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400"
        trend={{ value: 15, label: "vs last season" }}
      />
    </div>
  )
}
