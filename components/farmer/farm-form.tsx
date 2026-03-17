"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type FarmData = {
  id?: string
  name?: string
  description?: string
  location?: string
  farmSize?: string
  isOrganic?: boolean
  certifications?: string
  images?: string
}

export function FarmForm({
  farm,
  mode = "create",
}: {
  farm?: FarmData
  mode?: "create" | "edit"
}) {
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)
  const [isOrganic, setIsOrganic] = React.useState(farm?.isOrganic ?? true)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const body = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      location: formData.get("location") as string,
      farmSize: formData.get("farmSize") as string,
      isOrganic,
      certifications: formData.get("certifications") as string,
      images: formData.get("images") as string,
    }

    try {
      const url = mode === "edit" ? `/api/farms/${farm?.id}` : "/api/farms"
      const method = mode === "edit" ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error("Failed to save farm")

      toast.success(mode === "edit" ? "Farm details updated" : "Your farm is live! Welcome aboard")
      router.push("/app/farmer/farms")
      router.refresh()
    } catch {
      toast.error("That didn't go through. Give it another try?")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display">
          {mode === "edit" ? "Edit Farm Details" : "Farm Details"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Farm Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="e.g. Green Valley Organic Farm"
              defaultValue={farm?.name}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Describe your farm, what you grow, your practices..."
              defaultValue={farm?.description}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="e.g. Nashik, Maharashtra"
                defaultValue={farm?.location}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="farmSize">Farm Size</Label>
              <Input
                id="farmSize"
                name="farmSize"
                placeholder="e.g. 25 acres"
                defaultValue={farm?.farmSize ?? ""}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Switch
              id="isOrganic"
              checked={isOrganic}
              onCheckedChange={setIsOrganic}
            />
            <Label htmlFor="isOrganic">Organic Certified</Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <Input
              id="certifications"
              name="certifications"
              placeholder="e.g. USDA Organic, India Organic"
              defaultValue={farm?.certifications ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="images">Image URLs (comma-separated)</Label>
            <Textarea
              id="images"
              name="images"
              placeholder="https://images.unsplash.com/..., https://images.unsplash.com/..."
              defaultValue={farm?.images ?? ""}
            />
            <p className="text-xs text-muted-foreground">
              Use Unsplash URLs for demo purposes. Separate multiple URLs with commas.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : mode === "edit" ? "Update Farm" : "Create Farm"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
