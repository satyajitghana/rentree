import Link from "next/link"
import { format } from "date-fns"
import { PiPackageFill, PiTruckFill } from "react-icons/pi"

import { getServerUserId } from "@/lib/auth"
import { getShipments } from "@/lib/db/queries"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default async function ShipmentsPage() {
  const userId = await getServerUserId()
  const shipments = await getShipments(userId)

  const activeShipments = shipments.filter(
    (s) => s.status !== "delivered"
  )
  const pastDeliveries = shipments.filter(
    (s) => s.status === "delivered"
  )

  return (
    <div className="space-y-8">
      <PageHeader
        title="Shipments"
        description="Track your deliveries and view past shipments"
      />

      {/* Active Shipments */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-semibold">
          Active Shipments ({activeShipments.length})
        </h2>

        {activeShipments.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {activeShipments.map((s) => (
              <Card key={s.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <PiTruckFill className="size-4 text-muted-foreground" />
                      <CardTitle className="text-sm">
                        {s.farmName}
                      </CardTitle>
                    </div>
                    <StatusBadge
                      status={s.status ?? "preparing"}
                      type="shipment"
                    />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {s.carrier && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Carrier</span>
                      <span>{s.carrier}</span>
                    </div>
                  )}
                  {s.trackingNumber && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tracking</span>
                      <span className="font-mono text-xs">
                        {s.trackingNumber}
                      </span>
                    </div>
                  )}
                  {s.estimatedDelivery && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Est. delivery
                      </span>
                      <span>
                        {format(new Date(s.estimatedDelivery), "MMM d, yyyy")}
                      </span>
                    </div>
                  )}
                  {s.weight && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Weight</span>
                      <span>{s.weight}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Destination</span>
                    <span className="max-w-[200px] truncate text-right">
                      {s.address}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center gap-2 py-8 text-center text-sm text-muted-foreground">
              <PiPackageFill className="size-8 text-muted-foreground/40" />
              <p>Nothing on the road right now</p>
              <Button variant="outline" asChild>
                <Link href="/app/shop">Browse the Shop</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Past Deliveries */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-semibold">
          Past Deliveries ({pastDeliveries.length})
        </h2>

        {pastDeliveries.length > 0 ? (
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Farm</TableHead>
                  <TableHead>Carrier</TableHead>
                  <TableHead>Tracking #</TableHead>
                  <TableHead>Delivered</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pastDeliveries.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">
                      {s.farmName}
                    </TableCell>
                    <TableCell>{s.carrier ?? "-"}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {s.trackingNumber ?? "-"}
                    </TableCell>
                    <TableCell>
                      {s.actualDelivery
                        ? format(new Date(s.actualDelivery), "MMM d, yyyy")
                        : "-"}
                    </TableCell>
                    <TableCell>{s.weight ?? "-"}</TableCell>
                    <TableCell>
                      <StatusBadge
                        status={s.status ?? "delivered"}
                        type="shipment"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-sm text-muted-foreground">
              Your first delivery is on its way once you place an order.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
