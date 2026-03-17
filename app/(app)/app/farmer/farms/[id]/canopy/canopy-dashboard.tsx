"use client"

import {
  Droplets,
  Thermometer,
  Wind,
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Leaf,
  Camera,
  Plane,
  Activity,
  Beaker,
  Sprout,
} from "lucide-react"
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Area,
  AreaChart,
  RadialBarChart,
  RadialBar,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const soilMoisture = 68
const soilPH = 6.4
const soilTemp = 22
const nutrients = { nitrogen: 42, phosphorus: 35, potassium: 58 }

const weatherCurrent = {
  temp: 28,
  humidity: 65,
  wind: 12,
  condition: "Partly Cloudy",
}

const forecast = [
  { day: "Mon", temp: 29, icon: "sun" },
  { day: "Tue", temp: 27, icon: "cloud-sun" },
  { day: "Wed", temp: 24, icon: "cloud-rain" },
  { day: "Thu", temp: 26, icon: "cloud" },
  { day: "Fri", temp: 30, icon: "sun" },
]

const cameraFeeds = [
  {
    name: "Plot Section A",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80&fit=crop",
    lastCapture: "2 min ago",
    online: true,
  },
  {
    name: "Greenhouse",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80&fit=crop",
    lastCapture: "5 min ago",
    online: true,
  },
  {
    name: "Orchard View",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80&fit=crop",
    lastCapture: "1 min ago",
    online: true,
  },
  {
    name: "Storage Area",
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&q=80&fit=crop",
    lastCapture: "12 min ago",
    online: false,
  },
]

const growthData = [
  { week: "W1", expected: 5, actual: 4 },
  { week: "W2", expected: 12, actual: 11 },
  { week: "W3", expected: 22, actual: 20 },
  { week: "W4", expected: 32, actual: 35 },
  { week: "W5", expected: 44, actual: 42 },
  { week: "W6", expected: 55, actual: 58 },
  { week: "W7", expected: 65, actual: 63 },
  { week: "W8", expected: 74, actual: 76 },
  { week: "W9", expected: 82, actual: 80 },
  { week: "W10", expected: 88, actual: 85 },
  { week: "W11", expected: 93, actual: null },
  { week: "W12", expected: 97, actual: null },
]

const activityLog = [
  { time: "10:23 AM", event: "Soil moisture sensor reading: 68%", type: "sensor" },
  { time: "10:15 AM", event: "Camera A captured new snapshot", type: "camera" },
  { time: "9:48 AM", event: "Automated irrigation cycle completed", type: "irrigation" },
  { time: "9:30 AM", event: "Drone spray mission completed - Section B", type: "drone" },
  { time: "8:15 AM", event: "Temperature spike detected - Greenhouse (+3C)", type: "alert" },
  { time: "7:00 AM", event: "Daily soil analysis report generated", type: "report" },
  { time: "6:30 AM", event: "Sunrise irrigation schedule started", type: "irrigation" },
  { time: "Yesterday", event: "Pest detection alert - Aphids in Section C", type: "alert" },
]

const moistureGaugeData = [
  { name: "moisture", value: soilMoisture, fill: "var(--color-primary)" },
]

const moistureConfig = {
  moisture: {
    label: "Moisture",
    color: "var(--color-primary)",
  },
} satisfies ChartConfig

const growthConfig = {
  expected: {
    label: "Expected",
    color: "hsl(142, 71%, 45%)",
  },
  actual: {
    label: "Actual",
    color: "hsl(25, 95%, 53%)",
  },
} satisfies ChartConfig

function ForecastIcon({ type }: { type: string }) {
  switch (type) {
    case "sun":
      return <Sun className="size-5 text-amber-500" />
    case "cloud-sun":
      return <CloudSun className="size-5 text-slate-500" />
    case "cloud-rain":
      return <CloudRain className="size-5 text-blue-500" />
    case "cloud":
      return <Cloud className="size-5 text-slate-400" />
    default:
      return <Sun className="size-5 text-amber-500" />
  }
}

export function CanopyDashboard({ farmName }: { farmName: string }) {
  return (
    <div className="space-y-6">
      {/* Soil Health */}
      <div>
        <h2 className="font-display mb-4 text-lg font-semibold">Soil Health</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Moisture Gauge */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Droplets className="size-4 text-blue-500" />
                Moisture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={moistureConfig} className="mx-auto aspect-square max-h-[120px]">
                <RadialBarChart
                  innerRadius="70%"
                  outerRadius="100%"
                  data={moistureGaugeData}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={8}
                    background
                  />
                </RadialBarChart>
              </ChartContainer>
              <div className="-mt-6 text-center">
                <span className="font-display text-2xl font-bold">{soilMoisture}%</span>
                <p className="text-xs text-muted-foreground">Optimal: 60-80%</p>
              </div>
            </CardContent>
          </Card>

          {/* pH Level */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Beaker className="size-4 text-purple-500" />
                pH Level
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-4">
              <div className="relative flex size-24 items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="42"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-muted"
                  />
                  <circle
                    cx="50" cy="50" r="42"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(soilPH / 14) * 264} 264`}
                    strokeLinecap="round"
                    className="text-purple-500"
                  />
                </svg>
                <span className="font-display absolute text-2xl font-bold">{soilPH}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Slightly acidic - Ideal</p>
            </CardContent>
          </Card>

          {/* Nutrients */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Sprout className="size-4 text-green-500" />
                Nutrients (NPK)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Nitrogen</span>
                  <span className="font-medium">{nutrients.nitrogen} ppm</span>
                </div>
                <Progress value={nutrients.nitrogen} />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Phosphorus</span>
                  <span className="font-medium">{nutrients.phosphorus} ppm</span>
                </div>
                <Progress value={nutrients.phosphorus} />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Potassium</span>
                  <span className="font-medium">{nutrients.potassium} ppm</span>
                </div>
                <Progress value={nutrients.potassium} />
              </div>
            </CardContent>
          </Card>

          {/* Temperature */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Thermometer className="size-4 text-red-500" />
                Soil Temperature
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-4">
              <div className="font-display text-4xl font-bold text-red-500">{soilTemp}°C</div>
              <p className="mt-2 text-xs text-muted-foreground">Optimal range: 18-26°C</p>
              <div className="mt-3 flex w-full items-center gap-2">
                <span className="text-xs text-muted-foreground">10°</span>
                <div className="relative h-2 flex-1 rounded-full bg-gradient-to-r from-blue-400 via-green-400 to-red-400">
                  <div
                    className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-white bg-foreground shadow"
                    style={{ left: `${((soilTemp - 10) / 30) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">40°</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Weather + Drone */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weather Widget */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <CloudSun className="size-5 text-amber-500" />
              Weather
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="font-display text-5xl font-bold">{weatherCurrent.temp}°C</div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Droplets className="size-3" />
                  Humidity: {weatherCurrent.humidity}%
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="size-3" />
                  Wind: {weatherCurrent.wind} km/h
                </div>
                <p className="font-medium text-foreground">{weatherCurrent.condition}</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <p className="mb-3 text-xs font-medium text-muted-foreground">5-Day Forecast</p>
              <div className="grid grid-cols-5 gap-2 text-center">
                {forecast.map((day) => (
                  <div key={day.day} className="space-y-1">
                    <p className="text-xs text-muted-foreground">{day.day}</p>
                    <ForecastIcon type={day.icon} />
                    <p className="text-sm font-medium">{day.temp}°</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Drone Status */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <Plane className="size-5 text-indigo-500" />
              Drone Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-indigo-500/10">
                <Plane className="size-8 text-indigo-500" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-600 text-white">Idle</Badge>
                  <span className="text-sm text-muted-foreground">Battery: 84%</span>
                </div>
                <p className="text-sm">Last organic spray: <span className="font-medium">2 days ago</span></p>
                <p className="text-sm">Next scheduled: <span className="font-medium">March 20, 2026</span></p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Coverage</span>
                <span className="font-medium">87%</span>
              </div>
              <Progress value={87} />
              <p className="text-xs text-muted-foreground">
                12 of 14 sections covered in last cycle
              </p>
            </div>
            <div className="rounded-lg border bg-muted/30 p-3">
              <p className="text-xs font-medium text-muted-foreground">Recent Missions</p>
              <div className="mt-2 space-y-1 text-sm">
                <p>Mar 15 — Organic pesticide spray (Section A-D)</p>
                <p>Mar 12 — Aerial photo survey (Full farm)</p>
                <p>Mar 10 — Fertilizer distribution (Section E-F)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Camera Feeds */}
      <div>
        <h2 className="font-display mb-4 text-lg font-semibold flex items-center gap-2">
          <Camera className="size-5" />
          Camera Feeds
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cameraFeeds.map((feed) => (
            <Card key={feed.name} className="overflow-hidden">
              <div className="relative h-36">
                <img
                  src={feed.image}
                  alt={feed.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-xs font-medium text-white">{feed.name}</p>
                  <p className="text-[10px] text-white/70">Last captured: {feed.lastCapture}</p>
                </div>
                <div className="absolute top-2 right-2 flex items-center gap-1">
                  <div
                    className={`size-2 rounded-full ${
                      feed.online ? "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.6)]" : "bg-red-400"
                    }`}
                  />
                  <span className="text-[10px] font-medium text-white">
                    {feed.online ? "LIVE" : "OFFLINE"}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Growth Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="font-display flex items-center gap-2">
            <Activity className="size-5 text-green-500" />
            Growth Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={growthConfig} className="max-h-[300px] w-full">
            <AreaChart data={growthData} accessibilityLayer>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="week" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                dataKey="expected"
                stroke="var(--color-expected)"
                fill="var(--color-expected)"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
                connectNulls={false}
              />
              <Area
                dataKey="actual"
                stroke="var(--color-actual)"
                fill="var(--color-actual)"
                fillOpacity={0.15}
                strokeWidth={2}
                connectNulls={false}
              />
            </AreaChart>
          </ChartContainer>
          <div className="mt-3 flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 border-t-2 border-dashed border-green-500" />
              <span className="text-muted-foreground">Expected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-6 bg-orange-500" />
              <span className="text-muted-foreground">Actual</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle className="font-display">Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {activityLog.map((item, i) => (
              <div key={i} className="flex gap-3 py-3 border-b last:border-0">
                <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted">
                  {item.type === "sensor" && <Activity className="size-3.5 text-blue-500" />}
                  {item.type === "camera" && <Camera className="size-3.5 text-purple-500" />}
                  {item.type === "irrigation" && <Droplets className="size-3.5 text-cyan-500" />}
                  {item.type === "drone" && <Plane className="size-3.5 text-indigo-500" />}
                  {item.type === "alert" && <Leaf className="size-3.5 text-amber-500" />}
                  {item.type === "report" && <Activity className="size-3.5 text-green-500" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm">{item.event}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
