"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlotManager } from "@/components/farmer/plot-manager"
import { TreeManager } from "@/components/farmer/tree-manager"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"

type Reservation = {
  id: string
  type: string
  status: string | null
  depositPaid: number
  totalAmount: number
  seasonStart: string
  seasonEnd: string
  createdAt: string
  [key: string]: unknown
}

type PlotItem = {
  id: string
  name: string
  size: string
  cropType: string
  season: string
  farmPrice: number
  status: string
}

type TreeItem = {
  id: string
  treeNumber: string
  treeType: string
  qrCode: string
  estimatedYield: string | null
  farmPrice: number
  status: string
}

const reservationColumns: Column<Reservation>[] = [
  { header: "Type", accessor: "type" },
  {
    header: "Status",
    accessor: (row) => <StatusBadge status={row.status ?? "pending"} type="reservation" />,
  },
  {
    header: "Deposit",
    accessor: (row) => `₹${row.depositPaid.toFixed(2)}`,
  },
  {
    header: "Total",
    accessor: (row) => `₹${row.totalAmount.toFixed(2)}`,
  },
  { header: "Season Start", accessor: "seasonStart" },
  { header: "Season End", accessor: "seasonEnd" },
]

export function FarmTabs({
  farmId,
  plots,
  trees,
  reservations,
}: {
  farmId: string
  plots: PlotItem[]
  trees: TreeItem[]
  reservations: Reservation[]
}) {
  return (
    <Tabs defaultValue="plots">
      <TabsList>
        <TabsTrigger value="plots">Plots ({plots.length})</TabsTrigger>
        <TabsTrigger value="trees">Trees ({trees.length})</TabsTrigger>
        <TabsTrigger value="reservations">Reservations ({reservations.length})</TabsTrigger>
      </TabsList>
      <TabsContent value="plots" className="mt-4">
        <PlotManager farmId={farmId} initialPlots={plots} />
      </TabsContent>
      <TabsContent value="trees" className="mt-4">
        <TreeManager farmId={farmId} initialTrees={trees} />
      </TabsContent>
      <TabsContent value="reservations" className="mt-4">
        <DataTable
          columns={reservationColumns}
          data={reservations}
          emptyMessage="No reservations for this farm yet."
        />
      </TabsContent>
    </Tabs>
  )
}
