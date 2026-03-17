"use client"

import { useRouter, usePathname } from "next/navigation"
import { ArrowLeftRight } from "lucide-react"

import { useCurrentUser } from "@/hooks/use-current-user"
import { Button } from "@/components/ui/button"

export function RoleSwitcher() {
  const { user, setUser } = useCurrentUser()
  const router = useRouter()
  const pathname = usePathname()

  if (!user) return null

  const isFarmer = user.role === "farmer" || pathname.startsWith("/app/farmer")
  const targetRole = isFarmer ? "consumer" : "farmer"
  const label = isFarmer ? "Switch to Consumer" : "Switch to Farmer"

  function handleSwitch() {
    if (!user) return
    const updated = { ...user, role: targetRole as "consumer" | "farmer" }
    setUser(updated)
    router.push(targetRole === "farmer" ? "/app/farmer" : "/app")
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleSwitch}
      className="w-full justify-start gap-2"
    >
      <ArrowLeftRight className="size-4" />
      <span>{label}</span>
    </Button>
  )
}
