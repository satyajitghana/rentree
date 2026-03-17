import { format } from "date-fns"
import { MailIcon, ShieldIcon, CalendarIcon } from "lucide-react"
import { PiUserCircleFill, PiBellFill, PiPaletteFill } from "react-icons/pi"

import { getServerUserId } from "@/lib/auth"
import { getUserById } from "@/lib/db/queries"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default async function SettingsPage() {
  const userId = await getServerUserId()
  const user = await getUserById(userId)

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() ?? "?"

  const memberSince = user?.createdAt
    ? format(new Date(user.createdAt), "MMMM yyyy")
    : "Unknown"

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your profile and preferences"
      />

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PiUserCircleFill className="size-5 text-primary" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-5">
            <Avatar className="size-16 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
              <AvatarImage src={user?.avatar ?? undefined} />
              <AvatarFallback className="text-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <p className="font-display text-xl font-semibold">
                {user?.name ?? "Unknown User"}
              </p>
              <p className="text-sm text-muted-foreground">
                {user?.email ?? "No email"}
              </p>
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                defaultValue={user?.name ?? ""}
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue={user?.email ?? ""}
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                defaultValue={user?.phone ?? ""}
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                defaultValue={user?.address ?? ""}
                disabled
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button disabled>
              Save Changes
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Profile editing is not available in demo mode.
          </p>
        </CardContent>
      </Card>

      {/* Preferences Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PiBellFill className="size-5 text-amber-500" />
            Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
            <div className="space-y-0.5">
              <p className="text-sm font-medium">Email Notifications</p>
              <p className="text-xs text-muted-foreground">
                Crop updates, harvest alerts, and shipping notifications
              </p>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Enabled
            </Badge>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
            <div className="space-y-0.5">
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">
                Appearance follows your system preference
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <PiPaletteFill className="size-4" />
              System
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldIcon className="size-5 text-sky-500" />
            Account
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <ShieldIcon className="size-4 text-muted-foreground" />
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Role</p>
                <p className="text-xs text-muted-foreground">Your account type</p>
              </div>
            </div>
            <Badge variant="outline" className="capitalize">
              {user?.role ?? "consumer"}
            </Badge>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-4 py-3">
            <div className="flex items-center gap-3">
              <CalendarIcon className="size-4 text-muted-foreground" />
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Member Since</p>
                <p className="text-xs text-muted-foreground">When you joined Rentree</p>
              </div>
            </div>
            <span className="text-sm font-medium">
              {memberSince}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Footer help text */}
      <div className="pb-4 text-center">
        <p className="text-sm text-muted-foreground">
          Need help? Reach out at{" "}
          <a
            href="mailto:support@rentree.com"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            support@rentree.com
          </a>
        </p>
      </div>
    </div>
  )
}
