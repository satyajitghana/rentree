"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { Moon, Sun, Search } from "lucide-react"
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
  PiGrainsFill,
} from "react-icons/pi"
import { useTheme } from "next-themes"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
} from "@/components/ui/command"
import { UserNav } from "@/components/app/user-nav"
import { useCurrentUser } from "@/hooks/use-current-user"

const segmentLabels: Record<string, string> = {
  app: "Home",
  farmer: "Farmer",
  farms: "Farms",
  shop: "Shop",
  match: "Find a Match",
  reservations: "Reservations",
  orders: "Orders",
  shipments: "Shipments",
  settings: "Settings",
  updates: "Crop Updates",
  harvests: "Harvests",
  cart: "Cart",
  new: "New",
  edit: "Edit",
  canopy: "Canopy",
}

function generateBreadcrumbs(pathname: string) {
  const segments = pathname.split("/").filter(Boolean)
  const crumbs: { label: string; href: string }[] = []

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    // Skip dynamic segments that look like IDs
    if (segment.startsWith("[") || /^[a-f0-9-]{8,}$/.test(segment)) {
      crumbs.push({
        label: "Details",
        href: "/" + segments.slice(0, i + 1).join("/"),
      })
      continue
    }

    const label =
      segmentLabels[segment] ||
      segment.charAt(0).toUpperCase() + segment.slice(1)

    crumbs.push({
      label,
      href: "/" + segments.slice(0, i + 1).join("/"),
    })
  }

  return crumbs
}

const consumerNav = [
  { label: "Dashboard", href: "/app", icon: PiHouseFill },
  { label: "Browse Farms", href: "/app/farms", icon: PiMapPinFill },
  { label: "Farm Shop", href: "/app/shop", icon: PiStorefrontFill },
  { label: "Find a Match", href: "/app/match", icon: PiSparkleFill },
  { label: "My Reservations", href: "/app/reservations", icon: PiCalendarCheckFill },
  { label: "My Orders", href: "/app/orders", icon: PiPackageFill },
  { label: "Shipments", href: "/app/shipments", icon: PiTruckFill },
  { label: "Settings", href: "/app/settings", icon: PiGearFill },
]

const farmerNav = [
  { label: "Farmer Dashboard", href: "/app/farmer", icon: PiHouseFill },
  { label: "My Farms", href: "/app/farmer/farms", icon: PiWarehouseFill },
  { label: "Shop Management", href: "/app/farmer/shop", icon: PiShoppingBagFill },
  { label: "Reservations", href: "/app/farmer/reservations", icon: PiCalendarCheckFill },
  { label: "Crop Updates", href: "/app/farmer/updates", icon: PiGrainsFill },
  { label: "Harvests", href: "/app/farmer/harvests", icon: PiPackageFill },
  { label: "Settings", href: "/app/settings", icon: PiGearFill },
]

export function AppHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { user } = useCurrentUser()
  const [cmdkOpen, setCmdkOpen] = React.useState(false)
  const crumbs = generateBreadcrumbs(pathname)

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setCmdkOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  const navItems = user?.role === "farmer" ? farmerNav : consumerNav

  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <Breadcrumb className="flex-1">
          <BreadcrumbList>
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1
              return isLast ? (
                <BreadcrumbItem key={crumb.href}>
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                </BreadcrumbItem>
              ) : (
                <BreadcrumbItem key={crumb.href}>
                  <BreadcrumbLink asChild>
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </BreadcrumbLink>
                  <BreadcrumbSeparator />
                </BreadcrumbItem>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCmdkOpen(true)}
            className="hidden gap-2 text-muted-foreground sm:flex"
          >
            <Search className="size-4" />
            <span className="text-xs">Search</span>
            <kbd className="pointer-events-none ml-1 inline-flex h-5 items-center gap-0.5 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              <span className="text-xs">⌘</span>K
            </kbd>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setCmdkOpen(true)}
            className="sm:hidden"
            aria-label="Search"
          >
            <Search className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
          >
            <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          <UserNav />
        </div>
      </header>

      <CommandDialog open={cmdkOpen} onOpenChange={setCmdkOpen}>
        <Command>
          <CommandInput placeholder="Search pages..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Navigation">
              {navItems.map((item) => (
                <CommandItem
                  key={item.href}
                  onSelect={() => {
                    router.push(item.href)
                    setCmdkOpen(false)
                  }}
                >
                  <item.icon className="size-4 text-muted-foreground" />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Actions">
              <CommandItem
                onSelect={() => {
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  setCmdkOpen(false)
                }}
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-4 text-muted-foreground" />
                ) : (
                  <Moon className="size-4 text-muted-foreground" />
                )}
                Toggle theme
                <CommandShortcut>Theme</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
