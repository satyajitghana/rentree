"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const tabs = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
]

export function ReservationTabs({ currentStatus }: { currentStatus: string }) {
  const router = useRouter()

  function handleChange(value: string) {
    const params = new URLSearchParams()
    if (value !== "all") params.set("status", value)
    router.push(`/app/reservations?${params.toString()}`)
  }

  return (
    <Tabs value={currentStatus} onValueChange={handleChange}>
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
