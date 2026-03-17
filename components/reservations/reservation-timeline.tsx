"use client"

import { Timeline, type TimelineItem } from "@/components/shared/timeline"

const statusSteps = [
  { key: "pending", title: "Reservation Placed", description: "Your reservation has been submitted" },
  { key: "confirmed", title: "Confirmed", description: "Farm has confirmed your reservation" },
  { key: "growing", title: "Growing", description: "Your crops are actively growing" },
  { key: "ready_to_harvest", title: "Ready to Harvest", description: "Crops are ready for harvest" },
  { key: "harvested", title: "Harvested", description: "Your produce has been harvested" },
  { key: "shipped", title: "Shipped", description: "Package is on its way" },
  { key: "delivered", title: "Delivered", description: "You received your produce" },
  { key: "completed", title: "Completed", description: "Reservation complete" },
]

export function ReservationTimeline({
  currentStatus,
  createdAt,
}: {
  currentStatus: string
  createdAt: string
}) {
  const currentIdx = statusSteps.findIndex((s) => s.key === currentStatus)
  const isCancelled = currentStatus === "cancelled"
  const isIssue = currentStatus === "issue_reported"

  const items: TimelineItem[] = statusSteps.map((step, idx) => ({
    id: step.key,
    title: step.title,
    description: step.description,
    date: idx === 0 ? new Date(createdAt).toLocaleDateString() : "",
    status:
      idx < currentIdx
        ? "completed"
        : idx === currentIdx
          ? isIssue
            ? "issue"
            : "current"
          : "upcoming",
  }))

  if (isCancelled) {
    items.push({
      id: "cancelled",
      title: "Cancelled",
      description: "This reservation was cancelled",
      date: "",
      status: "issue",
    })
  }

  if (isIssue) {
    items.push({
      id: "issue",
      title: "Issue Reported",
      description: "An issue has been reported with this reservation",
      date: "",
      status: "issue",
    })
  }

  return <Timeline items={items} />
}
