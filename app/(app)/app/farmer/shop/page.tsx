import { cookies } from "next/headers"
import { eq } from "drizzle-orm"

import { db } from "@/lib/db"
import { farms, products } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { ShopManager } from "./shop-manager"

async function getFarmerId() {
  const cookieStore = await cookies()
  return cookieStore.get("rentree-user-id")?.value ?? "farmer-1"
}

export default async function FarmerShopPage() {
  const farmerId = await getFarmerId()

  const farmerFarms = db
    .select()
    .from(farms)
    .where(eq(farms.farmerId, farmerId))
    .all()

  if (farmerFarms.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Shop Management"
          description="Manage your farm shop products"
        />
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No farms found. Add a farm first to manage products.
          </CardContent>
        </Card>
      </div>
    )
  }

  const farmerProducts = db
    .select()
    .from(products)
    .where(eq(products.farmerId, farmerId))
    .all()

  const farmOptions = farmerFarms.map((f) => ({ id: f.id, name: f.name }))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Shop Management"
        description="Manage your farm shop products"
      />
      <ShopManager
        initialProducts={farmerProducts}
        farms={farmOptions}
        farmerId={farmerId}
      />
    </div>
  )
}
