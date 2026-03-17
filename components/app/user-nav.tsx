"use client"

import { useRouter, usePathname } from "next/navigation"
import {
  ArrowLeftRight,
  LogOut,
  User as UserIcon,
} from "lucide-react"

import { useCurrentUser } from "@/hooks/use-current-user"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function UserNav() {
  const { user, setUser } = useCurrentUser()
  const router = useRouter()
  const pathname = usePathname()

  if (!user) return null

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  const isFarmer = user.role === "farmer" || pathname.startsWith("/app/farmer")

  function handleSwitchRole() {
    if (!user) return
    const targetRole = isFarmer ? "consumer" : "farmer"
    const updated = { ...user, role: targetRole as "consumer" | "farmer" }
    setUser(updated)
    router.push(targetRole === "farmer" ? "/app/farmer" : "/app")
  }

  function handleSignOut() {
    localStorage.removeItem("rentree-user")
    router.push("/login")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar size="sm">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => router.push("/app/settings")}>
            <UserIcon />
            My Profile
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSwitchRole}>
          <ArrowLeftRight />
          {isFarmer ? "Switch to Consumer" : "Switch to Farmer"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut} variant="destructive">
          <LogOut />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
