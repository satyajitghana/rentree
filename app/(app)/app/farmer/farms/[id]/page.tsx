import { eq, inArray } from "drizzle-orm"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Pencil } from "lucide-react"
import { PiMapPinFill, PiStarFill, PiLeafFill } from "react-icons/pi"

import { db } from "@/lib/db"
import { farms, plots, trees, reservations } from "@/lib/db/schema"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { FarmTabs } from "./farm-tabs"

export default async function ManageFarmPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [farm] = await db.select().from(farms).where(eq(farms.id, id))
  if (!farm) return notFound()

  const farmPlots = await db.select().from(plots).where(eq(plots.farmId, id))
  const farmTrees = await db.select().from(trees).where(eq(trees.farmId, id))

  const plotIds = farmPlots.map((p) => p.id)
  const treeIds = farmTrees.map((t) => t.id)

  let farmReservations: (typeof reservations.$inferSelect)[] = []
  if (plotIds.length > 0 || treeIds.length > 0) {
    const allRes = await db.select().from(reservations)
    farmReservations = allRes.filter(
      (r) =>
        (r.plotId && plotIds.includes(r.plotId)) ||
        (r.treeId && treeIds.includes(r.treeId))
    )
  }

  const images = (() => {
    try {
      return JSON.parse(farm.images)
    } catch {
      return [farm.images]
    }
  })()

  return (
    <div className="space-y-6">
      <PageHeader title={farm.name} description="Manage your farm, plots, trees, and reservations">
        <Button asChild variant="outline" size="sm">
          <Link href={`/app/farmer/farms/${id}/canopy`}>
            <PiLeafFill className="size-4" />
            Canopy Dashboard
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href={`/app/farmer/farms/${id}/edit`}>
            <Pencil className="size-4" />
            Edit Farm
          </Link>
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="flex flex-col gap-4 sm:flex-row">
          {images[0] && (
            <div className="h-32 w-full shrink-0 overflow-hidden rounded-lg sm:w-48">
              <img
                src={images[0]}
                alt={farm.name}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <PiMapPinFill className="size-4" />
              {farm.location}
            </div>
            <p className="text-sm text-muted-foreground">{farm.description}</p>
            <div className="flex flex-wrap gap-2">
              {farm.isOrganic && (
                <Badge className="bg-green-600 text-white">Organic</Badge>
              )}
              {farm.farmSize && (
                <Badge variant="outline">{farm.farmSize}</Badge>
              )}
              {farm.rating !== null && farm.rating > 0 && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <PiStarFill className="size-3 fill-amber-400 text-amber-400" />
                  {farm.rating.toFixed(1)}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <FarmTabs
        farmId={id}
        plots={farmPlots.map((p) => ({
          id: p.id,
          name: p.name,
          size: p.size,
          cropType: p.cropType,
          season: p.season,
          farmPrice: p.farmPrice,
          status: p.status ?? "available",
        }))}
        trees={farmTrees.map((t) => ({
          id: t.id,
          treeNumber: t.treeNumber,
          treeType: t.treeType,
          qrCode: t.qrCode,
          estimatedYield: t.estimatedYield,
          farmPrice: t.farmPrice,
          status: t.status ?? "available",
        }))}
        reservations={farmReservations}
      />
    </div>
  )
}
