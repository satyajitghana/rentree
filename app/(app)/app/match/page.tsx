"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import {
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Leaf,
  MapPin,
  Calendar,
  Wallet,
  Search,
  Shuffle,
  Check,
  TreePine,
  LayoutGrid,
  Loader2,
  Star,
} from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { label: "Vegetables", emoji: "🥬" },
  { label: "Fruits", emoji: "🍎" },
  { label: "Grains", emoji: "🌾" },
  { label: "Herbs", emoji: "🌿" },
  { label: "Berries", emoji: "🫐" },
]

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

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

type MatchResponse = {
  matches: MatchResult[]
  closeMatches: MatchResult[]
  totalFound: number
}

function ProgressBar({ step, total }: { step: number, total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex-1">
          <div
            className={cn(
              "h-1 rounded-full transition-all duration-300",
              i < step
                ? "bg-primary"
                : i === step
                  ? "bg-primary/50"
                  : "bg-muted"
            )}
          />
        </div>
      ))}
      <span className="shrink-0 text-xs text-muted-foreground">
        {step + 1}/{total}
      </span>
    </div>
  )
}

function MatchResultCard({ result }: { result: MatchResult }) {
  return (
    <Card className="group overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={
            result.image ??
            result.farmImage ??
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop"
          }
          alt={result.name}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2">
          <Badge className="bg-primary font-display text-xs font-bold text-white">
            {result.matchScore}% match
          </Badge>
        </div>
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="gap-1">
            {result.type === "tree" ? (
              <TreePine className="size-3" />
            ) : (
              <LayoutGrid className="size-3" />
            )}
            {result.type === "tree" ? "Tree" : "Plot"}
          </Badge>
        </div>
      </div>
      <CardContent className="space-y-3">
        <div>
          <h3 className="font-display text-base font-semibold">{result.name}</h3>
          <p className="text-xs text-muted-foreground">
            {result.farmName} &middot; {result.location}
          </p>
        </div>

        <div className="flex flex-wrap gap-1">
          {result.matchReasons.slice(0, 3).map((reason) => (
            <Badge key={reason} variant="outline" className="text-xs">
              <Check className="size-3 text-green-600" />
              {reason}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-display text-lg font-bold text-primary">
              ₹{result.price.toFixed(0)}
            </span>
            <span className="text-xs text-muted-foreground">
              /{result.type === "tree" ? "season" : "total"}
            </span>
          </div>
          <Button size="sm" asChild>
            <Link
              href={
                result.type === "tree"
                  ? `/app/farms/${result.farmId}`
                  : `/app/farms/${result.farmId}`
              }
            >
              Reserve Now
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function MatchPage() {
  const [step, setStep] = React.useState(0)
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<MatchResponse | null>(null)

  // Step 1: Categories
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])
  const [cropSearch, setCropSearch] = React.useState("")
  const [surpriseMe, setSurpriseMe] = React.useState(false)

  // Step 2: Timing
  const [selectedMonth, setSelectedMonth] = React.useState<string>("")
  const [asap, setAsap] = React.useState(false)

  // Step 3: Budget
  const [budget, setBudget] = React.useState([5000])
  const [perSeason, setPerSeason] = React.useState(true)

  // Step 4: Preferences
  const [organic, setOrganic] = React.useState(false)
  const [location, setLocation] = React.useState("")
  const [plotType, setPlotType] = React.useState<"plot" | "tree" | "either">("either")

  function toggleCategory(cat: string) {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  async function handleFindMatches() {
    setLoading(true)
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categories: surpriseMe ? [] : selectedCategories,
          crops: cropSearch || undefined,
          deliveryMonth: asap ? undefined : selectedMonth || undefined,
          budget: budget[0],
          organic,
          location: location || undefined,
          type: plotType,
        }),
      })
      const data = await res.json()
      setResults(data)
      setStep(4)
    } catch {
      setResults({ matches: [], closeMatches: [], totalFound: 0 })
      setStep(4)
    } finally {
      setLoading(false)
    }
  }

  function handleNext() {
    if (step === 3) {
      handleFindMatches()
    } else {
      setStep((s) => Math.min(s + 1, 4))
    }
  }

  function handleBack() {
    if (step === 4) {
      setResults(null)
    }
    setStep((s) => Math.max(s - 1, 0))
  }

  function handleStartOver() {
    setStep(0)
    setResults(null)
    setSelectedCategories([])
    setCropSearch("")
    setSurpriseMe(false)
    setSelectedMonth("")
    setAsap(false)
    setBudget([5000])
    setPerSeason(true)
    setOrganic(false)
    setLocation("")
    setPlotType("either")
  }

  const showResults = step === 4 && results

  return (
    <div className="space-y-6">
      <PageHeader
        title="Find a Match"
        description="Tell us what you want, and we'll match you with the perfect farm"
      >
        <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
          <Sparkles className="size-5 text-primary" />
        </div>
      </PageHeader>

      {!showResults && <ProgressBar step={step} total={4} />}

      <AnimatePresence mode="wait">
        {/* Step 1: Categories */}
        {step === 0 && (
          <motion.div
            key="step-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-xl">
                  What are you looking for?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Select produce categories</Label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <Button
                        key={cat.label}
                        variant={
                          selectedCategories.includes(cat.label)
                            ? "default"
                            : "outline"
                        }
                        size="lg"
                        onClick={() => toggleCategory(cat.label)}
                        disabled={surpriseMe}
                        className="gap-2"
                      >
                        <span className="text-lg">{cat.emoji}</span>
                        {cat.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Search for a specific crop</Label>
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="e.g., heirloom tomatoes, mangoes..."
                      value={cropSearch}
                      onChange={(e) => setCropSearch(e.target.value)}
                      disabled={surpriseMe}
                      className="pl-8"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <Shuffle className="size-5 text-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Surprise me!</p>
                    <p className="text-xs text-muted-foreground">
                      Let us pick the best seasonal produce for you
                    </p>
                  </div>
                  <Switch
                    checked={surpriseMe}
                    onCheckedChange={setSurpriseMe}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step 2: Timing */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <Calendar className="size-5 text-primary" />
                  When do you want it?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <div className="flex-1">
                    <p className="text-sm font-medium">As soon as possible</p>
                    <p className="text-xs text-muted-foreground">
                      Match me with whatever is ready next
                    </p>
                  </div>
                  <Switch
                    checked={asap}
                    onCheckedChange={setAsap}
                  />
                </div>

                {!asap && (
                  <div className="space-y-3">
                    <Label>Select a month</Label>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {MONTHS.map((month) => (
                        <Button
                          key={month}
                          variant={
                            selectedMonth === month ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => setSelectedMonth(month)}
                        >
                          {month.slice(0, 3)}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step 3: Budget */}
        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <Wallet className="size-5 text-primary" />
                  Your budget
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <span className="font-display text-4xl font-bold text-primary">
                      ₹{budget[0]}
                    </span>
                    {budget[0] >= 50000 && (
                      <span className="text-2xl text-primary">+</span>
                    )}
                  </div>
                  <div className="px-4">
                    <Slider
                      min={500}
                      max={50000}
                      step={500}
                      value={budget}
                      onValueChange={setBudget}
                    />
                    <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                      <span>₹500</span>
                      <span>₹50,000+</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <Button
                    variant={perSeason ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPerSeason(true)}
                  >
                    Per Season
                  </Button>
                  <Button
                    variant={!perSeason ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPerSeason(false)}
                  >
                    Per Month
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step 4: Preferences */}
        {step === 3 && !loading && !results && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-xl">
                  <Star className="size-5 text-primary" />
                  Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <Leaf className="size-5 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Organic only</p>
                    <p className="text-xs text-muted-foreground">
                      Only show certified organic farms
                    </p>
                  </div>
                  <Switch checked={organic} onCheckedChange={setOrganic} />
                </div>

                <div className="space-y-2">
                  <Label>Preferred location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="e.g., Maharashtra, Kerala, Karnataka..."
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>What type?</Label>
                  <div className="flex gap-2">
                    <Button
                      variant={plotType === "plot" ? "default" : "outline"}
                      className="flex-1 gap-2"
                      onClick={() => setPlotType("plot")}
                    >
                      <LayoutGrid className="size-4" />
                      Plot
                    </Button>
                    <Button
                      variant={plotType === "tree" ? "default" : "outline"}
                      className="flex-1 gap-2"
                      onClick={() => setPlotType("tree")}
                    >
                      <TreePine className="size-4" />
                      Tree
                    </Button>
                    <Button
                      variant={plotType === "either" ? "default" : "outline"}
                      className="flex-1 gap-2"
                      onClick={() => setPlotType("either")}
                    >
                      Either
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center justify-center gap-4 py-16"
          >
            <div className="relative">
              <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="size-8 text-primary" />
              </div>
              <Loader2 className="absolute -top-1 -right-1 size-6 animate-spin text-primary" />
            </div>
            <div className="text-center">
              <h3 className="font-display text-lg font-semibold">
                Finding your perfect match...
              </h3>
              <p className="text-sm text-muted-foreground">
                Scanning farms, plots, and trees
              </p>
            </div>
          </motion.div>
        )}

        {/* Results */}
        {showResults && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="space-y-6"
          >
            {results.matches.length > 0 ? (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-xl font-semibold">
                      Your Matches
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Found {results.totalFound} results matching your
                      preferences
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleStartOver}>
                    Start Over
                  </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.matches.map((result, i) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      <MatchResultCard result={result} />
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                  <Search className="size-8 text-muted-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold">
                  No exact matches found
                </h3>
                <p className="max-w-md text-sm text-muted-foreground">
                  We could not find an exact match for your criteria. Try
                  broadening your search or check the close matches below.
                </p>
                <Button variant="outline" onClick={handleStartOver}>
                  Adjust Preferences
                </Button>
              </div>
            )}

            {results.closeMatches.length > 0 && (
              <>
                <div className="pt-4">
                  <h2 className="font-display text-lg font-semibold">
                    Close Matches
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    These are close to what you are looking for
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.closeMatches.map((result, i) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 + 0.2, duration: 0.3 }}
                    >
                      <MatchResultCard result={result} />
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      {!showResults && !loading && (
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 0}
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <Button onClick={handleNext}>
            {step === 3 ? (
              <>
                <Sparkles className="size-4" />
                Find Matches
              </>
            ) : (
              <>
                Next
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  )
}
