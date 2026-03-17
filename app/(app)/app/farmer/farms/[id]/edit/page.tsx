import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"

import { db } from "@/lib/db"
import { farms } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { FarmForm } from "@/components/farmer/farm-form"

export default async function EditFarmPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [farm] = await db.select().from(farms).where(eq(farms.id, id))
  if (!farm) return notFound()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title={`Edit ${farm.name}`}
        description="Update your farm details"
      />
      <FarmForm
        mode="edit"
        farm={{
          id: farm.id,
          name: farm.name,
          description: farm.description,
          location: farm.location,
          farmSize: farm.farmSize ?? "",
          isOrganic: farm.isOrganic ?? true,
          certifications: farm.certifications ?? "",
          images: farm.images,
        }}
      />
    </div>
  )
}
