import { PageHeader } from "@/components/shared/page-header"
import { FarmForm } from "@/components/farmer/farm-form"

export default function NewFarmPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Add New Farm"
        description="Create a new farm listing for consumers to discover"
      />
      <FarmForm mode="create" />
    </div>
  )
}
