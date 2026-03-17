import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { db } from "@/lib/db"
import { farms } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { CanopyDashboard } from "./canopy-dashboard"

export default async function CanopyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [farm] = await db.select().from(farms).where(eq(farms.id, id))
  if (!farm) return notFound()

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${farm.name} — Canopy`}
        description="Real-time farm monitoring and IoT sensor data"
      />
      <CanopyDashboard farmName={farm.name} />
    </div>
  )
}
