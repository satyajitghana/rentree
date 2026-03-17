"use client"

import * as React from "react"

export type User = {
  id: string
  name: string
  email: string
  role: "consumer" | "farmer"
  avatar: string
}

const STORAGE_KEY = "rentree-user"

export function useCurrentUser() {
  const [user, setUserState] = React.useState<User | null>(null)
  const [isLoaded, setIsLoaded] = React.useState(false)

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setUserState(JSON.parse(stored))
      }
    } catch {
      // ignore parse errors
    }
    setIsLoaded(true)
  }, [])

  const setUser = React.useCallback((newUser: User | null) => {
    setUserState(newUser)
    try {
      if (newUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
        document.cookie = `rentree-user-id=${newUser.id}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`
        document.cookie = `rentree-user-role=${newUser.role}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`
      } else {
        localStorage.removeItem(STORAGE_KEY)
        document.cookie = "rentree-user-id=; path=/; max-age=0"
        document.cookie = "rentree-user-role=; path=/; max-age=0"
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  return { user, setUser, isLoaded }
}
