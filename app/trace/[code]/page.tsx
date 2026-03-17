import { notFound } from "next/navigation"
import {
  ShieldCheck,
  TreePine,
  MapPin,
  CalendarDays,
  Sprout,
  Package,
  Truck,
  Home,
  Star,
  Leaf,
} from "lucide-react"

import { db, schema } from "@/lib/db"
import { eq, desc } from "drizzle-orm"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const { trees, farms, reservations, cropUpdates, harvests, shipments, users } = schema

type TraceTimelineItem = {
  id: string
  title: string
  description?: string
  date: string
  status: "completed" | "current" | "upcoming"
  photos?: string[]
}

function TraceTimeline({ items }: { items: TraceTimelineItem[] }) {
  return (
    <div className="relative space-y-0">
      {items.map((item, index) => (
        <div key={item.id} className="relative flex gap-4 pb-8 last:pb-0">
          {index < items.length - 1 && (
            <div className="absolute left-3 top-6 h-[calc(100%-1.5rem)] w-px -translate-x-1/2 bg-border" />
          )}
          <div className="flex size-6 shrink-0 items-center justify-center">
            {item.status === "completed" ? (
              <div className="flex size-6 items-center justify-center rounded-full bg-green-600 text-white">
                <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            ) : item.status === "current" ? (
              <div className="relative flex size-6 items-center justify-center">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/40" />
                <span className="relative inline-flex size-3 rounded-full bg-primary" />
              </div>
            ) : (
              <div className="flex size-6 items-center justify-center">
                <span className="inline-flex size-3 rounded-full bg-muted-foreground/30" />
              </div>
            )}
          </div>
          <div className="flex-1 space-y-1 pt-0.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium leading-snug">{item.title}</p>
              <time className="shrink-0 text-xs text-muted-foreground">
                {new Date(item.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </div>
            {item.description && (
              <p className="text-sm text-muted-foreground">{item.description}</p>
            )}
            {item.photos && item.photos.length > 0 && (
              <div className="flex gap-2 pt-1">
                {item.photos.map((photo, i) => (
                  <img
                    key={i}
                    src={photo}
                    alt=""
                    className="size-16 rounded-md object-cover ring-1 ring-border"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default async function TracePage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const decodedCode = decodeURIComponent(code)

  // Look up tree by QR code
  const [tree] = await db
    .select()
    .from(trees)
    .where(eq(trees.qrCode, decodedCode))

  if (!tree) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-muted">
          <TreePine className="size-10 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold">Code not found</h1>
          <p className="max-w-md text-sm text-muted-foreground">
            We could not find a tree or product linked to this code. It may
            have expired or been entered incorrectly.
          </p>
        </div>
        <a
          href="/"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Visit rentree
        </a>
      </div>
    )
  }

  // Fetch farm
  const [farm] = await db
    .select()
    .from(farms)
    .where(eq(farms.id, tree.farmId))

  // Fetch farmer
  const [farmer] = farm
    ? await db.select().from(users).where(eq(users.id, farm.farmerId))
    : [null]

  // Fetch reservation for this tree
  const [reservation] = await db
    .select()
    .from(reservations)
    .where(eq(reservations.treeId, tree.id))

  // Fetch crop updates
  const updates = reservation
    ? await db
        .select()
        .from(cropUpdates)
        .where(eq(cropUpdates.reservationId, reservation.id))
        .orderBy(cropUpdates.createdAt)
    : []

  // Fetch harvest
  const [harvest] = reservation
    ? await db
        .select()
        .from(harvests)
        .where(eq(harvests.reservationId, reservation.id))
    : [null]

  // Fetch shipment
  const [shipment] = reservation
    ? await db
        .select()
        .from(shipments)
        .where(eq(shipments.reservationId, reservation.id))
    : [null]

  // Build timeline
  const timelineItems: TraceTimelineItem[] = []

  // Planted event
  if (updates.length > 0) {
    const firstUpdate = updates[0]
    timelineItems.push({
      id: "planted",
      title: "Planted & Growing",
      description: firstUpdate.notes ?? "Your tree was planted and cared for on the farm.",
      date: firstUpdate.createdAt,
      status: "completed",
      photos: firstUpdate.photos ? JSON.parse(firstUpdate.photos) : undefined,
    })
  }

  // Growth updates
  for (const update of updates.slice(1)) {
    const parsedPhotos = update.photos ? JSON.parse(update.photos) : undefined
    timelineItems.push({
      id: update.id,
      title: update.title,
      description: update.notes ?? undefined,
      date: update.createdAt,
      status: "completed",
      photos: parsedPhotos,
    })
  }

  // Harvest
  if (harvest) {
    const parsedPhotos = harvest.photos ? JSON.parse(harvest.photos) : undefined
    timelineItems.push({
      id: "harvest",
      title: `Harvested - ${harvest.yieldAmount}`,
      description: `Quality: ${harvest.quality}${harvest.notes ? ` - ${harvest.notes}` : ""}`,
      date: harvest.harvestDate,
      status: "completed",
      photos: parsedPhotos,
    })
  }

  // Shipment
  if (shipment) {
    timelineItems.push({
      id: "shipped",
      title: shipment.status === "delivered" ? "Delivered" : "Shipped",
      description: shipment.carrier
        ? `Via ${shipment.carrier}${shipment.trackingNumber ? ` - ${shipment.trackingNumber}` : ""}`
        : "On its way to you",
      date: shipment.actualDelivery ?? shipment.createdAt,
      status: shipment.status === "delivered" ? "completed" : "current",
    })
  }

  // If no events yet, add a placeholder
  if (timelineItems.length === 0) {
    timelineItems.push({
      id: "registered",
      title: "Tree Registered",
      description: "This tree has been registered in the rentree system.",
      date: tree.createdAt,
      status: "current",
    })
  }

  const farmImages: string[] = farm ? JSON.parse(farm.images) : []

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={
            tree.image ??
            farmImages[0] ??
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80&fit=crop"
          }
          alt={`${tree.treeType} tree`}
          className="aspect-[16/9] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex flex-wrap items-center gap-2 pb-2">
            <Badge className="bg-green-600 text-white">
              <ShieldCheck className="size-3" />
              Verified Provenance
            </Badge>
            {farm?.isOrganic && (
              <Badge className="bg-emerald-600 text-white">
                <Leaf className="size-3" />
                Organic
              </Badge>
            )}
          </div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {tree.treeType} Tree #{tree.treeNumber}
          </h1>
          {farm && (
            <p className="flex items-center gap-1.5 text-sm text-white/80">
              <MapPin className="size-3.5" />
              {farm.name}, {farm.location}
            </p>
          )}
        </div>
      </div>

      {/* Verified badge */}
      <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/30">
        <ShieldCheck className="size-6 text-green-600" />
        <div>
          <p className="text-sm font-medium text-green-900 dark:text-green-100">
            Your produce, verified
          </p>
          <p className="text-xs text-green-700 dark:text-green-400">
            This tree&apos;s full journey is tracked and verified by rentree
          </p>
        </div>
      </div>

      {/* Tree Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display">
            <TreePine className="size-5 text-primary" />
            Tree Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Tree Type
              </p>
              <p className="text-sm font-medium">{tree.treeType}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Tree Number
              </p>
              <p className="text-sm font-medium">#{tree.treeNumber}</p>
            </div>
            {tree.age && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Age
                </p>
                <p className="text-sm font-medium">{tree.age}</p>
              </div>
            )}
            {tree.estimatedYield && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Estimated Yield
                </p>
                <p className="text-sm font-medium">{tree.estimatedYield}</p>
              </div>
            )}
            {tree.harvestMonth && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Harvest Month
                </p>
                <p className="text-sm font-medium">{tree.harvestMonth}</p>
              </div>
            )}
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                Status
              </p>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
              >
                {(tree.status ?? "available")
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase())}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Harvest Details */}
      {harvest && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <Package className="size-5 text-primary" />
              Harvest Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Yield
                </p>
                <p className="text-sm font-medium">{harvest.yieldAmount}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Quality
                </p>
                <Badge
                  variant="secondary"
                  className={
                    harvest.quality === "premium"
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                      : ""
                  }
                >
                  {harvest.quality.charAt(0).toUpperCase() +
                    harvest.quality.slice(1)}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Harvest Date
                </p>
                <p className="text-sm font-medium">
                  {new Date(harvest.harvestDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Journey Timeline */}
      {timelineItems.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <CalendarDays className="size-5 text-primary" />
              Growth Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TraceTimeline items={timelineItems} />
          </CardContent>
        </Card>
      )}

      {/* Farm Card */}
      {farm && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <Sprout className="size-5 text-primary" />
              About the Farm
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              {farmImages[0] && (
                <img
                  src={farmImages[0]}
                  alt={farm.name}
                  className="size-20 rounded-xl object-cover ring-1 ring-border"
                />
              )}
              <div className="flex-1 space-y-1">
                <h3 className="font-display text-base font-semibold">
                  {farm.name}
                </h3>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3" />
                  {farm.location}
                </p>
                {farm.rating && farm.rating > 0 && (
                  <p className="flex items-center gap-1 text-xs">
                    <Star className="size-3 fill-amber-400 text-amber-400" />
                    {farm.rating.toFixed(1)} ({farm.reviewCount} reviews)
                  </p>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{farm.description}</p>

            {farmer && (
              <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                {farmer.avatar ? (
                  <img
                    src={farmer.avatar}
                    alt={farmer.name}
                    className="size-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                    {farmer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium">{farmer.name}</p>
                  <p className="text-xs text-muted-foreground">Farm Owner</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
