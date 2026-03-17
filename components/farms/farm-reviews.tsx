import { PiStarFill } from "react-icons/pi"
import { format } from "date-fns"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type Review = {
  review: {
    id: string
    rating: number
    deliveryRating: number | null
    qualityRating: number | null
    freshnessRating: number | null
    comment: string | null
    createdAt: string
  }
  user: {
    id: string
    name: string
    avatar: string | null
  }
}

function Stars({ rating, max = 5 }: { rating: number, max?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <PiStarFill
          key={i}
          className={`size-3.5 ${
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  )
}

export function FarmReviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No reviews yet. Be the first to share your experience!
      </p>
    )
  }

  return (
    <div className="space-y-6">
      {reviews.map(({ review, user }) => {
        const initials = user.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()

        return (
          <div key={review.id} className="flex gap-4">
            <Avatar>
              <AvatarImage src={user.avatar ?? undefined} alt={user.name} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{user.name}</span>
                  <Stars rating={review.rating} />
                </div>
                <time className="text-xs text-muted-foreground">
                  {format(new Date(review.createdAt), "MMM d, yyyy")}
                </time>
              </div>

              {review.comment && (
                <p className="text-sm text-muted-foreground">
                  {review.comment}
                </p>
              )}

              {(review.deliveryRating || review.qualityRating || review.freshnessRating) && (
                <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted-foreground">
                  {review.qualityRating && (
                    <div className="flex items-center gap-1">
                      Quality: <Stars rating={review.qualityRating} />
                    </div>
                  )}
                  {review.freshnessRating && (
                    <div className="flex items-center gap-1">
                      Freshness: <Stars rating={review.freshnessRating} />
                    </div>
                  )}
                  {review.deliveryRating && (
                    <div className="flex items-center gap-1">
                      Delivery: <Stars rating={review.deliveryRating} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
