import { getServerUserId } from "@/lib/auth"
import { getUserReservations } from "@/lib/db/queries"
import { PageHeader } from "@/components/shared/page-header"
import { ReservationCard } from "@/components/reservations/reservation-card"
import { ReservationTabs } from "./reservation-tabs"

type PageProps = {
  searchParams: Promise<{ status?: string }>
}

export default async function ReservationsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const userId = await getServerUserId()
  const status = params.status ?? "all"
  const reservations = await getUserReservations(userId, status)

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Reservations"
        description="Track your farm plot and tree reservations"
      />

      <ReservationTabs currentStatus={status} />

      {reservations.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {reservations.map((r) => (
            <ReservationCard key={r.id} reservation={r} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-sm text-muted-foreground">
          No reservations found{status !== "all" ? ` with status "${status}"` : ""}.
        </div>
      )}
    </div>
  )
}
