import { notFound } from "next/navigation"
import Link from "next/link"
import {
  MapPinIcon,
  StarIcon,
  LeafIcon,
  UserIcon,
  CalendarIcon,
  ArrowLeftIcon,
} from "lucide-react"

import { getFarmById } from "@/lib/db/queries"
import { getServerUserId } from "@/lib/auth"
import { FarmGallery } from "@/components/farms/farm-gallery"
import { FarmReviews } from "@/components/farms/farm-reviews"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FarmDetailPlots } from "./farm-detail-plots"
import { FarmDetailTrees } from "./farm-detail-trees"

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function FarmDetailPage({ params }: PageProps) {
  const { id } = await params
  const farm = await getFarmById(id)

  if (!farm) notFound()

  const userId = await getServerUserId()
  const images: string[] = JSON.parse(farm.images || "[]")
  const availablePlots = farm.plots.filter((p) => p.status === "available")
  const availableTrees = farm.trees.filter((t) => t.status === "available")
  const farmerInitials = farm.farmer?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() ?? "F"

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/app/farms">
          <ArrowLeftIcon className="size-3.5" />
          Back to Farms
        </Link>
      </Button>

      <FarmGallery images={images} />

      {/* Farm Info */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-semibold tracking-tight">
                {farm.name}
              </h1>
              {farm.isOrganic && (
                <Badge className="bg-green-600 text-white">
                  <LeafIcon className="size-3" />
                  Organic
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPinIcon className="size-4" />
                {farm.location}
              </div>
              {farm.rating != null && farm.rating > 0 && (
                <div className="flex items-center gap-1">
                  <StarIcon className="size-4 fill-amber-400 text-amber-400" />
                  {farm.rating.toFixed(1)}
                  {farm.reviewCount != null && (
                    <span>({farm.reviewCount} reviews)</span>
                  )}
                </div>
              )}
              {farm.farmSize && (
                <span>{farm.farmSize}</span>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {farm.description}
          </p>
        </div>

        {/* Farmer Card */}
        {farm.farmer && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Farm Owner</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Avatar size="lg">
                <AvatarImage src={farm.farmer.avatar ?? undefined} />
                <AvatarFallback>{farmerInitials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{farm.farmer.name}</p>
                <p className="text-xs text-muted-foreground">
                  <CalendarIcon className="mr-1 inline size-3" />
                  Member since{" "}
                  {new Date(farm.farmer.createdAt).getFullYear()}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="plots">
        <TabsList>
          <TabsTrigger value="plots">
            Available Plots ({availablePlots.length})
          </TabsTrigger>
          <TabsTrigger value="trees">
            Available Trees ({availableTrees.length})
          </TabsTrigger>
          <TabsTrigger value="reviews">
            Reviews ({farm.reviews.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="plots" className="mt-4">
          <FarmDetailPlots plots={availablePlots} userId={userId} />
        </TabsContent>

        <TabsContent value="trees" className="mt-4">
          <FarmDetailTrees trees={availableTrees} userId={userId} />
        </TabsContent>

        <TabsContent value="reviews" className="mt-4">
          <FarmReviews reviews={farm.reviews} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
