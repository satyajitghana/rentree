import { cookies } from "next/headers"
import { getFirstConsumer } from "@/lib/db/queries"

/**
 * Get the current user ID for server components.
 * Reads from the "rentree-user-id" cookie; falls back to the
 * first consumer in the database.
 */
export async function getServerUserId(): Promise<string> {
  const cookieStore = await cookies()
  const cookieUserId = cookieStore.get("rentree-user-id")?.value
  if (cookieUserId) return cookieUserId

  // Fallback: grab the first consumer from DB
  const consumer = await getFirstConsumer()
  return consumer?.id ?? "consumer-1"
}
