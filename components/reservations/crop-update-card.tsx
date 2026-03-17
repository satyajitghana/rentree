import { format } from "date-fns"
import { PiPlantFill, PiWarningFill, PiFlagFill } from "react-icons/pi"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type CropUpdateCardProps = {
  update: {
    id: string
    type: string | null
    status: string
    title: string
    notes: string | null
    photos: string | null
    growthPercentage: number | null
    createdAt: string
  }
}

const typeIcons: Record<string, React.ReactNode> = {
  update: <PiPlantFill className="size-4 text-green-600" />,
  milestone: <PiFlagFill className="size-4 text-blue-600" />,
  issue: <PiWarningFill className="size-4 text-amber-500" />,
}

export function CropUpdateCard({ update }: CropUpdateCardProps) {
  const photos: string[] = update.photos ? JSON.parse(update.photos) : []

  return (
    <Card size="sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {typeIcons[update.type ?? "update"]}
            <CardTitle>{update.title}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {update.type && (
              <Badge variant="secondary" className="capitalize">
                {update.type}
              </Badge>
            )}
            <time className="text-xs text-muted-foreground">
              {format(new Date(update.createdAt), "MMM d, yyyy")}
            </time>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {update.notes && (
          <p className="text-sm text-muted-foreground">{update.notes}</p>
        )}

        {update.growthPercentage != null && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
            <PiPlantFill className="size-3" />
            {update.growthPercentage < 10
              ? "Planted"
              : update.growthPercentage < 25
                ? "Sprouting"
                : update.growthPercentage < 50
                  ? "Growing"
                  : update.growthPercentage < 75
                    ? "Flowering"
                    : update.growthPercentage < 95
                      ? "Fruiting"
                      : "Harvest ready"}
          </div>
        )}

        {photos.length > 0 && (
          <div className="flex gap-2 overflow-x-auto">
            {photos.map((photo, i) => (
              <img
                key={i}
                src={photo}
                alt={`Update photo ${i + 1}`}
                className="size-20 shrink-0 rounded-lg object-cover ring-1 ring-border"
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
