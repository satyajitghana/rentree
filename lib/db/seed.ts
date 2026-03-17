import { nanoid } from "nanoid"
import { format, subDays, addDays, addWeeks, addMonths } from "date-fns"
import {
  users,
  farms,
  plots,
  trees,
  reservations,
  cropUpdates,
  harvests,
  shipments,
  reviews,
  products,
  orders,
  orderItems,
} from "./schema"
import {
  farmHeroes,
  cropCloseups,
  farmerPortraits,
  produceShots,
  growthStages,
  delivery,
  getUnsplashUrl,
} from "@/lib/unsplash"

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const id = () => nanoid()
const now = new Date()
const fmt = (d: Date) => format(d, "yyyy-MM-dd'T'HH:mm:ss")
const fmtDate = (d: Date) => format(d, "yyyy-MM-dd")

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function pickN<T>(arr: readonly T[], n: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, n)
}

// ---------------------------------------------------------------------------
// Pre-generated IDs so everything stays interconnected
// ---------------------------------------------------------------------------

// Users: 3 farmers, 7 consumers — fixed IDs so login page can reference them
const farmerIds = ["farmer-1", "farmer-2", "farmer-3"]
const consumerIds = ["consumer-1", "consumer-2", "consumer-3", "consumer-4", "consumer-5", "consumer-6", "consumer-7"]
const allUserIds = [...farmerIds, ...consumerIds]

// Farms
const farmIds = [id(), id(), id(), id(), id(), id()]

// Plots (35 total, distributed across farms)
const plotIds = Array.from({ length: 35 }, () => id())

// Trees (28 total)
const treeIds = Array.from({ length: 28 }, () => id())

// Reservations (28 total)
const reservationIds = Array.from({ length: 28 }, () => id())

// Crop updates (90 total)
const cropUpdateIds = Array.from({ length: 90 }, () => id())

// Harvests (10 total)
const harvestIds = Array.from({ length: 10 }, () => id())

// Shipments (8 total)
const shipmentIds = Array.from({ length: 8 }, () => id())

// Reviews (35 total)
const reviewIds = Array.from({ length: 35 }, () => id())

// Products (22 total)
const productIds = Array.from({ length: 22 }, () => id())

// Orders (8 total)
const orderIds = Array.from({ length: 8 }, () => id())

// Order items (20 total)
const orderItemIds = Array.from({ length: 20 }, () => id())

// ---------------------------------------------------------------------------
// Seed function
// ---------------------------------------------------------------------------

export async function seed(db: any) {
  // Delete in reverse dependency order
  await db.delete(orderItems)
  await db.delete(orders)
  await db.delete(products)
  await db.delete(reviews)
  await db.delete(shipments)
  await db.delete(harvests)
  await db.delete(cropUpdates)
  await db.delete(reservations)
  await db.delete(trees)
  await db.delete(plots)
  await db.delete(farms)
  await db.delete(users)

  // =========================================================================
  // USERS
  // =========================================================================

  const usersData = [
    // Farmers
    {
      id: farmerIds[0],
      name: "Rohan Patil",
      email: "rohan@greenvalley.in",
      role: "farmer" as const,
      avatar: farmerPortraits[0],
      phone: "+91-9876543210",
      createdAt: fmt(subDays(now, 365)),
    },
    {
      id: farmerIds[1],
      name: "Margaret Henderson",
      email: "margaret@hendersonfarm.com",
      role: "farmer" as const,
      avatar: farmerPortraits[1],
      phone: "+1-845-555-0142",
      createdAt: fmt(subDays(now, 300)),
    },
    {
      id: farmerIds[2],
      name: "Carlos Santos",
      email: "carlos@santoscitrus.pt",
      role: "farmer" as const,
      avatar: farmerPortraits[2],
      phone: "+351-912-345-678",
      createdAt: fmt(subDays(now, 280)),
    },
    // Consumers
    {
      id: consumerIds[0],
      name: "Priya Sharma",
      email: "priya.sharma@gmail.com",
      role: "consumer" as const,
      avatar: farmerPortraits[3],
      phone: "+91-9988776655",
      createdAt: fmt(subDays(now, 200)),
    },
    {
      id: consumerIds[1],
      name: "James Wilson",
      email: "james.wilson@outlook.com",
      role: "consumer" as const,
      avatar: farmerPortraits[4],
      phone: "+1-212-555-0198",
      createdAt: fmt(subDays(now, 180)),
    },
    {
      id: consumerIds[2],
      name: "Yuki Tanaka",
      email: "yuki.tanaka@icloud.com",
      role: "consumer" as const,
      avatar: farmerPortraits[5],
      phone: "+81-90-1234-5678",
      createdAt: fmt(subDays(now, 160)),
    },
    {
      id: consumerIds[3],
      name: "Emma Johansson",
      email: "emma.johansson@proton.me",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1494790108377-be9c29b29330", 400),
      phone: "+46-70-123-4567",
      createdAt: fmt(subDays(now, 150)),
    },
    {
      id: consumerIds[4],
      name: "David Chen",
      email: "david.chen@gmail.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1472099645785-5658abf4ff4e", 400),
      phone: "+1-415-555-0167",
      createdAt: fmt(subDays(now, 130)),
    },
    {
      id: consumerIds[5],
      name: "Sofia Martinez",
      email: "sofia.martinez@yahoo.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1573496359142-b8d87734a5a2", 400),
      phone: "+34-612-345-678",
      createdAt: fmt(subDays(now, 100)),
    },
    {
      id: consumerIds[6],
      name: "Liam O'Brien",
      email: "liam.obrien@hey.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1507003211169-0a1dd7228f2d", 400),
      phone: "+353-87-123-4567",
      createdAt: fmt(subDays(now, 80)),
    },
  ]

  await db.insert(users).values(usersData)

  // =========================================================================
  // FARMS
  // =========================================================================

  const farmsData = [
    {
      id: farmIds[0],
      farmerId: farmerIds[0],
      name: "Green Valley Organic Farm",
      description:
        "Nestled in the Western Ghats near Pune, Green Valley has been practising regenerative agriculture for over a decade. Our rich volcanic soil and monsoon-fed irrigation produce some of India's finest organic vegetables, from heirloom tomatoes to purple brinjal. Every plot is hand-tended and certified under India Organic and NPOP standards.",
      location: "Pune, Maharashtra, India",
      latitude: 18.5204,
      longitude: 73.8567,
      isOrganic: true,
      certifications: JSON.stringify(["India Organic", "NPOP", "PGS-India Green"]),
      images: JSON.stringify([farmHeroes[0], cropCloseups.vegetables[0], cropCloseups.tomatoes[0], cropCloseups.herbs[0], produceShots[0], farmHeroes[2]]),
      rating: 4.8,
      reviewCount: 45,
      farmSize: "25 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 365)),
    },
    {
      id: farmIds[1],
      farmerId: farmerIds[1],
      name: "Henderson Family Orchard",
      description:
        "Four generations of Hendersons have tended these rolling hills in the Hudson Valley. Our 120-acre orchard grows over 40 heirloom apple varieties alongside Bartlett pears and Bing cherries. We use integrated pest management and cover cropping to keep the soil alive. Adopt a tree and taste the difference that patient, old-world orcharding makes.",
      location: "Hudson Valley, New York, USA",
      latitude: 41.7004,
      longitude: -73.9210,
      isOrganic: true,
      certifications: JSON.stringify(["USDA Organic", "Non-GMO Project Verified"]),
      images: JSON.stringify([farmHeroes[3], cropCloseups.apples[0], cropCloseups.apples[1], cropCloseups.apples[2], produceShots[2]]),
      rating: 4.9,
      reviewCount: 52,
      farmSize: "120 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 300)),
    },
    {
      id: farmIds[2],
      farmerId: farmerIds[2],
      name: "Santos Citrus Grove",
      description:
        "Sun-drenched groves on the Algarve coast where Atlantic breezes meet Mediterranean warmth. The Santos family has cultivated citrus here since 1952. Our Navel oranges, Eureka lemons, and Clementine tangerines ripen slowly on the branch, developing the intense sweetness and perfume that only the Portuguese terroir can deliver.",
      location: "Algarve, Portugal",
      latitude: 37.0194,
      longitude: -7.9304,
      isOrganic: true,
      certifications: JSON.stringify(["EU Organic", "Demeter Biodynamic"]),
      images: JSON.stringify([farmHeroes[5], cropCloseups.oranges[0], cropCloseups.oranges[1], cropCloseups.oranges[2], produceShots[1]]),
      rating: 4.7,
      reviewCount: 38,
      farmSize: "45 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 280)),
    },
    {
      id: farmIds[3],
      farmerId: farmerIds[0],
      name: "Sakura Fields",
      description:
        "In the fertile plains of Chiba Prefecture, Sakura Fields blends centuries-old Japanese rice-farming wisdom with modern soil science. Our koshihikari rice paddies are surrounded by edamame plots and shiso herb beds. We practice aigamo (duck-rice) farming \u2014 the ducks eat pests and fertilise the paddies naturally. A truly symbiotic farm.",
      location: "Chiba, Japan",
      latitude: 35.6074,
      longitude: 140.1065,
      isOrganic: true,
      certifications: JSON.stringify(["JAS Organic", "Global GAP"]),
      images: JSON.stringify([farmHeroes[4], cropCloseups.rice[0], cropCloseups.rice[1], cropCloseups.herbs[1]]),
      rating: 4.8,
      reviewCount: 32,
      farmSize: "18 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 240)),
    },
    {
      id: farmIds[4],
      farmerId: farmerIds[1],
      name: "Sunny Acres Community Farm",
      description:
        "A vibrant community-supported farm on the outskirts of Austin where neighbours become co-farmers. We grow a kaleidoscope of crops \u2014 heirloom tomatoes, jalape\u00f1os, black-eyed peas, okra, sunflowers, and native wildflower strips for pollinators. Rent a plot and get your hands in Texas clay, or adopt a row and we will tend it for you.",
      location: "Austin, Texas, USA",
      latitude: 30.2672,
      longitude: -97.7431,
      isOrganic: true,
      certifications: JSON.stringify(["USDA Organic", "Bee Better Certified"]),
      images: JSON.stringify([farmHeroes[6], cropCloseups.tomatoes[1], cropCloseups.vegetables[1], cropCloseups.vegetables[2], produceShots[4]]),
      rating: 4.6,
      reviewCount: 28,
      farmSize: "35 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 200)),
    },
    {
      id: farmIds[5],
      farmerId: farmerIds[2],
      name: "Alpine Meadow Berries",
      description:
        "High in the Bernese Oberland, Alpine Meadow grows berries the way the Alps intended \u2014 slowly, with glacial meltwater and long summer days. Our blueberries, raspberries, and wild strawberries develop extraordinary depth of flavour at altitude. Each bush is individually numbered and can be adopted for the season. Pick-your-own visits welcome June through September.",
      location: "Interlaken, Switzerland",
      latitude: 46.6863,
      longitude: 7.8632,
      isOrganic: true,
      certifications: JSON.stringify(["Bio Suisse", "EU Organic"]),
      images: JSON.stringify([farmHeroes[7], cropCloseups.berries[0], cropCloseups.berries[1], cropCloseups.berries[2], produceShots[5]]),
      rating: 4.7,
      reviewCount: 41,
      farmSize: "15 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 180)),
    },
  ]

  await db.insert(farms).values(farmsData)

  // =========================================================================
  // PLOTS (35 total, 5-8 per farm)
  // Schema: id, farmId, name, size, cropType, season, farmPrice, serviceFee,
  //         shippingEstimate, priceTotal, depositAmount, status,
  //         estimatedHarvestDate, estimatedDeliveryDate, image, createdAt
  // =========================================================================

  let plotIdx = 0

  const plotsData = [
    // --- Green Valley (8 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Tomato Terrace A",
      size: "50 sqm",
      cropType: "tomatoes",
      season: "Spring 2026",
      farmPrice: 320.00,
      serviceFee: 50.00,
      shippingEstimate: 80.00,
      priceTotal: 450.00,
      depositAmount: 120.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: cropCloseups.tomatoes[0],
      createdAt: fmt(subDays(now, 50)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Tomato Terrace B",
      size: "50 sqm",
      cropType: "tomatoes",
      season: "Spring 2026",
      farmPrice: 320.00,
      serviceFee: 50.00,
      shippingEstimate: 80.00,
      priceTotal: 450.00,
      depositAmount: 120.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: cropCloseups.tomatoes[1],
      createdAt: fmt(subDays(now, 50)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Herb Spiral Garden",
      size: "20 sqm",
      cropType: "herbs",
      season: "Year-round",
      farmPrice: 130.00,
      serviceFee: 30.00,
      shippingEstimate: 40.00,
      priceTotal: 200.00,
      depositAmount: 60.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 5)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 6)),
      image: cropCloseups.herbs[0],
      createdAt: fmt(subDays(now, 35)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Root Vegetable Bed 1",
      size: "40 sqm",
      cropType: "vegetables",
      season: "Summer 2026",
      farmPrice: 240.00,
      serviceFee: 40.00,
      shippingEstimate: 70.00,
      priceTotal: 350.00,
      depositAmount: 100.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: cropCloseups.vegetables[0],
      createdAt: fmt(subDays(now, 30)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Brinjal & Pepper Row",
      size: "35 sqm",
      cropType: "vegetables",
      season: "Autumn 2025",
      farmPrice: 220.00,
      serviceFee: 35.00,
      shippingEstimate: 65.00,
      priceTotal: 320.00,
      depositAmount: 90.00,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 15)),
      estimatedDeliveryDate: fmtDate(subDays(now, 10)),
      image: cropCloseups.vegetables[1],
      createdAt: fmt(subDays(now, 125)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Mango Corner",
      size: "80 sqm",
      cropType: "mango",
      season: "Summer 2026",
      farmPrice: 580.00,
      serviceFee: 80.00,
      shippingEstimate: 140.00,
      priceTotal: 800.00,
      depositAmount: 200.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 2)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 3)),
      image: cropCloseups.mango[0],
      createdAt: fmt(subDays(now, 65)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Leafy Greens Tunnel",
      size: "25 sqm",
      cropType: "vegetables",
      season: "Year-round",
      farmPrice: 170.00,
      serviceFee: 30.00,
      shippingEstimate: 50.00,
      priceTotal: 250.00,
      depositAmount: 70.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 2)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 3)),
      image: cropCloseups.vegetables[2],
      createdAt: fmt(subDays(now, 20)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[0],
      name: "Organic Compost Demo Plot",
      size: "15 sqm",
      cropType: "vegetables",
      season: "Spring 2026",
      farmPrice: 100.00,
      serviceFee: 20.00,
      shippingEstimate: 30.00,
      priceTotal: 150.00,
      depositAmount: 50.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: produceShots[3],
      createdAt: fmt(subDays(now, 15)),
    },

    // --- Henderson Orchard (6 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Heritage Apple Grove",
      size: "200 sqm",
      cropType: "apples",
      season: "Autumn 2026",
      farmPrice: 850.00,
      serviceFee: 120.00,
      shippingEstimate: 230.00,
      priceTotal: 1200.00,
      depositAmount: 300.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 1)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 2)),
      image: cropCloseups.apples[0],
      createdAt: fmt(subDays(now, 95)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Pear Orchard Section",
      size: "150 sqm",
      cropType: "apples",
      season: "Autumn 2026",
      farmPrice: 670.00,
      serviceFee: 100.00,
      shippingEstimate: 180.00,
      priceTotal: 950.00,
      depositAmount: 250.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 1)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 2)),
      image: cropCloseups.apples[1],
      createdAt: fmt(subDays(now, 90)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Cherry Lane",
      size: "120 sqm",
      cropType: "apples",
      season: "Summer 2026",
      farmPrice: 780.00,
      serviceFee: 110.00,
      shippingEstimate: 210.00,
      priceTotal: 1100.00,
      depositAmount: 280.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: cropCloseups.apples[2],
      createdAt: fmt(subDays(now, 80)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Cider Apple Block",
      size: "180 sqm",
      cropType: "apples",
      season: "Autumn 2025",
      farmPrice: 1000.00,
      serviceFee: 140.00,
      shippingEstimate: 260.00,
      priceTotal: 1400.00,
      depositAmount: 350.00,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 25)),
      estimatedDeliveryDate: fmtDate(subDays(now, 20)),
      image: farmHeroes[3],
      createdAt: fmt(subDays(now, 205)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Nursery Saplings",
      size: "60 sqm",
      cropType: "apples",
      season: "Year-round",
      farmPrice: 340.00,
      serviceFee: 60.00,
      shippingEstimate: 100.00,
      priceTotal: 500.00,
      depositAmount: 150.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 7)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 8)),
      image: growthStages[3],
      createdAt: fmt(subDays(now, 60)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Wildflower Pollinator Strip",
      size: "30 sqm",
      cropType: "herbs",
      season: "Spring 2026",
      farmPrice: 180.00,
      serviceFee: 40.00,
      shippingEstimate: 60.00,
      priceTotal: 280.00,
      depositAmount: 80.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: growthStages[2],
      createdAt: fmt(subDays(now, 45)),
    },

    // --- Santos Citrus (5 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[2],
      name: "Navel Orange Block",
      size: "250 sqm",
      cropType: "oranges",
      season: "Winter 2026",
      farmPrice: 1060.00,
      serviceFee: 150.00,
      shippingEstimate: 290.00,
      priceTotal: 1500.00,
      depositAmount: 350.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 1)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 2)),
      image: cropCloseups.oranges[0],
      createdAt: fmt(subDays(now, 105)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[2],
      name: "Eureka Lemon Terrace",
      size: "100 sqm",
      cropType: "oranges",
      season: "Year-round",
      farmPrice: 520.00,
      serviceFee: 80.00,
      shippingEstimate: 150.00,
      priceTotal: 750.00,
      depositAmount: 200.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 5)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 6)),
      image: cropCloseups.oranges[1],
      createdAt: fmt(subDays(now, 90)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[2],
      name: "Clementine Corner",
      size: "80 sqm",
      cropType: "oranges",
      season: "Winter 2026",
      farmPrice: 470.00,
      serviceFee: 70.00,
      shippingEstimate: 140.00,
      priceTotal: 680.00,
      depositAmount: 180.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 2)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 3)),
      image: cropCloseups.oranges[2],
      createdAt: fmt(subDays(now, 55)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[2],
      name: "Blood Orange Alley",
      size: "90 sqm",
      cropType: "oranges",
      season: "Winter 2027",
      farmPrice: 570.00,
      serviceFee: 85.00,
      shippingEstimate: 165.00,
      priceTotal: 820.00,
      depositAmount: 200.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 6)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 7)),
      image: farmHeroes[5],
      createdAt: fmt(subDays(now, 40)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[2],
      name: "Mixed Citrus Nursery",
      size: "60 sqm",
      cropType: "oranges",
      season: "Autumn 2025",
      farmPrice: 330.00,
      serviceFee: 50.00,
      shippingEstimate: 100.00,
      priceTotal: 480.00,
      depositAmount: 130.00,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 35)),
      estimatedDeliveryDate: fmtDate(subDays(now, 30)),
      image: growthStages[1],
      createdAt: fmt(subDays(now, 185)),
    },

    // --- Sakura Fields (6 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Koshihikari Paddy A",
      size: "300 sqm",
      cropType: "rice",
      season: "Summer 2026",
      farmPrice: 1300.00,
      serviceFee: 180.00,
      shippingEstimate: 320.00,
      priceTotal: 1800.00,
      depositAmount: 400.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 2)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 3)),
      image: cropCloseups.rice[0],
      createdAt: fmt(subDays(now, 75)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Koshihikari Paddy B",
      size: "300 sqm",
      cropType: "rice",
      season: "Autumn 2026",
      farmPrice: 1300.00,
      serviceFee: 180.00,
      shippingEstimate: 320.00,
      priceTotal: 1800.00,
      depositAmount: 400.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 6)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 7)),
      image: cropCloseups.rice[1],
      createdAt: fmt(subDays(now, 60)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Edamame Field",
      size: "80 sqm",
      cropType: "vegetables",
      season: "Summer 2026",
      farmPrice: 380.00,
      serviceFee: 60.00,
      shippingEstimate: 110.00,
      priceTotal: 550.00,
      depositAmount: 150.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 2)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 3)),
      image: cropCloseups.vegetables[0],
      createdAt: fmt(subDays(now, 45)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Shiso & Herb Patch",
      size: "25 sqm",
      cropType: "herbs",
      season: "Spring 2026",
      farmPrice: 150.00,
      serviceFee: 25.00,
      shippingEstimate: 45.00,
      priceTotal: 220.00,
      depositAmount: 60.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: cropCloseups.herbs[1],
      createdAt: fmt(subDays(now, 30)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Specialty Greens Bed",
      size: "40 sqm",
      cropType: "vegetables",
      season: "Autumn 2025",
      farmPrice: 260.00,
      serviceFee: 45.00,
      shippingEstimate: 75.00,
      priceTotal: 380.00,
      depositAmount: 100.00,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 20)),
      estimatedDeliveryDate: fmtDate(subDays(now, 15)),
      image: cropCloseups.vegetables[1],
      createdAt: fmt(subDays(now, 185)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Sweet Potato Mound",
      size: "55 sqm",
      cropType: "vegetables",
      season: "Summer 2026",
      farmPrice: 290.00,
      serviceFee: 45.00,
      shippingEstimate: 85.00,
      priceTotal: 420.00,
      depositAmount: 110.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: cropCloseups.vegetables[2],
      createdAt: fmt(subDays(now, 40)),
    },

    // --- Sunny Acres (5 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[4],
      name: "Heirloom Tomato Row",
      size: "45 sqm",
      cropType: "tomatoes",
      season: "Spring 2026",
      farmPrice: 260.00,
      serviceFee: 40.00,
      shippingEstimate: 80.00,
      priceTotal: 380.00,
      depositAmount: 100.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 2)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 3)),
      image: cropCloseups.tomatoes[2],
      createdAt: fmt(subDays(now, 60)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[4],
      name: "Hot Pepper Patch",
      size: "30 sqm",
      cropType: "vegetables",
      season: "Summer 2026",
      farmPrice: 200.00,
      serviceFee: 35.00,
      shippingEstimate: 65.00,
      priceTotal: 300.00,
      depositAmount: 80.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: cropCloseups.vegetables[2],
      createdAt: fmt(subDays(now, 40)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[4],
      name: "Sunflower & Okra Field",
      size: "60 sqm",
      cropType: "vegetables",
      season: "Summer 2026",
      farmPrice: 290.00,
      serviceFee: 45.00,
      shippingEstimate: 85.00,
      priceTotal: 420.00,
      depositAmount: 120.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: farmHeroes[1],
      createdAt: fmt(subDays(now, 35)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[4],
      name: "Black-eyed Pea Plot",
      size: "40 sqm",
      cropType: "vegetables",
      season: "Autumn 2025",
      farmPrice: 230.00,
      serviceFee: 40.00,
      shippingEstimate: 70.00,
      priceTotal: 340.00,
      depositAmount: 90.00,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 30)),
      estimatedDeliveryDate: fmtDate(subDays(now, 25)),
      image: produceShots[3],
      createdAt: fmt(subDays(now, 145)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[4],
      name: "Herb & Pollinator Border",
      size: "20 sqm",
      cropType: "herbs",
      season: "Spring 2026",
      farmPrice: 120.00,
      serviceFee: 20.00,
      shippingEstimate: 40.00,
      priceTotal: 180.00,
      depositAmount: 55.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 5)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 6)),
      image: cropCloseups.herbs[0],
      createdAt: fmt(subDays(now, 30)),
    },

    // --- Alpine Meadow (5 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[5],
      name: "Blueberry Terrace North",
      size: "70 sqm",
      cropType: "berries",
      season: "Summer 2026",
      farmPrice: 690.00,
      serviceFee: 100.00,
      shippingEstimate: 190.00,
      priceTotal: 980.00,
      depositAmount: 250.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: cropCloseups.berries[0],
      createdAt: fmt(subDays(now, 25)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[5],
      name: "Raspberry Row",
      size: "50 sqm",
      cropType: "berries",
      season: "Summer 2026",
      farmPrice: 540.00,
      serviceFee: 80.00,
      shippingEstimate: 160.00,
      priceTotal: 780.00,
      depositAmount: 200.00,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: cropCloseups.berries[1],
      createdAt: fmt(subDays(now, 23)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[5],
      name: "Wild Strawberry Meadow",
      size: "40 sqm",
      cropType: "berries",
      season: "Summer 2026",
      farmPrice: 480.00,
      serviceFee: 70.00,
      shippingEstimate: 150.00,
      priceTotal: 700.00,
      depositAmount: 180.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: cropCloseups.berries[2],
      createdAt: fmt(subDays(now, 20)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[5],
      name: "Blackcurrant Hedge",
      size: "35 sqm",
      cropType: "berries",
      season: "Summer 2026",
      farmPrice: 420.00,
      serviceFee: 65.00,
      shippingEstimate: 135.00,
      priceTotal: 620.00,
      depositAmount: 160.00,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 5)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 6)),
      image: farmHeroes[7],
      createdAt: fmt(subDays(now, 15)),
    },
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[5],
      name: "Gooseberry Patch",
      size: "25 sqm",
      cropType: "berries",
      season: "Autumn 2025",
      farmPrice: 370.00,
      serviceFee: 60.00,
      shippingEstimate: 120.00,
      priceTotal: 550.00,
      depositAmount: 140.00,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 10)),
      estimatedDeliveryDate: fmtDate(subDays(now, 5)),
      image: produceShots[5],
      createdAt: fmt(subDays(now, 165)),
    },
  ]

  await db.insert(plots).values(plotsData)

  // =========================================================================
  // TREES (28 total)
  // Schema: id, farmId, treeType, treeNumber, qrCode, estimatedYield, age,
  //         farmPrice, serviceFee, shippingEstimate, pricePerSeason,
  //         depositAmount, status, harvestMonth, image, createdAt
  // =========================================================================

  let treeIdx = 0

  const treesData = [
    // --- Henderson Orchard: 10 trees (apple, pear, cherry) ---
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Gravenstein Apple", treeNumber: "APL-001", qrCode: "RENT-APL-001-HV", estimatedYield: "45 kg", age: "12 years", farmPrice: 350.00, serviceFee: 50.00, shippingEstimate: 100.00, pricePerSeason: 600.00, depositAmount: 150.00, status: "rented" as const, harvestMonth: "September", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Cox Orange Pippin", treeNumber: "APL-002", qrCode: "RENT-APL-002-HV", estimatedYield: "40 kg", age: "15 years", farmPrice: 350.00, serviceFee: 50.00, shippingEstimate: 100.00, pricePerSeason: 600.00, depositAmount: 150.00, status: "rented" as const, harvestMonth: "October", image: cropCloseups.apples[1], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Northern Spy", treeNumber: "APL-003", qrCode: "RENT-APL-003-HV", estimatedYield: "50 kg", age: "10 years", farmPrice: 350.00, serviceFee: 50.00, shippingEstimate: 100.00, pricePerSeason: 600.00, depositAmount: 150.00, status: "available" as const, harvestMonth: "October", image: cropCloseups.apples[2], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Honeycrisp", treeNumber: "APL-004", qrCode: "RENT-APL-004-HV", estimatedYield: "35 kg", age: "7 years", farmPrice: 350.00, serviceFee: 50.00, shippingEstimate: 100.00, pricePerSeason: 600.00, depositAmount: 150.00, status: "rented" as const, harvestMonth: "September", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Bartlett Pear", treeNumber: "PER-001", qrCode: "RENT-PER-001-HV", estimatedYield: "30 kg", age: "9 years", farmPrice: 320.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 500.00, depositAmount: 130.00, status: "rented" as const, harvestMonth: "August", image: cropCloseups.apples[1], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Anjou Pear", treeNumber: "PER-002", qrCode: "RENT-PER-002-HV", estimatedYield: "28 kg", age: "8 years", farmPrice: 320.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 500.00, depositAmount: 130.00, status: "available" as const, harvestMonth: "September", image: cropCloseups.apples[2], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Comice Pear", treeNumber: "PER-003", qrCode: "RENT-PER-003-HV", estimatedYield: "25 kg", age: "6 years", farmPrice: 320.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 500.00, depositAmount: 130.00, status: "rented" as const, harvestMonth: "September", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Bing Cherry", treeNumber: "CHR-001", qrCode: "RENT-CHR-001-HV", estimatedYield: "20 kg", age: "5 years", farmPrice: 300.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 480.00, depositAmount: 120.00, status: "available" as const, harvestMonth: "July", image: cropCloseups.apples[1], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Rainier Cherry", treeNumber: "CHR-002", qrCode: "RENT-CHR-002-HV", estimatedYield: "18 kg", age: "4 years", farmPrice: 300.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 480.00, depositAmount: 120.00, status: "available" as const, harvestMonth: "July", image: cropCloseups.apples[2], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Stella Cherry", treeNumber: "CHR-003", qrCode: "RENT-CHR-003-HV", estimatedYield: "15 kg", age: "3 years", farmPrice: 300.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 480.00, depositAmount: 120.00, status: "rented" as const, harvestMonth: "July", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },

    // --- Santos Citrus: 10 trees (orange, lemon, tangerine) ---
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Navel Orange", treeNumber: "ORG-001", qrCode: "RENT-ORG-001-SC", estimatedYield: "60 kg", age: "14 years", farmPrice: 450.00, serviceFee: 80.00, shippingEstimate: 120.00, pricePerSeason: 750.00, depositAmount: 180.00, status: "rented" as const, harvestMonth: "January", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Navel Orange", treeNumber: "ORG-002", qrCode: "RENT-ORG-002-SC", estimatedYield: "55 kg", age: "13 years", farmPrice: 450.00, serviceFee: 80.00, shippingEstimate: 120.00, pricePerSeason: 750.00, depositAmount: 180.00, status: "rented" as const, harvestMonth: "January", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Valencia Orange", treeNumber: "ORG-003", qrCode: "RENT-ORG-003-SC", estimatedYield: "50 kg", age: "11 years", farmPrice: 450.00, serviceFee: 80.00, shippingEstimate: 120.00, pricePerSeason: 750.00, depositAmount: 180.00, status: "available" as const, harvestMonth: "March", image: cropCloseups.oranges[1], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Cara Cara Orange", treeNumber: "ORG-004", qrCode: "RENT-ORG-004-SC", estimatedYield: "45 kg", age: "9 years", farmPrice: 450.00, serviceFee: 80.00, shippingEstimate: 120.00, pricePerSeason: 750.00, depositAmount: 180.00, status: "rented" as const, harvestMonth: "February", image: cropCloseups.oranges[2], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Eureka Lemon", treeNumber: "LMN-001", qrCode: "RENT-LMN-001-SC", estimatedYield: "35 kg", age: "10 years", farmPrice: 380.00, serviceFee: 70.00, shippingEstimate: 110.00, pricePerSeason: 640.00, depositAmount: 160.00, status: "available" as const, harvestMonth: "Year-round", image: cropCloseups.oranges[1], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Meyer Lemon", treeNumber: "LMN-002", qrCode: "RENT-LMN-002-SC", estimatedYield: "30 kg", age: "7 years", farmPrice: 380.00, serviceFee: 70.00, shippingEstimate: 110.00, pricePerSeason: 640.00, depositAmount: 160.00, status: "rented" as const, harvestMonth: "November", image: cropCloseups.oranges[1], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Clementine", treeNumber: "TNG-001", qrCode: "RENT-TNG-001-SC", estimatedYield: "40 kg", age: "8 years", farmPrice: 340.00, serviceFee: 60.00, shippingEstimate: 100.00, pricePerSeason: 560.00, depositAmount: 140.00, status: "rented" as const, harvestMonth: "December", image: cropCloseups.oranges[2], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Satsuma Mandarin", treeNumber: "TNG-002", qrCode: "RENT-TNG-002-SC", estimatedYield: "35 kg", age: "6 years", farmPrice: 340.00, serviceFee: 60.00, shippingEstimate: 100.00, pricePerSeason: 560.00, depositAmount: 140.00, status: "rented" as const, harvestMonth: "November", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Dancy Tangerine", treeNumber: "TNG-003", qrCode: "RENT-TNG-003-SC", estimatedYield: "30 kg", age: "5 years", farmPrice: 340.00, serviceFee: 60.00, shippingEstimate: 100.00, pricePerSeason: 560.00, depositAmount: 140.00, status: "available" as const, harvestMonth: "December", image: cropCloseups.oranges[2], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Blood Orange", treeNumber: "ORG-015", qrCode: "RENT-ORG-015-SC", estimatedYield: "15 kg", age: "2 years", farmPrice: 300.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 480.00, depositAmount: 120.00, status: "available" as const, harvestMonth: "February", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },

    // --- Alpine Meadow: 8 trees (berry bushes) ---
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Highbush Blueberry", treeNumber: "BLU-001", qrCode: "RENT-BLU-001-AM", estimatedYield: "5 kg", age: "5 years", farmPrice: 280.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 490.00, depositAmount: 125.00, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[0], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Highbush Blueberry", treeNumber: "BLU-002", qrCode: "RENT-BLU-002-AM", estimatedYield: "4 kg", age: "4 years", farmPrice: 280.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 490.00, depositAmount: 125.00, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[0], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Lowbush Blueberry", treeNumber: "BLU-003", qrCode: "RENT-BLU-003-AM", estimatedYield: "3 kg", age: "6 years", farmPrice: 280.00, serviceFee: 50.00, shippingEstimate: 80.00, pricePerSeason: 490.00, depositAmount: 125.00, status: "available" as const, harvestMonth: "August", image: cropCloseups.berries[0], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Heritage Raspberry", treeNumber: "RSP-001", qrCode: "RENT-RSP-001-AM", estimatedYield: "3 kg", age: "3 years", farmPrice: 220.00, serviceFee: 40.00, shippingEstimate: 70.00, pricePerSeason: 390.00, depositAmount: 100.00, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[1], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Golden Raspberry", treeNumber: "RSP-002", qrCode: "RENT-RSP-002-AM", estimatedYield: "3 kg", age: "3 years", farmPrice: 220.00, serviceFee: 40.00, shippingEstimate: 70.00, pricePerSeason: 390.00, depositAmount: 100.00, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[1], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Autumn Bliss Raspberry", treeNumber: "RSP-003", qrCode: "RENT-RSP-003-AM", estimatedYield: "2 kg", age: "2 years", farmPrice: 220.00, serviceFee: 40.00, shippingEstimate: 70.00, pricePerSeason: 390.00, depositAmount: 100.00, status: "available" as const, harvestMonth: "September", image: cropCloseups.berries[1], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Invicta Gooseberry", treeNumber: "GSB-001", qrCode: "RENT-GSB-001-AM", estimatedYield: "4 kg", age: "4 years", farmPrice: 220.00, serviceFee: 40.00, shippingEstimate: 70.00, pricePerSeason: 390.00, depositAmount: 100.00, status: "rented" as const, harvestMonth: "June", image: cropCloseups.berries[2], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Hinnomaki Red Gooseberry", treeNumber: "GSB-002", qrCode: "RENT-GSB-002-AM", estimatedYield: "3 kg", age: "3 years", farmPrice: 220.00, serviceFee: 40.00, shippingEstimate: 70.00, pricePerSeason: 390.00, depositAmount: 100.00, status: "available" as const, harvestMonth: "June", image: cropCloseups.berries[2], createdAt: fmt(subDays(now, 180)) },
  ]

  await db.insert(trees).values(treesData)

  // =========================================================================
  // RESERVATIONS (28 total, full status distribution)
  // Schema: id, userId, plotId, treeId, type, status, depositPaid,
  //         remainingAmount, totalAmount, adjustedAmount, creditAmount,
  //         seasonStart, seasonEnd, cancelledAt, cancellationReason,
  //         notes, createdAt
  // =========================================================================

  let resIdx = 0

  const reservationsData = [
    // Green Valley reservations
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[0], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 120.00, remainingAmount: 330.00, totalAmount: 450.00, seasonStart: fmtDate(subDays(now, 45)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 50)) },
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[2], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 60.00, remainingAmount: 140.00, totalAmount: 200.00, seasonStart: fmtDate(subDays(now, 30)), seasonEnd: fmtDate(addMonths(now, 6)), createdAt: fmt(subDays(now, 35)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[5], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 200.00, remainingAmount: 600.00, totalAmount: 800.00, seasonStart: fmtDate(subDays(now, 60)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 65)) },
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[4], treeId: null, type: "plot" as const, status: "delivered" as const, depositPaid: 90.00, remainingAmount: 0, totalAmount: 320.00, seasonStart: fmtDate(subDays(now, 120)), seasonEnd: fmtDate(subDays(now, 10)), createdAt: fmt(subDays(now, 125)) },

    // Henderson reservations
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[8], treeId: treeIds[0], type: "tree" as const, status: "growing" as const, depositPaid: 150.00, remainingAmount: 450.00, totalAmount: 600.00, seasonStart: fmtDate(subDays(now, 90)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 95)) },
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[8], treeId: treeIds[1], type: "tree" as const, status: "confirmed" as const, depositPaid: 150.00, remainingAmount: 450.00, totalAmount: 600.00, seasonStart: fmtDate(subDays(now, 85)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 90)) },
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[8], treeId: treeIds[3], type: "tree" as const, status: "harvested" as const, depositPaid: 150.00, remainingAmount: 0, totalAmount: 600.00, seasonStart: fmtDate(subDays(now, 150)), seasonEnd: fmtDate(subDays(now, 20)), createdAt: fmt(subDays(now, 155)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[9], treeId: treeIds[4], type: "tree" as const, status: "growing" as const, depositPaid: 130.00, remainingAmount: 370.00, totalAmount: 500.00, seasonStart: fmtDate(subDays(now, 80)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 85)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[9], treeId: treeIds[6], type: "tree" as const, status: "confirmed" as const, depositPaid: 130.00, remainingAmount: 370.00, totalAmount: 500.00, seasonStart: fmtDate(addDays(now, 10)), seasonEnd: fmtDate(addMonths(now, 6)), createdAt: fmt(subDays(now, 5)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[11], treeId: null, type: "plot" as const, status: "completed" as const, depositPaid: 350.00, remainingAmount: 0, totalAmount: 1400.00, seasonStart: fmtDate(subDays(now, 200)), seasonEnd: fmtDate(subDays(now, 50)), createdAt: fmt(subDays(now, 205)) },
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[11], treeId: treeIds[9], type: "tree" as const, status: "shipped" as const, depositPaid: 120.00, remainingAmount: 0, totalAmount: 480.00, seasonStart: fmtDate(subDays(now, 140)), seasonEnd: fmtDate(subDays(now, 15)), createdAt: fmt(subDays(now, 145)) },

    // Santos Citrus reservations
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[14], treeId: treeIds[10], type: "tree" as const, status: "confirmed" as const, depositPaid: 180.00, remainingAmount: 570.00, totalAmount: 750.00, seasonStart: fmtDate(subDays(now, 100)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 105)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[14], treeId: treeIds[11], type: "tree" as const, status: "growing" as const, depositPaid: 180.00, remainingAmount: 570.00, totalAmount: 750.00, seasonStart: fmtDate(subDays(now, 95)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 100)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[14], treeId: treeIds[13], type: "tree" as const, status: "harvested" as const, depositPaid: 180.00, remainingAmount: 0, totalAmount: 750.00, seasonStart: fmtDate(subDays(now, 160)), seasonEnd: fmtDate(subDays(now, 10)), createdAt: fmt(subDays(now, 165)) },
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[16], treeId: treeIds[16], type: "tree" as const, status: "confirmed" as const, depositPaid: 140.00, remainingAmount: 420.00, totalAmount: 560.00, seasonStart: fmtDate(subDays(now, 50)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 55)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[16], treeId: treeIds[17], type: "tree" as const, status: "pending" as const, depositPaid: 140.00, remainingAmount: 420.00, totalAmount: 560.00, seasonStart: fmtDate(addDays(now, 5)), seasonEnd: fmtDate(addMonths(now, 6)), createdAt: fmt(subDays(now, 2)) },
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[15], treeId: treeIds[15], type: "tree" as const, status: "delivered" as const, depositPaid: 160.00, remainingAmount: 0, totalAmount: 640.00, seasonStart: fmtDate(subDays(now, 180)), seasonEnd: fmtDate(subDays(now, 30)), createdAt: fmt(subDays(now, 185)) },

    // Sakura Fields reservations
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[20], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 400.00, remainingAmount: 1400.00, totalAmount: 1800.00, seasonStart: fmtDate(subDays(now, 70)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 75)) },
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[22], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 150.00, remainingAmount: 400.00, totalAmount: 550.00, seasonStart: fmtDate(subDays(now, 40)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 45)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[25], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 110.00, remainingAmount: 310.00, totalAmount: 420.00, seasonStart: fmtDate(subDays(now, 35)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 40)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[24], treeId: null, type: "plot" as const, status: "completed" as const, depositPaid: 100.00, remainingAmount: 0, totalAmount: 380.00, seasonStart: fmtDate(subDays(now, 180)), seasonEnd: fmtDate(subDays(now, 40)), createdAt: fmt(subDays(now, 185)) },

    // Sunny Acres reservations
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[26], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 100.00, remainingAmount: 280.00, totalAmount: 380.00, seasonStart: fmtDate(subDays(now, 55)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 60)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[28], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 120.00, remainingAmount: 300.00, totalAmount: 420.00, seasonStart: fmtDate(subDays(now, 30)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 35)) },
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[29], treeId: null, type: "plot" as const, status: "cancelled" as const, depositPaid: 90.00, remainingAmount: 250.00, totalAmount: 340.00, cancelledAt: fmt(subDays(now, 50)), cancellationReason: "Personal reasons", seasonStart: fmtDate(subDays(now, 60)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 65)) },

    // Alpine Meadow reservations
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[30], treeId: treeIds[20], type: "tree" as const, status: "confirmed" as const, depositPaid: 125.00, remainingAmount: 365.00, totalAmount: 490.00, seasonStart: fmtDate(subDays(now, 20)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 25)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[30], treeId: treeIds[21], type: "tree" as const, status: "growing" as const, depositPaid: 125.00, remainingAmount: 365.00, totalAmount: 490.00, seasonStart: fmtDate(subDays(now, 18)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 23)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[31], treeId: treeIds[23], type: "tree" as const, status: "confirmed" as const, depositPaid: 100.00, remainingAmount: 290.00, totalAmount: 390.00, seasonStart: fmtDate(subDays(now, 15)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 20)) },
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[34], treeId: treeIds[26], type: "tree" as const, status: "shipped" as const, depositPaid: 100.00, remainingAmount: 0, totalAmount: 390.00, seasonStart: fmtDate(subDays(now, 160)), seasonEnd: fmtDate(subDays(now, 5)), createdAt: fmt(subDays(now, 165)) },
  ]

  await db.insert(reservations).values(reservationsData)

  // =========================================================================
  // CROP UPDATES (90 total, 3-8 per active reservation)
  // Schema: id, reservationId, type, status, title, notes, photos,
  //         growthPercentage, createdAt
  // =========================================================================

  let cuIdx = 0

  const growthTitles = [
    { title: "Seeds planted", pct: 5, stageIdx: 0 },
    { title: "Germination spotted", pct: 10, stageIdx: 0 },
    { title: "First sprouts emerging", pct: 15, stageIdx: 1 },
    { title: "Seedlings established", pct: 20, stageIdx: 1 },
    { title: "Strong root development", pct: 30, stageIdx: 1 },
    { title: "Leaves unfurling nicely", pct: 35, stageIdx: 2 },
    { title: "Vegetative growth on track", pct: 40, stageIdx: 2 },
    { title: "First flowers appearing", pct: 50, stageIdx: 2 },
    { title: "Pollination underway", pct: 55, stageIdx: 2 },
    { title: "Fruit set beginning", pct: 60, stageIdx: 3 },
    { title: "Fruits developing well", pct: 70, stageIdx: 4 },
    { title: "Colour change starting", pct: 75, stageIdx: 4 },
    { title: "Ripening beautifully", pct: 85, stageIdx: 4 },
    { title: "Nearly harvest-ready", pct: 90, stageIdx: 5 },
    { title: "Harvest complete!", pct: 100, stageIdx: 5 },
  ]

  const updateNotes = [
    "The soil conditions are looking excellent after last week's rain. Moisture levels are ideal.",
    "Applied a fresh layer of organic mulch around the base to conserve moisture.",
    "Companion planting with marigolds is keeping aphids at bay naturally.",
    "Drip irrigation system adjusted for the warmer weather ahead.",
    "Hand-weeded the entire plot this morning. Looking pristine.",
    "Bees are visiting in great numbers \u2014 pollination looks very promising.",
    "Added fish emulsion fertiliser for a nutrient boost during this growth stage.",
    "Morning mist created a beautiful scene. Plants are thriving in this microclimate.",
    "Pruned some lower branches to improve airflow and reduce disease risk.",
    "Cover crop between rows is doing its job \u2014 soil stays moist and cool.",
    "Spotted a family of ladybugs \u2014 natural pest control at work.",
    "Fruit is sizing up nicely. Expecting a generous yield this season.",
    "Thinned some clusters to direct energy into fewer, larger fruits.",
    "Brix reading (sugar content) is climbing. Flavour development on track.",
    "Final quality check before harvest \u2014 everything looks outstanding.",
  ]

  // Generate updates for the first 18 reservations (active ones)
  const activeReservationIndices = [0, 1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 17, 18, 19, 21, 22, 24, 25, 26, 27]

  const cropUpdatesData: any[] = []

  for (const rIdx of activeReservationIndices) {
    if (cuIdx >= 90) break
    const res = reservationsData[rIdx]
    const numUpdates = 3 + Math.floor(Math.random() * 6) // 3-8 updates
    const resStart = new Date(res.seasonStart)

    for (let u = 0; u < numUpdates && cuIdx < 90; u++) {
      const step = growthTitles[Math.min(u * 2, growthTitles.length - 1)]
      const updateDate = addDays(resStart, 7 + u * 10)
      if (updateDate > now) break

      cropUpdatesData.push({
        id: cropUpdateIds[cuIdx++],
        reservationId: res.id,
        type: "update" as const,
        status: step.title,
        title: step.title,
        notes: updateNotes[u % updateNotes.length],
        photos: JSON.stringify([growthStages[step.stageIdx]]),
        growthPercentage: step.pct,
        createdAt: fmt(updateDate),
      })
    }
  }

  // Fill remaining slots to reach 90 if needed
  const remainingUpdates = 90 - cropUpdatesData.length
  for (let i = 0; i < remainingUpdates; i++) {
    const rIdx = activeReservationIndices[i % activeReservationIndices.length]
    const res = reservationsData[rIdx]
    const step = growthTitles[Math.min(i + 5, growthTitles.length - 1)]
    cropUpdatesData.push({
      id: cropUpdateIds[cuIdx++],
      reservationId: res.id,
      type: "update" as const,
      status: step.title,
      title: step.title,
      notes: updateNotes[(i + 5) % updateNotes.length],
      photos: JSON.stringify([growthStages[step.stageIdx % growthStages.length]]),
      growthPercentage: step.pct,
      createdAt: fmt(subDays(now, 3 + i * 2)),
    })
  }

  await db.insert(cropUpdates).values(cropUpdatesData)

  // =========================================================================
  // HARVESTS (10 total, for harvested/shipped/delivered/completed reservations)
  // Schema: id, reservationId, yieldAmount, quality, harvestDate, shipDate,
  //         notes, photos, createdAt
  // =========================================================================

  const harvestsData = [
    {
      id: harvestIds[0],
      reservationId: reservationIds[3],
      yieldAmount: "18.5 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 12)),
      notes: "Excellent yield of brinjal and green chillies. Deep purple colour and firm texture.",
      photos: JSON.stringify([produceShots[0]]),
      createdAt: fmt(subDays(now, 12)),
    },
    {
      id: harvestIds[1],
      reservationId: reservationIds[6],
      yieldAmount: "45.0 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 22)),
      notes: "Honeycrisp apples at peak ripeness. Exceptional crunch and sweetness.",
      photos: JSON.stringify([cropCloseups.apples[0]]),
      createdAt: fmt(subDays(now, 22)),
    },
    {
      id: harvestIds[2],
      reservationId: reservationIds[9],
      yieldAmount: "120.0 kg",
      quality: "standard" as const,
      harvestDate: fmtDate(subDays(now, 55)),
      notes: "Full cider apple harvest. Kingston Black performed exceptionally this year.",
      photos: JSON.stringify([produceShots[2]]),
      createdAt: fmt(subDays(now, 55)),
    },
    {
      id: harvestIds[3],
      reservationId: reservationIds[10],
      yieldAmount: "28.0 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 18)),
      notes: "Stella cherries \u2014 late season but fantastic flavour concentration.",
      photos: JSON.stringify([cropCloseups.apples[2]]),
      createdAt: fmt(subDays(now, 18)),
    },
    {
      id: harvestIds[4],
      reservationId: reservationIds[13],
      yieldAmount: "55.0 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 14)),
      notes: "Cara Cara oranges with beautiful pink flesh. Brix reading 14.2 \u2014 superb sweetness.",
      photos: JSON.stringify([cropCloseups.oranges[0]]),
      createdAt: fmt(subDays(now, 14)),
    },
    {
      id: harvestIds[5],
      reservationId: reservationIds[16],
      yieldAmount: "32.0 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 35)),
      notes: "Meyer lemons \u2014 thin-skinned and incredibly fragrant. Perfect for preserving.",
      photos: JSON.stringify([cropCloseups.oranges[1]]),
      createdAt: fmt(subDays(now, 35)),
    },
    {
      id: harvestIds[6],
      reservationId: reservationIds[20],
      yieldAmount: "15.0 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 45)),
      notes: "Japanese specialty greens harvested at baby-leaf stage. Peak freshness.",
      photos: JSON.stringify([cropCloseups.vegetables[0]]),
      createdAt: fmt(subDays(now, 45)),
    },
    {
      id: harvestIds[7],
      reservationId: reservationIds[24],
      yieldAmount: "22.0 kg",
      quality: "mixed" as const,
      harvestDate: fmtDate(subDays(now, 28)),
      notes: "Black-eyed peas dried on the vine. Some pest damage on outer rows but good overall.",
      photos: JSON.stringify([produceShots[3]]),
      createdAt: fmt(subDays(now, 28)),
    },
    {
      id: harvestIds[8],
      reservationId: reservationIds[25],
      yieldAmount: "8.5 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 8)),
      notes: "Highbush blueberries \u2014 fat, dusky, and bursting with juice. Peak Alpine season.",
      photos: JSON.stringify([cropCloseups.berries[0]]),
      createdAt: fmt(subDays(now, 8)),
    },
    {
      id: harvestIds[9],
      reservationId: reservationIds[27],
      yieldAmount: "6.0 kg",
      quality: "premium" as const,
      harvestDate: fmtDate(subDays(now, 10)),
      notes: "Gooseberry harvest \u2014 tart and perfect for jams and pies.",
      photos: JSON.stringify([cropCloseups.berries[2]]),
      createdAt: fmt(subDays(now, 10)),
    },
  ]

  await db.insert(harvests).values(harvestsData)

  // =========================================================================
  // SHIPMENTS (8 total, full status spread)
  // Schema: id, harvestId, reservationId, trackingNumber, carrier, status,
  //         estimatedDelivery, actualDelivery, shippingCost, weight, address,
  //         issueReported, issueDescription, createdAt
  // =========================================================================

  const shipmentsData = [
    {
      id: shipmentIds[0],
      reservationId: reservationIds[3],
      harvestId: harvestIds[0],
      status: "delivered" as const,
      carrier: "India Post Speed Post",
      trackingNumber: "EE123456789IN",
      estimatedDelivery: fmtDate(subDays(now, 5)),
      actualDelivery: fmtDate(subDays(now, 6)),
      shippingCost: 15.00,
      weight: "18.5 kg",
      address: "42 Koregaon Park, Pune 411001, India",
      createdAt: fmt(subDays(now, 10)),
    },
    {
      id: shipmentIds[1],
      reservationId: reservationIds[6],
      harvestId: harvestIds[1],
      status: "in_transit" as const,
      carrier: "FedEx Ground",
      trackingNumber: "7961 0512 3456",
      estimatedDelivery: fmtDate(addDays(now, 2)),
      shippingCost: 25.00,
      weight: "45.0 kg",
      address: "88 Park Avenue, New York, NY 10016",
      createdAt: fmt(subDays(now, 3)),
    },
    {
      id: shipmentIds[2],
      reservationId: reservationIds[10],
      harvestId: harvestIds[3],
      status: "in_transit" as const,
      carrier: "UPS",
      trackingNumber: "1Z999AA10123456784",
      estimatedDelivery: fmtDate(addDays(now, 3)),
      shippingCost: 22.00,
      weight: "28.0 kg",
      address: "155 W 68th St, New York, NY 10023",
      createdAt: fmt(subDays(now, 2)),
    },
    {
      id: shipmentIds[3],
      reservationId: reservationIds[13],
      harvestId: harvestIds[4],
      status: "preparing" as const,
      carrier: "CTT Expresso",
      trackingNumber: "CP123456789PT",
      estimatedDelivery: fmtDate(addDays(now, 7)),
      shippingCost: 30.00,
      weight: "55.0 kg",
      address: "Rua Augusta 274, 1100-053 Lisboa, Portugal",
      createdAt: fmt(subDays(now, 1)),
    },
    {
      id: shipmentIds[4],
      reservationId: reservationIds[16],
      harvestId: harvestIds[5],
      status: "delivered" as const,
      carrier: "DHL Express",
      trackingNumber: "1234567890",
      estimatedDelivery: fmtDate(subDays(now, 28)),
      actualDelivery: fmtDate(subDays(now, 29)),
      shippingCost: 35.00,
      weight: "32.0 kg",
      address: "15 Kensington High St, London W8 5NP, UK",
      createdAt: fmt(subDays(now, 32)),
    },
    {
      id: shipmentIds[5],
      reservationId: reservationIds[9],
      harvestId: harvestIds[2],
      status: "delivered" as const,
      carrier: "USPS Priority Mail",
      trackingNumber: "9400111899223100001234",
      estimatedDelivery: fmtDate(subDays(now, 45)),
      actualDelivery: fmtDate(subDays(now, 46)),
      shippingCost: 40.00,
      weight: "120.0 kg",
      address: "78 Maple Drive, Rhinebeck, NY 12572",
      createdAt: fmt(subDays(now, 50)),
    },
    {
      id: shipmentIds[6],
      reservationId: reservationIds[27],
      harvestId: harvestIds[9],
      status: "in_transit" as const,
      carrier: "Swiss Post",
      trackingNumber: "RR123456789CH",
      estimatedDelivery: fmtDate(addDays(now, 4)),
      shippingCost: 18.00,
      weight: "6.0 kg",
      address: "Bahnhofstrasse 25, 8001 Zurich, Switzerland",
      createdAt: fmt(subDays(now, 1)),
    },
    {
      id: shipmentIds[7],
      reservationId: reservationIds[25],
      harvestId: harvestIds[8],
      status: "preparing" as const,
      carrier: "Swiss Post",
      trackingNumber: null,
      estimatedDelivery: fmtDate(addDays(now, 10)),
      shippingCost: 18.00,
      weight: "8.5 kg",
      address: "Via Nassa 15, 6900 Lugano, Switzerland",
      createdAt: fmt(subDays(now, 1)),
    },
  ]

  await db.insert(shipments).values(shipmentsData)

  // =========================================================================
  // REVIEWS (35 total, 5-8 per farm, mostly 4-5 stars)
  // Schema: id, farmId, userId, rating, deliveryRating, qualityRating,
  //         freshnessRating, comment, createdAt
  // =========================================================================

  const reviewsData = [
    // --- Green Valley (7 reviews) ---
    { id: reviewIds[0], userId: consumerIds[0], farmId: farmIds[0], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The heirloom tomatoes from my plot were unlike anything from the store. Rich, complex flavour with that perfect balance of sweet and acid. The farm team sent photos every week \u2014 it was like watching my own garden grow from 5,000 miles away.", createdAt: fmt(subDays(now, 30)) },
    { id: reviewIds[1], userId: consumerIds[1], farmId: farmIds[0], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Fresh basil and lemongrass arriving at my door, grown in soil I chose. Rohan and his team are incredibly knowledgeable and responsive. The weekly crop updates with photos made me feel genuinely connected to the land.", createdAt: fmt(subDays(now, 25)) },
    { id: reviewIds[2], userId: consumerIds[3], farmId: farmIds[0], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 5, comment: "The Alphonso mangoes were spectacular \u2014 fragrant and buttery smooth. Only 4 stars because shipping took a bit longer than expected, but the quality more than made up for it.", createdAt: fmt(subDays(now, 20)) },
    { id: reviewIds[3], userId: consumerIds[4], farmId: farmIds[0], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Every vegetable from my plot tasted alive \u2014 the kind of flavour that reminds you what food is supposed to be. The brinjal was particularly outstanding, glossy and firm.", createdAt: fmt(subDays(now, 15)) },
    { id: reviewIds[4], userId: consumerIds[5], farmId: farmIds[0], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 5, comment: "Renting a plot at Green Valley was educational and delicious. I learned about companion planting and got a freezer full of amazing produce. Will definitely renew next season.", createdAt: fmt(subDays(now, 12)) },
    { id: reviewIds[5], userId: consumerIds[6], farmId: farmIds[0], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The transparency is what sets Green Valley apart. I could see exactly how my food was grown, what inputs were used, and track every stage from seed to harvest.", createdAt: fmt(subDays(now, 8)) },
    { id: reviewIds[6], userId: consumerIds[2], farmId: farmIds[0], rating: 4, deliveryRating: 4, qualityRating: 5, freshnessRating: 4, comment: "As someone who cares deeply about sustainability, seeing the regenerative practices in action through the crop updates was genuinely inspiring. The produce quality reflected the care put in.", createdAt: fmt(subDays(now, 5)) },

    // --- Henderson Orchard (7 reviews) ---
    { id: reviewIds[7], userId: consumerIds[0], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Adopting tree APL-001 has been the highlight of my year. The apples arrived in a beautiful wooden crate, each one hand-picked and perfect. The QR code on my tree lets me check on it anytime. Pure magic.", createdAt: fmt(subDays(now, 28)) },
    { id: reviewIds[8], userId: consumerIds[1], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Cox Orange Pippin is a variety I haven't tasted since childhood. Margaret and her family clearly pour their hearts into this orchard. The flavour is extraordinary \u2014 aromatic, complex, nothing like supermarket fruit.", createdAt: fmt(subDays(now, 22)) },
    { id: reviewIds[9], userId: consumerIds[2], farmId: farmIds[1], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 5, comment: "Visited during harvest season and the Hudson Valley scenery was breathtaking. My Honeycrisp tree produced about 45 kg of gorgeous apples. A few had minor cosmetic blemishes but the taste was flawless.", createdAt: fmt(subDays(now, 18)) },
    { id: reviewIds[10], userId: consumerIds[3], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Rented the cider block and the Hendersons even helped me press some of the apples on-site. The Kingston Black juice was the most complex thing I have ever tasted. Already booked for next year.", createdAt: fmt(subDays(now, 14)) },
    { id: reviewIds[11], userId: consumerIds[5], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Bartlett pears ripened slowly and the farm team sent detailed updates with brix readings. When they arrived, they were possibly the best pears I have ever eaten. Buttery, sweet, dripping with juice.", createdAt: fmt(subDays(now, 10)) },
    { id: reviewIds[12], userId: consumerIds[6], farmId: farmIds[1], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 5, comment: "The Comice pear tree is doing well. Updates were consistent and photos were gorgeous. Delivery was a day late but the fruit condition was perfect \u2014 clearly well-packed.", createdAt: fmt(subDays(now, 6)) },
    { id: reviewIds[13], userId: consumerIds[4], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Rich, dark, intensely sweet cherries that arrived cool and firm. The tree adoption model makes me feel invested in the orchard's success. Already eyeing the Rainier for next season.", createdAt: fmt(subDays(now, 3)) },

    // --- Santos Citrus (6 reviews) ---
    { id: reviewIds[14], userId: consumerIds[2], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Navel oranges from my adopted tree were a revelation. So sweet I thought there must be added sugar \u2014 but no, just the Algarve sun doing its work. Carlos runs a phenomenal operation.", createdAt: fmt(subDays(now, 26)) },
    { id: reviewIds[15], userId: consumerIds[3], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The slow-ripening approach really pays off. These oranges have layers of flavour \u2014 sweet, tart, floral, all at once. The biodynamic certification shows in the fruit's vitality.", createdAt: fmt(subDays(now, 20)) },
    { id: reviewIds[16], userId: consumerIds[5], farmId: farmIds[2], rating: 4, deliveryRating: 4, qualityRating: 5, freshnessRating: 4, comment: "The pink flesh and complex flavour were everything promised. Lost one star only because I wish the season were longer \u2014 I want these year-round! Fantastic farm-to-door experience.", createdAt: fmt(subDays(now, 16)) },
    { id: reviewIds[17], userId: consumerIds[0], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Easy-peel, seedless, incredibly juicy. I sent a box to my parents and they called within an hour asking how to get their own tree. That says everything.", createdAt: fmt(subDays(now, 11)) },
    { id: reviewIds[18], userId: consumerIds[1], farmId: farmIds[2], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 5, comment: "Thin-skinned, fragrant, and so versatile. I have made preserved lemons, lemon curd, and countless dishes. The tree adoption feels like having a permanent sous-chef in Portugal.", createdAt: fmt(subDays(now, 7)) },
    { id: reviewIds[19], userId: consumerIds[6], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The grove is stunning and the citrus is world-class. Tracking my Satsuma tree via QR code from Zurich felt futuristic and fun. The fruit arrived immaculately packed.", createdAt: fmt(subDays(now, 4)) },

    // --- Sakura Fields (5 reviews) ---
    { id: reviewIds[20], userId: consumerIds[2], farmId: farmIds[3], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "This is the rice you dream about. Each grain is pearlescent and slightly sticky with a subtle sweetness. The aigamo duck farming method is beautiful \u2014 sustainable and effective. Worth every yen.", createdAt: fmt(subDays(now, 24)) },
    { id: reviewIds[21], userId: consumerIds[4], farmId: farmIds[3], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Popped them out of the pod still warm from blanching and nearly cried. So sweet, so fresh, with that bright green colour you only get from just-picked beans. A transformative snack.", createdAt: fmt(subDays(now, 19)) },
    { id: reviewIds[22], userId: consumerIds[5], farmId: farmIds[3], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 4, comment: "The Beniharuka sweet potatoes were creamy, caramel-like, and incredibly dense. The updates showing the mounding technique were educational too. Shipping to my area took a bit longer.", createdAt: fmt(subDays(now, 13)) },
    { id: reviewIds[23], userId: consumerIds[6], farmId: farmIds[3], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Mizuna and tatsoi I had never cooked with before, and now I cannot imagine my kitchen without them. Delicate, peppery, and so fresh. The growing guide that came with them was a lovely touch.", createdAt: fmt(subDays(now, 9)) },
    { id: reviewIds[24], userId: consumerIds[3], farmId: farmIds[3], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 4, comment: "The duck-rice integration is fascinating and the weekly videos of the ducks patrolling the paddies were delightful. Rice quality is premium. Would love an option for smaller quantities.", createdAt: fmt(subDays(now, 2)) },

    // --- Sunny Acres (5 reviews) ---
    { id: reviewIds[25], userId: consumerIds[1], farmId: farmIds[4], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The heirloom tomato row delivered jaw-dropping Cherokee Purples and Green Zebras. But beyond the produce, it is the community aspect that shines \u2014 neighbours sharing tips, recipes, and surplus.", createdAt: fmt(subDays(now, 23)) },
    { id: reviewIds[26], userId: consumerIds[3], farmId: farmIds[4], rating: 4, deliveryRating: 3, qualityRating: 4, freshnessRating: 4, comment: "The sunflower and okra combination was genius \u2014 beautiful to look at, delicious to eat. The okra was tender and the sunflower seeds were a bonus. Some deliveries were delayed by weather.", createdAt: fmt(subDays(now, 17)) },
    { id: reviewIds[27], userId: consumerIds[0], farmId: farmIds[4], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 4, comment: "Good quality produce and transparent farming practices. The bee certification gives me confidence. The hot pepper variety was a highlight \u2014 ghost peppers that actually had flavour, not just heat.", createdAt: fmt(subDays(now, 12)) },
    { id: reviewIds[28], userId: consumerIds[4], farmId: farmIds[4], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Growing up in the South, black-eyed peas mean home. These were plump, earthy, and cooked up beautifully. The nitrogen-fixing rotation is smart farming. Margaret is doing incredible work.", createdAt: fmt(subDays(now, 8)) },
    { id: reviewIds[29], userId: consumerIds[6], farmId: farmIds[4], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The herb and pollinator border is such a thoughtful design. My basil and oregano arrived fragrant and vibrant. Knowing they supported local bee populations made every meal feel meaningful.", createdAt: fmt(subDays(now, 3)) },

    // --- Alpine Meadow (5 reviews) ---
    { id: reviewIds[30], userId: consumerIds[4], farmId: farmIds[5], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Altitude makes all the difference. These blueberries were the fattest, juiciest, most intensely flavoured I have ever eaten. They arrived in a gorgeous wooden punnet with the farm's stamp. Perfection.", createdAt: fmt(subDays(now, 21)) },
    { id: reviewIds[31], userId: consumerIds[6], farmId: farmIds[5], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Everything about Alpine Meadow is meticulous \u2014 from the numbered bushes to the perfectly timed harvest updates. But the berries themselves taste wild and untamed. Best of both worlds.", createdAt: fmt(subDays(now, 15)) },
    { id: reviewIds[32], userId: consumerIds[5], farmId: farmIds[5], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 4, comment: "Deep red, fragrant, and delicate. These are the kind of raspberries that collapse on your tongue. They do not travel well so I appreciated the careful insulated packaging. A few crushed but forgivable.", createdAt: fmt(subDays(now, 10)) },
    { id: reviewIds[33], userId: consumerIds[2], farmId: farmIds[5], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Received a gorgeous batch of green and red gooseberries and made the best jam of my life. The tartness was perfect for preserving. The recipe card included was a thoughtful bonus.", createdAt: fmt(subDays(now, 6)) },
    { id: reviewIds[34], userId: consumerIds[3], farmId: farmIds[5], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 4, comment: "The Bernese Oberland setting is spectacular and the berries match the scenery. Wild strawberries were tiny but explosively flavourful. Would love to see a mixed berry subscription option.", createdAt: fmt(subDays(now, 1)) },
  ]

  await db.insert(reviews).values(reviewsData)

  // =========================================================================
  // PRODUCTS (22 total, 3-5 per farm, surplus produce marketplace)
  // Schema: id, farmId, farmerId, name, description, category, unit,
  //         pricePerUnit, serviceFee, shippingEstimate, totalPrice,
  //         availableQuantity, isOrganic, harvestDate, bestBefore,
  //         image, status, createdAt
  // =========================================================================

  const productsData = [
    // Green Valley (4 products)
    { id: productIds[0], farmId: farmIds[0], farmerId: farmerIds[0], name: "Organic Heirloom Tomato Mix", description: "A vibrant 2kg box of mixed heirloom tomatoes \u2014 Cherokee Purple, Brandywine, Green Zebra, and Black Krim. Sun-ripened on the vine.", category: "vegetables", pricePerUnit: 12.00, serviceFee: 2.00, shippingEstimate: 5.00, totalPrice: 19.00, unit: "kg", availableQuantity: 50, isOrganic: true, harvestDate: fmtDate(subDays(now, 3)), image: cropCloseups.tomatoes[0], status: "available" as const, createdAt: fmt(subDays(now, 60)) },
    { id: productIds[1], farmId: farmIds[0], farmerId: farmerIds[0], name: "Fresh Herb Bundle", description: "A generous bunch of hand-picked basil, cilantro, mint, and lemongrass. Fragrant and just-harvested.", category: "herbs", pricePerUnit: 5.50, serviceFee: 1.00, shippingEstimate: 3.00, totalPrice: 9.50, unit: "bundle", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.herbs[0], status: "available" as const, createdAt: fmt(subDays(now, 55)) },
    { id: productIds[2], farmId: farmIds[0], farmerId: farmerIds[0], name: "Alphonso Mango Box (6 pcs)", description: "Six premium Alphonso mangoes, hand-selected at peak ripeness. The king of mangoes from Konkan.", category: "fruit", pricePerUnit: 28.00, serviceFee: 4.00, shippingEstimate: 8.00, totalPrice: 40.00, unit: "box", availableQuantity: 20, isOrganic: true, harvestDate: fmtDate(subDays(now, 2)), image: cropCloseups.mango[0], status: "available" as const, createdAt: fmt(subDays(now, 40)) },
    { id: productIds[3], farmId: farmIds[0], farmerId: farmerIds[0], name: "Mixed Organic Vegetable Box", description: "A seasonal surprise box with 5kg of mixed organic vegetables. Contents vary weekly based on harvest.", category: "vegetables", pricePerUnit: 22.00, serviceFee: 3.00, shippingEstimate: 6.00, totalPrice: 31.00, unit: "box", availableQuantity: 40, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.vegetables[0], status: "available" as const, createdAt: fmt(subDays(now, 30)) },

    // Henderson Orchard (4 products)
    { id: productIds[4], farmId: farmIds[1], farmerId: farmerIds[1], name: "Heritage Apple Sampler", description: "A 3kg box featuring 6 heritage varieties: Gravenstein, Cox, Northern Spy, Honeycrisp, Fuji, and Braeburn.", category: "fruit", pricePerUnit: 18.00, serviceFee: 3.00, shippingEstimate: 5.00, totalPrice: 26.00, unit: "box", availableQuantity: 35, isOrganic: true, harvestDate: fmtDate(subDays(now, 5)), image: cropCloseups.apples[0], status: "available" as const, createdAt: fmt(subDays(now, 50)) },
    { id: productIds[5], farmId: farmIds[1], farmerId: farmerIds[1], name: "Fresh-Pressed Apple Cider (1L)", description: "Unfiltered, unpasteurised apple cider pressed from our Kingston Black and Dabinett varieties. Complex and tannic.", category: "beverages", pricePerUnit: 14.00, serviceFee: 2.00, shippingEstimate: 4.00, totalPrice: 20.00, unit: "bottle", availableQuantity: 25, isOrganic: true, harvestDate: fmtDate(subDays(now, 7)), image: produceShots[2], status: "available" as const, createdAt: fmt(subDays(now, 45)) },
    { id: productIds[6], farmId: farmIds[1], farmerId: farmerIds[1], name: "Bartlett Pear Box (3kg)", description: "Ripe Bartlett pears, buttery and sweet. Perfect for eating fresh, baking, or making preserves.", category: "fruit", pricePerUnit: 16.00, serviceFee: 2.50, shippingEstimate: 5.00, totalPrice: 23.50, unit: "box", availableQuantity: 20, isOrganic: true, harvestDate: fmtDate(subDays(now, 4)), image: cropCloseups.apples[1], status: "available" as const, createdAt: fmt(subDays(now, 35)) },
    { id: productIds[7], farmId: farmIds[1], farmerId: farmerIds[1], name: "Dried Apple Rings (500g)", description: "Slowly dehydrated heritage apple rings. No added sugar, no preservatives. A healthy, sweet snack.", category: "dried_goods", pricePerUnit: 9.50, serviceFee: 1.50, shippingEstimate: 3.00, totalPrice: 14.00, unit: "bag", availableQuantity: 45, isOrganic: true, image: produceShots[4], status: "available" as const, createdAt: fmt(subDays(now, 20)) },

    // Santos Citrus (4 products)
    { id: productIds[8], farmId: farmIds[2], farmerId: farmerIds[2], name: "Navel Orange Box (5kg)", description: "Sun-ripened Navel oranges from the Algarve. Seedless, sweet, and bursting with juice. Peak season selection.", category: "fruit", pricePerUnit: 24.00, serviceFee: 4.00, shippingEstimate: 7.00, totalPrice: 35.00, unit: "box", availableQuantity: 60, isOrganic: true, harvestDate: fmtDate(subDays(now, 3)), image: cropCloseups.oranges[0], status: "available" as const, createdAt: fmt(subDays(now, 55)) },
    { id: productIds[9], farmId: farmIds[2], farmerId: farmerIds[2], name: "Meyer Lemon Bag (2kg)", description: "Thin-skinned Meyer lemons, sweeter and more floral than standard lemons. Ideal for cooking and cocktails.", category: "fruit", pricePerUnit: 10.00, serviceFee: 1.50, shippingEstimate: 3.50, totalPrice: 15.00, unit: "bag", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 2)), image: cropCloseups.oranges[1], status: "available" as const, createdAt: fmt(subDays(now, 42)) },
    { id: productIds[10], farmId: farmIds[2], farmerId: farmerIds[2], name: "Clementine Crate (3kg)", description: "Easy-peel Clementines, seedless and incredibly sweet. A favourite for lunchboxes and snacking.", category: "fruit", pricePerUnit: 15.00, serviceFee: 2.00, shippingEstimate: 4.00, totalPrice: 21.00, unit: "crate", availableQuantity: 40, isOrganic: true, harvestDate: fmtDate(subDays(now, 4)), image: cropCloseups.oranges[2], status: "available" as const, createdAt: fmt(subDays(now, 30)) },
    { id: productIds[11], farmId: farmIds[2], farmerId: farmerIds[2], name: "Blood Orange Marmalade (340g)", description: "Small-batch marmalade made from our Moro blood oranges. Bittersweet with a stunning ruby colour.", category: "preserves", pricePerUnit: 8.50, serviceFee: 1.00, shippingEstimate: 3.00, totalPrice: 12.50, unit: "jar", availableQuantity: 50, isOrganic: true, image: produceShots[1], status: "available" as const, createdAt: fmt(subDays(now, 18)) },

    // Sakura Fields (4 products)
    { id: productIds[12], farmId: farmIds[3], farmerId: farmerIds[0], name: "Premium Koshihikari Rice (5kg)", description: "Single-origin koshihikari rice from our aigamo duck paddies. Pearlescent grains with subtle sweetness.", category: "grains", pricePerUnit: 35.00, serviceFee: 5.00, shippingEstimate: 8.00, totalPrice: 48.00, unit: "bag", availableQuantity: 25, isOrganic: true, harvestDate: fmtDate(subDays(now, 10)), image: cropCloseups.rice[0], status: "available" as const, createdAt: fmt(subDays(now, 48)) },
    { id: productIds[13], farmId: farmIds[3], farmerId: farmerIds[0], name: "Fresh Edamame (1kg)", description: "Young soybeans harvested at peak sweetness. Blanch for 3 minutes, sprinkle with sea salt. Pure umami.", category: "vegetables", pricePerUnit: 8.00, serviceFee: 1.00, shippingEstimate: 3.00, totalPrice: 12.00, unit: "kg", availableQuantity: 20, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.vegetables[0], status: "available" as const, createdAt: fmt(subDays(now, 35)) },
    { id: productIds[14], farmId: farmIds[3], farmerId: farmerIds[0], name: "Beniharuka Sweet Potato (3kg)", description: "Japanese sweet potatoes with creamy, caramel-like flesh. Incredible roasted or in tempura.", category: "vegetables", pricePerUnit: 12.00, serviceFee: 2.00, shippingEstimate: 4.00, totalPrice: 18.00, unit: "bag", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 3)), image: cropCloseups.vegetables[2], status: "available" as const, createdAt: fmt(subDays(now, 22)) },
    { id: productIds[15], farmId: farmIds[3], farmerId: farmerIds[0], name: "Shiso & Mitsuba Herb Pack", description: "Fresh-cut Japanese herbs \u2014 red shiso, green shiso, and mitsuba. Essential for authentic Japanese cuisine.", category: "herbs", pricePerUnit: 6.00, serviceFee: 1.00, shippingEstimate: 2.50, totalPrice: 9.50, unit: "pack", availableQuantity: 15, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.herbs[1], status: "available" as const, createdAt: fmt(subDays(now, 10)) },

    // Sunny Acres (3 products)
    { id: productIds[16], farmId: farmIds[4], farmerId: farmerIds[1], name: "Heirloom Tomato Salsa (500ml)", description: "Fresh salsa made from our Cherokee Purple tomatoes, jalape\u00f1os, and cilantro. Medium heat, maximum flavour.", category: "preserves", pricePerUnit: 7.00, serviceFee: 1.00, shippingEstimate: 3.00, totalPrice: 11.00, unit: "jar", availableQuantity: 35, isOrganic: true, image: cropCloseups.tomatoes[2], status: "available" as const, createdAt: fmt(subDays(now, 38)) },
    { id: productIds[17], farmId: farmIds[4], farmerId: farmerIds[1], name: "Ghost Pepper Hot Sauce (150ml)", description: "Not for the faint-hearted. Bhut jolokia peppers fermented for 6 months. Fiery with surprising depth.", category: "preserves", pricePerUnit: 12.00, serviceFee: 1.50, shippingEstimate: 3.00, totalPrice: 16.50, unit: "bottle", availableQuantity: 20, isOrganic: true, image: cropCloseups.vegetables[2], status: "available" as const, createdAt: fmt(subDays(now, 25)) },
    { id: productIds[18], farmId: farmIds[4], farmerId: farmerIds[1], name: "Dried Black-Eyed Peas (2kg)", description: "Vine-dried, hand-sorted black-eyed peas. A Southern pantry staple, rich in protein and fibre.", category: "dried_goods", pricePerUnit: 10.00, serviceFee: 1.50, shippingEstimate: 3.50, totalPrice: 15.00, unit: "bag", availableQuantity: 40, isOrganic: true, image: produceShots[3], status: "available" as const, createdAt: fmt(subDays(now, 15)) },

    // Alpine Meadow (3 products)
    { id: productIds[19], farmId: farmIds[5], farmerId: farmerIds[2], name: "Alpine Blueberry Punnet (500g)", description: "Hand-picked highbush blueberries from 1,200m altitude. Fat, dusky, and bursting with concentrated flavour.", category: "fruit", pricePerUnit: 14.00, serviceFee: 2.00, shippingEstimate: 4.00, totalPrice: 20.00, unit: "punnet", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 2)), image: cropCloseups.berries[0], status: "available" as const, createdAt: fmt(subDays(now, 32)) },
    { id: productIds[20], farmId: farmIds[5], farmerId: farmerIds[2], name: "Heritage Raspberry Box (400g)", description: "Delicate heritage red raspberries in insulated packaging. Fragrant and deeply coloured.", category: "fruit", pricePerUnit: 12.00, serviceFee: 2.00, shippingEstimate: 4.00, totalPrice: 18.00, unit: "box", availableQuantity: 25, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.berries[1], status: "available" as const, createdAt: fmt(subDays(now, 20)) },
    { id: productIds[21], farmId: farmIds[5], farmerId: farmerIds[2], name: "Mixed Berry Jam Trio", description: "Three 200g jars: blueberry, raspberry, and gooseberry. Made with Swiss mountain berries and raw cane sugar.", category: "preserves", pricePerUnit: 22.00, serviceFee: 3.00, shippingEstimate: 5.00, totalPrice: 30.00, unit: "set", availableQuantity: 40, isOrganic: true, image: produceShots[5], status: "available" as const, createdAt: fmt(subDays(now, 8)) },
  ]

  await db.insert(products).values(productsData)

  // =========================================================================
  // ORDERS (8 total, various statuses)
  // Schema: id, userId, status, subtotal, serviceFee, shippingCost,
  //         totalAmount, shippingAddress, notes, createdAt
  // =========================================================================

  const ordersData = [
    { id: orderIds[0], userId: consumerIds[0], status: "delivered" as const, subtotal: 50.00, serviceFee: 5.00, shippingCost: 8.00, totalAmount: 63.00, shippingAddress: "42 Koregaon Park, Pune 411001, India", createdAt: fmt(subDays(now, 28)) },
    { id: orderIds[1], userId: consumerIds[1], status: "shipped" as const, subtotal: 36.00, serviceFee: 4.00, shippingCost: 6.00, totalAmount: 46.00, shippingAddress: "88 Park Avenue, New York, NY 10016", createdAt: fmt(subDays(now, 14)) },
    { id: orderIds[2], userId: consumerIds[2], status: "preparing" as const, subtotal: 66.00, serviceFee: 8.00, shippingCost: 12.00, totalAmount: 86.00, shippingAddress: "Bahnhofstrasse 25, 8001 Zurich, Switzerland", createdAt: fmt(subDays(now, 5)) },
    { id: orderIds[3], userId: consumerIds[3], status: "delivered" as const, subtotal: 38.00, serviceFee: 4.00, shippingCost: 7.00, totalAmount: 49.00, shippingAddress: "15 Kensington High St, London W8 5NP, UK", createdAt: fmt(subDays(now, 42)) },
    { id: orderIds[4], userId: consumerIds[4], status: "pending" as const, subtotal: 40.00, serviceFee: 4.00, shippingCost: 7.00, totalAmount: 51.00, shippingAddress: "155 W 68th St, New York, NY 10023", createdAt: fmt(subDays(now, 2)) },
    { id: orderIds[5], userId: consumerIds[5], status: "delivered" as const, subtotal: 28.00, serviceFee: 3.00, shippingCost: 6.00, totalAmount: 37.00, shippingAddress: "Rua Augusta 274, 1100-053 Lisboa, Portugal", createdAt: fmt(subDays(now, 35)) },
    { id: orderIds[6], userId: consumerIds[6], status: "cancelled" as const, subtotal: 22.00, serviceFee: 2.00, shippingCost: 4.00, totalAmount: 28.00, shippingAddress: "Via Nassa 15, 6900 Lugano, Switzerland", createdAt: fmt(subDays(now, 20)) },
    { id: orderIds[7], userId: consumerIds[2], status: "shipped" as const, subtotal: 42.00, serviceFee: 5.00, shippingCost: 8.00, totalAmount: 55.00, shippingAddress: "Maruyama-cho 15-3, Shibuya, Tokyo 150-0044, Japan", createdAt: fmt(subDays(now, 8)) },
  ]

  await db.insert(orders).values(ordersData)

  // =========================================================================
  // ORDER ITEMS (20 total, 1-4 per order)
  // Schema: id, orderId, productId, quantity, unitPrice, totalPrice
  // =========================================================================

  let oiIdx = 0

  const orderItemsData = [
    // Order 0 (delivered, $63): 3 items from Green Valley
    { id: orderItemIds[oiIdx++], orderId: orderIds[0], productId: productIds[0], quantity: 2, unitPrice: 12.00, totalPrice: 24.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[0], productId: productIds[1], quantity: 2, unitPrice: 5.50, totalPrice: 11.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[0], productId: productIds[2], quantity: 1, unitPrice: 28.00, totalPrice: 28.00 },

    // Order 1 (shipped, $46): 2 items from Henderson
    { id: orderItemIds[oiIdx++], orderId: orderIds[1], productId: productIds[4], quantity: 1, unitPrice: 18.00, totalPrice: 18.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[1], productId: productIds[5], quantity: 2, unitPrice: 14.00, totalPrice: 28.00 },

    // Order 2 (processing, $86): 4 items — mixed farms
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[19], quantity: 2, unitPrice: 14.00, totalPrice: 28.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[20], quantity: 1, unitPrice: 12.00, totalPrice: 12.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[21], quantity: 1, unitPrice: 22.00, totalPrice: 22.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[8], quantity: 1, unitPrice: 24.00, totalPrice: 24.00 },

    // Order 3 (delivered, $49): 3 items from Santos
    { id: orderItemIds[oiIdx++], orderId: orderIds[3], productId: productIds[8], quantity: 1, unitPrice: 24.00, totalPrice: 24.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[3], productId: productIds[9], quantity: 1, unitPrice: 10.00, totalPrice: 10.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[3], productId: productIds[10], quantity: 1, unitPrice: 15.00, totalPrice: 15.00 },

    // Order 4 (pending, $51): 2 items from Henderson + Sakura
    { id: orderItemIds[oiIdx++], orderId: orderIds[4], productId: productIds[6], quantity: 1, unitPrice: 16.00, totalPrice: 16.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[4], productId: productIds[12], quantity: 1, unitPrice: 35.00, totalPrice: 35.00 },

    // Order 5 (delivered, $37): 2 items from Santos
    { id: orderItemIds[oiIdx++], orderId: orderIds[5], productId: productIds[9], quantity: 2, unitPrice: 10.00, totalPrice: 20.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[5], productId: productIds[11], quantity: 2, unitPrice: 8.50, totalPrice: 17.00 },

    // Order 6 (cancelled, $28): 1 item
    { id: orderItemIds[oiIdx++], orderId: orderIds[6], productId: productIds[19], quantity: 2, unitPrice: 14.00, totalPrice: 28.00 },

    // Order 7 (shipped, $55): 3 items from Sakura
    { id: orderItemIds[oiIdx++], orderId: orderIds[7], productId: productIds[12], quantity: 1, unitPrice: 35.00, totalPrice: 35.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[7], productId: productIds[13], quantity: 1, unitPrice: 8.00, totalPrice: 8.00 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[7], productId: productIds[15], quantity: 2, unitPrice: 6.00, totalPrice: 12.00 },
  ]

  await db.insert(orderItems).values(orderItemsData)

  console.log("Seed complete!")
  console.log(`  Users: ${usersData.length}`)
  console.log(`  Farms: ${farmsData.length}`)
  console.log(`  Plots: ${plotsData.length}`)
  console.log(`  Trees: ${treesData.length}`)
  console.log(`  Reservations: ${reservationsData.length}`)
  console.log(`  Crop updates: ${cropUpdatesData.length}`)
  console.log(`  Harvests: ${harvestsData.length}`)
  console.log(`  Shipments: ${shipmentsData.length}`)
  console.log(`  Reviews: ${reviewsData.length}`)
  console.log(`  Products: ${productsData.length}`)
  console.log(`  Orders: ${ordersData.length}`)
  console.log(`  Order items: ${orderItemsData.length}`)
}
