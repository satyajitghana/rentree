import { AlertTriangleIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

type StatusType = "reservation" | "shipment" | "order" | "plot" | "tree"

const statusStyles: Record<string, { className: string, variant?: "default" | "secondary" | "destructive" | "outline", icon?: React.ReactNode }> = {
  pending: {
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    variant: "secondary",
  },
  preparing: {
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    variant: "secondary",
  },
  confirmed: {
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    variant: "secondary",
  },
  picked_up: {
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    variant: "secondary",
  },
  growing: {
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    variant: "secondary",
  },
  rented: {
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    variant: "secondary",
  },
  fruiting: {
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    variant: "secondary",
  },
  ready_to_harvest: {
    className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    variant: "secondary",
  },
  harvesting: {
    className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    variant: "secondary",
  },
  harvested: {
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    variant: "secondary",
  },
  shipped: {
    className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
    variant: "secondary",
  },
  in_transit: {
    className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
    variant: "secondary",
  },
  out_for_delivery: {
    className: "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400",
    variant: "secondary",
  },
  delivered: {
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    variant: "secondary",
  },
  completed: {
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    variant: "secondary",
  },
  cancelled: {
    className: "",
    variant: "destructive",
  },
  issue_reported: {
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    variant: "secondary",
    icon: <AlertTriangleIcon className="size-3" />,
  },
  available: {
    className: "border-green-500 text-green-700 dark:border-green-400 dark:text-green-400",
    variant: "outline",
  },
  reserved: {
    className: "border-blue-500 text-blue-700 dark:border-blue-400 dark:text-blue-400",
    variant: "outline",
  },
  low_stock: {
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    variant: "secondary",
  },
  sold_out: {
    className: "",
    variant: "destructive",
  },
}

function formatStatus(status: string): string {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export function StatusBadge({
  status,
  type: _type,
  className,
}: {
  status: string
  type?: StatusType
  className?: string
}) {
  const style = statusStyles[status]
  const variant = style?.variant ?? "secondary"
  const icon = style?.icon

  return (
    <Badge
      variant={variant}
      className={cn(style?.className, className)}
    >
      {icon}
      {formatStatus(status)}
    </Badge>
  )
}
