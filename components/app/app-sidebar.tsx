"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ChevronsUpDown, ArrowLeftRight, LogOut } from "lucide-react"
import {
  PiHouseFill,
  PiMapPinFill,
  PiStorefrontFill,
  PiSparkleFill,
  PiCalendarCheckFill,
  PiPackageFill,
  PiTruckFill,
  PiGearFill,
  PiWarehouseFill,
  PiShoppingBagFill,
  PiBookOpenFill,
  PiCameraFill,
  PiAppleLogoFill,
} from "react-icons/pi"

import { useCurrentUser } from "@/hooks/use-current-user"
import { Logo } from "@/components/shared/logo"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavItem = {
  title: string
  href: string
  icon: React.ElementType
}

type NavSection = {
  label?: string
  items: NavItem[]
}

const consumerNav: NavSection[] = [
  {
    label: "Explore",
    items: [
      { title: "Dashboard", href: "/app", icon: PiHouseFill },
      { title: "Browse Farms", href: "/app/farms", icon: PiMapPinFill },
      { title: "Farm Shop", href: "/app/shop", icon: PiStorefrontFill },
      { title: "Find a Match", href: "/app/match", icon: PiSparkleFill },
    ],
  },
  {
    label: "My Activity",
    items: [
      { title: "My Reservations", href: "/app/reservations", icon: PiCalendarCheckFill },
      { title: "My Orders", href: "/app/orders", icon: PiPackageFill },
      { title: "Shipments", href: "/app/shipments", icon: PiTruckFill },
    ],
  },
  {
    items: [
      { title: "Settings", href: "/app/settings", icon: PiGearFill },
    ],
  },
]

const farmerNav: NavSection[] = [
  {
    label: "Farm Management",
    items: [
      { title: "Dashboard", href: "/app/farmer", icon: PiHouseFill },
      { title: "My Farms", href: "/app/farmer/farms", icon: PiWarehouseFill },
      { title: "Shop Management", href: "/app/farmer/shop", icon: PiShoppingBagFill },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Reservations", href: "/app/farmer/reservations", icon: PiBookOpenFill },
      { title: "Crop Updates", href: "/app/farmer/updates", icon: PiCameraFill },
      { title: "Harvests", href: "/app/farmer/harvests", icon: PiAppleLogoFill },
    ],
  },
  {
    items: [
      { title: "Settings", href: "/app/settings", icon: PiGearFill },
    ],
  },
]

function isActive(pathname: string, href: string) {
  if (href === "/app" || href === "/app/farmer") {
    return pathname === href
  }
  return pathname.startsWith(href)
}

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, setUser } = useCurrentUser()

  const isFarmerView = pathname.startsWith("/app/farmer")
  const navSections = isFarmerView ? farmerNav : consumerNav

  const initials = user
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "?"

  function handleSwitchRole() {
    if (!user) return
    const targetRole = isFarmerView ? "consumer" : "farmer"
    const updated = { ...user, role: targetRole as "consumer" | "farmer" }
    setUser(updated)
    router.push(targetRole === "farmer" ? "/app/farmer" : "/app")
  }

  function handleSignOut() {
    localStorage.removeItem("rentree-user")
    router.push("/login")
  }

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip="rentree">
              <Link href={isFarmerView ? "/app/farmer" : "/app"} className="group-data-[collapsible=icon]:justify-center">
                <Logo variant="compact" size="sm" />
                <span className="truncate font-display text-lg font-semibold group-data-[collapsible=icon]:hidden">
                  rentree
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {navSections.map((section, sectionIdx) => (
          <React.Fragment key={sectionIdx}>
            {sectionIdx > 0 && <SidebarSeparator />}
            <SidebarGroup>
              {section.label && (
                <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {section.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive(pathname, item.href)}
                        tooltip={item.title}
                      >
                        <Link href={item.href}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </React.Fragment>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
                  tooltip={user?.name ?? "Account"}
                >
                  <Avatar size="sm">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">
                      {user?.name ?? "Guest"}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {isFarmerView ? "Farmer" : "Consumer"}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSwitchRole}>
                  <ArrowLeftRight />
                  {isFarmerView ? "Switch to Consumer" : "Switch to Farmer"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} variant="destructive">
                  <LogOut />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
