"use client"

import { TreeCard } from "@/components/farms/tree-card"
import { ReserveDialog } from "@/components/reservations/reserve-dialog"

type Tree = {
  id: string
  treeType: string
  treeNumber: string
  qrCode: string
  estimatedYield: string | null
  age: string | null
  farmPrice: number
  serviceFee: number
  shippingEstimate: number
  pricePerSeason: number
  depositAmount: number
  status: string | null
  harvestMonth: string | null
  image: string | null
}

export function FarmDetailTrees({
  trees,
  userId,
}: {
  trees: Tree[]
  userId: string
}) {
  if (trees.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No trees available for rent at the moment. Check back soon!
      </p>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {trees.map((tree) => (
        <div key={tree.id}>
          <ReserveDialog
            userId={userId}
            type="tree"
            item={{
              id: tree.id,
              name: tree.treeType,
              farmPrice: tree.farmPrice,
              serviceFee: tree.serviceFee,
              shippingEstimate: tree.shippingEstimate,
              total: tree.pricePerSeason,
              depositAmount: tree.depositAmount,
              estimatedHarvestDate: tree.harvestMonth,
            }}
            trigger={
              <div>
                <TreeCard tree={tree} />
              </div>
            }
          />
        </div>
      ))}
    </div>
  )
}
