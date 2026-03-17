"use client"

import * as React from "react"

import { useCurrentUser } from "@/hooks/use-current-user"

export function useRole() {
  const { user, setUser, isLoaded } = useCurrentUser()

  const role = user?.role ?? null

  const setRole = React.useCallback(
    (newRole: "consumer" | "farmer") => {
      if (!user) return
      setUser({ ...user, role: newRole })
    },
    [user, setUser]
  )

  return {
    role,
    setRole,
    isConsumer: role === "consumer",
    isFarmer: role === "farmer",
    isLoaded,
  }
}
