import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { farms, plots, trees } from "@/lib/db/schema"
import { eq, and, lte, gte } from "drizzle-orm"

type MatchQuery = {
  categories?: string[]
  crops?: string
  deliveryMonth?: string
  budget?: number
  organic?: boolean
  location?: string
  type?: "plot" | "tree" | "either"
}

type MatchResult = {
  id: string
  type: "plot" | "tree"
  name: string
  farmName: string
  farmId: string
  farmImage: string | null
  cropType: string
  price: number
  status: string
  matchScore: number
  matchReasons: string[]
  location: string
  isOrganic: boolean
  image: string | null
}

export async function POST(request: NextRequest) {
  try {
    const body: MatchQuery = await request.json()
    const {
      categories = [],
      crops,
      deliveryMonth,
      budget,
      organic,
      location,
      type = "either",
    } = body

    const results: MatchResult[] = []

    // Fetch all farms to join data
    const allFarms = await db.select().from(farms)
    const farmMap = new Map(allFarms.map((f) => [f.id, f]))

    // Match plots
    if (type === "plot" || type === "either") {
      const allPlots = await db
        .select()
        .from(plots)
        .where(eq(plots.status, "available"))

      for (const plot of allPlots) {
        const farm = farmMap.get(plot.farmId)
        if (!farm) continue

        let score = 0
        const reasons: string[] = []

        // Category match
        const plotCat = plot.cropType.toLowerCase()
        if (categories.length === 0 || categories.some((c) => plotCat.includes(c.toLowerCase()))) {
          score += 25
          reasons.push(`Grows ${plot.cropType}`)
        }

        // Specific crop match
        if (crops && plotCat.includes(crops.toLowerCase())) {
          score += 20
          reasons.push(`Exact crop match: ${plot.cropType}`)
        }

        // Budget match
        if (budget) {
          if (plot.priceTotal <= budget) {
            score += 20
            reasons.push("Within your budget")
          } else if (plot.priceTotal <= budget * 1.2) {
            score += 10
            reasons.push("Slightly above budget")
          }
        } else {
          score += 15
        }

        // Organic preference
        if (organic && farm.isOrganic) {
          score += 15
          reasons.push("Certified organic farm")
        } else if (!organic) {
          score += 10
        }

        // Location match
        if (location && farm.location.toLowerCase().includes(location.toLowerCase())) {
          score += 15
          reasons.push(`Located in ${farm.location}`)
        } else if (!location) {
          score += 10
        }

        // Delivery month match
        if (deliveryMonth && plot.estimatedDeliveryDate) {
          const deliveryDate = new Date(plot.estimatedDeliveryDate)
          const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December",
          ]
          if (monthNames[deliveryDate.getMonth()]?.toLowerCase() === deliveryMonth.toLowerCase()) {
            score += 15
            reasons.push(`Delivery in ${deliveryMonth}`)
          }
        } else if (!deliveryMonth) {
          score += 5
        }

        if (score > 20) {
          results.push({
            id: plot.id,
            type: "plot",
            name: plot.name,
            farmName: farm.name,
            farmId: farm.id,
            farmImage: JSON.parse(farm.images)[0] ?? null,
            cropType: plot.cropType,
            price: plot.priceTotal,
            status: plot.status ?? "available",
            matchScore: Math.min(score, 100),
            matchReasons: reasons,
            location: farm.location,
            isOrganic: farm.isOrganic ?? true,
            image: plot.image,
          })
        }
      }
    }

    // Match trees
    if (type === "tree" || type === "either") {
      const allTrees = await db
        .select()
        .from(trees)
        .where(eq(trees.status, "available"))

      for (const tree of allTrees) {
        const farm = farmMap.get(tree.farmId)
        if (!farm) continue

        let score = 0
        const reasons: string[] = []

        // Category match
        const treeType = tree.treeType.toLowerCase()
        if (categories.length === 0 || categories.some((c) => treeType.includes(c.toLowerCase()))) {
          score += 25
          reasons.push(`${tree.treeType} tree`)
        }

        // Specific crop match
        if (crops && treeType.includes(crops.toLowerCase())) {
          score += 20
          reasons.push(`Exact match: ${tree.treeType}`)
        }

        // Budget match
        if (budget) {
          if (tree.pricePerSeason <= budget) {
            score += 20
            reasons.push("Within your budget")
          } else if (tree.pricePerSeason <= budget * 1.2) {
            score += 10
            reasons.push("Slightly above budget")
          }
        } else {
          score += 15
        }

        // Organic preference
        if (organic && farm.isOrganic) {
          score += 15
          reasons.push("Certified organic farm")
        } else if (!organic) {
          score += 10
        }

        // Location match
        if (location && farm.location.toLowerCase().includes(location.toLowerCase())) {
          score += 15
          reasons.push(`Located in ${farm.location}`)
        } else if (!location) {
          score += 10
        }

        // Harvest month
        if (deliveryMonth && tree.harvestMonth) {
          if (tree.harvestMonth.toLowerCase() === deliveryMonth.toLowerCase()) {
            score += 15
            reasons.push(`Harvest in ${tree.harvestMonth}`)
          }
        } else if (!deliveryMonth) {
          score += 5
        }

        if (score > 20) {
          results.push({
            id: tree.id,
            type: "tree",
            name: `${tree.treeType} Tree #${tree.treeNumber}`,
            farmName: farm.name,
            farmId: farm.id,
            farmImage: JSON.parse(farm.images)[0] ?? null,
            cropType: tree.treeType,
            price: tree.pricePerSeason,
            status: tree.status ?? "available",
            matchScore: Math.min(score, 100),
            matchReasons: reasons,
            location: farm.location,
            isOrganic: farm.isOrganic ?? true,
            image: tree.image,
          })
        }
      }
    }

    // Sort by match score descending
    results.sort((a, b) => b.matchScore - a.matchScore)

    // Split into exact and close matches
    const exactMatches = results.filter((r) => r.matchScore >= 60)
    const closeMatches = results.filter((r) => r.matchScore < 60 && r.matchScore >= 30)

    return NextResponse.json({
      matches: exactMatches.slice(0, 12),
      closeMatches: closeMatches.slice(0, 6),
      totalFound: results.length,
    })
  } catch (error) {
    console.error("Match POST error:", error)
    return NextResponse.json(
      { error: "Failed to find matches" },
      { status: 500 }
    )
  }
}
