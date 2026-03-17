import {
  TreePineIcon,
  QrCodeIcon,
  CalendarIcon,
  WeightIcon,
} from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"

type TreeCardProps = {
  tree: {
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
  onRent?: (treeId: string) => void
}

export function TreeCard({ tree, onRent }: TreeCardProps) {
  const isAvailable = tree.status === "available"

  return (
    <Card>
      {tree.image && (
        <div className="aspect-[3/2] overflow-hidden">
          <img
            src={tree.image}
            alt={tree.treeType}
            className="size-full object-cover"
          />
        </div>
      )}
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="font-display">{tree.treeType}</CardTitle>
            <Badge variant="outline" className="gap-1 font-mono text-xs">
              <QrCodeIcon className="size-3" />
              {tree.treeNumber}
            </Badge>
          </div>
          <StatusBadge status={tree.status ?? "available"} type="tree" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-sm">
          {tree.age && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <TreePineIcon className="size-3.5" />
              <span>Age: {tree.age}</span>
            </div>
          )}
          {tree.estimatedYield && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <WeightIcon className="size-3.5" />
              <span>Yield: {tree.estimatedYield}</span>
            </div>
          )}
          {tree.harvestMonth && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <CalendarIcon className="size-3.5" />
              <span>Harvest: {tree.harvestMonth}</span>
            </div>
          )}
        </div>

        <div className="space-y-1 rounded-lg bg-muted/50 p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Farm price</span>
            <span>${tree.farmPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service fee</span>
            <span>${tree.serviceFee.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping est.</span>
            <span>${tree.shippingEstimate.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-t pt-1 font-medium">
            <span>Per season</span>
            <span>${tree.pricePerSeason.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-primary">
            <span className="font-medium">Deposit due now</span>
            <span className="font-semibold">${tree.depositAmount.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
      {isAvailable && (
        <CardFooter>
          <Button
            className="w-full"
            onClick={() => onRent?.(tree.id)}
          >
            Rent This Tree
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
