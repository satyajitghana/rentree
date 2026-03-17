import { getFarms, getDistinctLocations, getDistinctCropTypes } from "@/lib/db/queries"
import { PageHeader } from "@/components/shared/page-header"
import { FarmCard } from "@/components/farms/farm-card"
import { FarmFilters } from "@/components/farms/farm-filters"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

type PageProps = {
  searchParams: Promise<{
    search?: string
    location?: string
    cropType?: string
    sort?: string
    page?: string
  }>
}

export default async function FarmsPage({ searchParams }: PageProps) {
  const params = await searchParams
  const page = parseInt(params.page ?? "1", 10)
  const perPage = 12

  const [{ farms, total }, locations, cropTypes] = await Promise.all([
    getFarms({
      search: params.search,
      location: params.location,
      cropType: params.cropType,
      sort: (params.sort as "rating" | "price" | "newest") ?? "rating",
      page,
      perPage,
    }),
    getDistinctLocations(),
    getDistinctCropTypes(),
  ])

  const totalPages = Math.ceil(total / perPage)

  function buildHref(p: number) {
    const sp = new URLSearchParams()
    if (params.search) sp.set("search", params.search)
    if (params.location) sp.set("location", params.location)
    if (params.cropType) sp.set("cropType", params.cropType)
    if (params.sort) sp.set("sort", params.sort)
    sp.set("page", String(p))
    return `/app/farms?${sp.toString()}`
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Browse Farms"
        description="Discover organic farms, rent plots, and adopt trees"
      />

      <FarmFilters locations={locations} cropTypes={cropTypes} />

      {farms.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {farms.map(({ farm, plotCount, treeCount, minPrice, maxPrice }) => (
            <FarmCard
              key={farm.id}
              farm={farm}
              plotCount={plotCount}
              treeCount={treeCount}
              minPrice={minPrice}
              maxPrice={maxPrice}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-sm text-muted-foreground">
          No farms found matching your criteria. Try adjusting your filters.
        </div>
      )}

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            {page > 1 && (
              <PaginationItem>
                <PaginationPrevious href={buildHref(page - 1)} />
              </PaginationItem>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink href={buildHref(p)} isActive={p === page}>
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            {page < totalPages && (
              <PaginationItem>
                <PaginationNext href={buildHref(page + 1)} />
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}
