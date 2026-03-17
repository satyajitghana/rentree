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
      name: "Anita Deshpande",
      email: "anita@coorgvalley.in",
      role: "farmer" as const,
      avatar: farmerPortraits[1],
      phone: "+91-98451-23456",
      createdAt: fmt(subDays(now, 300)),
    },
    {
      id: farmerIds[2],
      name: "Vikram Reddy",
      email: "vikram@konkancitrus.in",
      role: "farmer" as const,
      avatar: farmerPortraits[2],
      phone: "+91-94823-56789",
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
      name: "Arjun Nair",
      email: "arjun.nair@gmail.com",
      role: "consumer" as const,
      avatar: farmerPortraits[4],
      phone: "+91-94567-12345",
      createdAt: fmt(subDays(now, 180)),
    },
    {
      id: consumerIds[2],
      name: "Meera Iyer",
      email: "meera.iyer@gmail.com",
      role: "consumer" as const,
      avatar: farmerPortraits[5],
      phone: "+91-98765-43210",
      createdAt: fmt(subDays(now, 160)),
    },
    {
      id: consumerIds[3],
      name: "Kavita Joshi",
      email: "kavita.joshi@gmail.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1494790108377-be9c29b29330", 400),
      phone: "+91-97654-32109",
      createdAt: fmt(subDays(now, 150)),
    },
    {
      id: consumerIds[4],
      name: "Ravi Kumar",
      email: "ravi.kumar@gmail.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1472099645785-5658abf4ff4e", 400),
      phone: "+91-96543-21098",
      createdAt: fmt(subDays(now, 130)),
    },
    {
      id: consumerIds[5],
      name: "Neha Gupta",
      email: "neha.gupta@gmail.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1573496359142-b8d87734a5a2", 400),
      phone: "+91-95432-10987",
      createdAt: fmt(subDays(now, 100)),
    },
    {
      id: consumerIds[6],
      name: "Sanjay Patel",
      email: "sanjay.patel@gmail.com",
      role: "consumer" as const,
      avatar: getUnsplashUrl("photo-1507003211169-0a1dd7228f2d", 400),
      phone: "+91-93210-98765",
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
      name: "Coorg Valley Orchard",
      description:
        "Nestled in the misty hills of Coorg, Karnataka, this orchard has been tended by the Deshpande family for three generations. Our 50-acre orchard grows heritage apple varieties alongside Bartlett pears and local cherries. We use integrated pest management and cover cropping to keep the soil alive. Adopt a tree and taste the difference that patient, traditional orcharding makes.",
      location: "Coorg, Karnataka, India",
      latitude: 12.3375,
      longitude: 75.8069,
      isOrganic: true,
      certifications: JSON.stringify(["India Organic", "NPOP", "Global GAP"]),
      images: JSON.stringify([farmHeroes[3], cropCloseups.apples[0], cropCloseups.apples[1], cropCloseups.apples[2], produceShots[2]]),
      rating: 4.9,
      reviewCount: 52,
      farmSize: "50 acres",
      isActive: true,
      createdAt: fmt(subDays(now, 300)),
    },
    {
      id: farmIds[2],
      farmerId: farmerIds[2],
      name: "Konkan Citrus Grove",
      description:
        "Sun-drenched groves along the Konkan coast where Arabian Sea breezes meet tropical warmth. The Reddy family has cultivated citrus here since 1965. Our Nagpur oranges, Eureka lemons, and Kinnow tangerines ripen slowly on the branch, developing the intense sweetness and perfume that only the Konkan terroir can deliver.",
      location: "Sindhudurg, Maharashtra, India",
      latitude: 16.3486,
      longitude: 73.7558,
      isOrganic: true,
      certifications: JSON.stringify(["India Organic", "NPOP", "PGS-India Green"]),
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
      name: "Munnar Tea & Spice Gardens",
      description:
        "In the lush highlands of Munnar, Kerala, this estate blends centuries-old spice-farming wisdom with modern soil science. Our cardamom and pepper plantations are surrounded by rice paddies and herb beds. We practice traditional companion planting \u2014 the spice trees provide shade and the herbs repel pests naturally. A truly symbiotic farm.",
      location: "Munnar, Kerala, India",
      latitude: 10.0889,
      longitude: 77.0595,
      isOrganic: true,
      certifications: JSON.stringify(["India Organic", "NPOP", "Rainforest Alliance"]),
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
      name: "Sahyadri Orchards",
      description:
        "A vibrant community-supported farm in the Sahyadri hills near Ratnagiri, Maharashtra. We grow a kaleidoscope of crops \u2014 Alphonso mangoes, kokum, cashew, jackfruit, and native wildflower strips for pollinators. Rent a plot and experience the Konkan coast's bounty, or adopt a row and we will tend it for you.",
      location: "Ratnagiri, Maharashtra, India",
      latitude: 16.9944,
      longitude: 73.3000,
      isOrganic: true,
      certifications: JSON.stringify(["India Organic", "NPOP", "PGS-India Green"]),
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
      name: "Nilgiri Hills Estate",
      description:
        "High in the Nilgiri Hills near Ooty, Tamil Nadu, this estate grows berries and stone fruits the way the mountains intended \u2014 slowly, with cool mist and long sunny days. Our strawberries, raspberries, and blueberries develop extraordinary depth of flavour at altitude. Each bush is individually numbered and can be adopted for the season.",
      location: "Ooty, Tamil Nadu, India",
      latitude: 11.4102,
      longitude: 76.6950,
      isOrganic: true,
      certifications: JSON.stringify(["India Organic", "NPOP", "Global GAP"]),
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
      farmPrice: 2200,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3200,
      depositAmount: 800,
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
      farmPrice: 2200,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3200,
      depositAmount: 800,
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
      farmPrice: 1800,
      serviceFee: 400,
      shippingEstimate: 300,
      priceTotal: 2500,
      depositAmount: 700,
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
      farmPrice: 2800,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3800,
      depositAmount: 1000,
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
      farmPrice: 2500,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3500,
      depositAmount: 900,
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
      farmPrice: 5500,
      serviceFee: 800,
      shippingEstimate: 700,
      priceTotal: 7000,
      depositAmount: 1800,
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
      farmPrice: 2000,
      serviceFee: 400,
      shippingEstimate: 400,
      priceTotal: 2800,
      depositAmount: 700,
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
      farmPrice: 1500,
      serviceFee: 300,
      shippingEstimate: 300,
      priceTotal: 2100,
      depositAmount: 600,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: produceShots[3],
      createdAt: fmt(subDays(now, 15)),
    },

    // --- Coorg Valley Orchard (6 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[1],
      name: "Heritage Apple Grove",
      size: "200 sqm",
      cropType: "apples",
      season: "Autumn 2026",
      farmPrice: 6000,
      serviceFee: 800,
      shippingEstimate: 700,
      priceTotal: 7500,
      depositAmount: 2000,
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
      farmPrice: 5000,
      serviceFee: 700,
      shippingEstimate: 600,
      priceTotal: 6300,
      depositAmount: 1600,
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
      farmPrice: 5500,
      serviceFee: 800,
      shippingEstimate: 700,
      priceTotal: 7000,
      depositAmount: 1800,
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
      farmPrice: 7000,
      serviceFee: 1000,
      shippingEstimate: 800,
      priceTotal: 8800,
      depositAmount: 2200,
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
      farmPrice: 3500,
      serviceFee: 600,
      shippingEstimate: 500,
      priceTotal: 4600,
      depositAmount: 1200,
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
      farmPrice: 2000,
      serviceFee: 400,
      shippingEstimate: 400,
      priceTotal: 2800,
      depositAmount: 700,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 4)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 5)),
      image: growthStages[2],
      createdAt: fmt(subDays(now, 45)),
    },

    // --- Konkan Citrus (5 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[2],
      name: "Navel Orange Block",
      size: "250 sqm",
      cropType: "oranges",
      season: "Winter 2026",
      farmPrice: 6500,
      serviceFee: 1000,
      shippingEstimate: 800,
      priceTotal: 8300,
      depositAmount: 2100,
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
      farmPrice: 4500,
      serviceFee: 700,
      shippingEstimate: 600,
      priceTotal: 5800,
      depositAmount: 1500,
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
      farmPrice: 4000,
      serviceFee: 600,
      shippingEstimate: 500,
      priceTotal: 5100,
      depositAmount: 1300,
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
      farmPrice: 4500,
      serviceFee: 700,
      shippingEstimate: 600,
      priceTotal: 5800,
      depositAmount: 1500,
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
      farmPrice: 3000,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 4000,
      depositAmount: 1000,
      status: "completed" as const,
      estimatedHarvestDate: fmtDate(subDays(now, 35)),
      estimatedDeliveryDate: fmtDate(subDays(now, 30)),
      image: growthStages[1],
      createdAt: fmt(subDays(now, 185)),
    },

    // --- Munnar Tea & Spice Gardens (6 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[3],
      name: "Koshihikari Paddy A",
      size: "300 sqm",
      cropType: "rice",
      season: "Summer 2026",
      farmPrice: 7000,
      serviceFee: 1000,
      shippingEstimate: 800,
      priceTotal: 8800,
      depositAmount: 2200,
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
      farmPrice: 7000,
      serviceFee: 1000,
      shippingEstimate: 800,
      priceTotal: 8800,
      depositAmount: 2200,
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
      farmPrice: 3500,
      serviceFee: 600,
      shippingEstimate: 500,
      priceTotal: 4600,
      depositAmount: 1200,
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
      farmPrice: 1800,
      serviceFee: 400,
      shippingEstimate: 300,
      priceTotal: 2500,
      depositAmount: 700,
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
      farmPrice: 2800,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3800,
      depositAmount: 1000,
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
      farmPrice: 3000,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 4000,
      depositAmount: 1000,
      status: "reserved" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 3)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 4)),
      image: cropCloseups.vegetables[2],
      createdAt: fmt(subDays(now, 40)),
    },

    // --- Sahyadri Orchards (5 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[4],
      name: "Heirloom Tomato Row",
      size: "45 sqm",
      cropType: "tomatoes",
      season: "Spring 2026",
      farmPrice: 2200,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3200,
      depositAmount: 800,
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
      farmPrice: 2000,
      serviceFee: 400,
      shippingEstimate: 400,
      priceTotal: 2800,
      depositAmount: 700,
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
      farmPrice: 3000,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 4000,
      depositAmount: 1000,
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
      farmPrice: 2500,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3500,
      depositAmount: 900,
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
      farmPrice: 1600,
      serviceFee: 300,
      shippingEstimate: 300,
      priceTotal: 2200,
      depositAmount: 600,
      status: "available" as const,
      estimatedHarvestDate: fmtDate(addMonths(now, 5)),
      estimatedDeliveryDate: fmtDate(addMonths(now, 6)),
      image: cropCloseups.herbs[0],
      createdAt: fmt(subDays(now, 30)),
    },

    // --- Nilgiri Hills Estate (5 plots) ---
    {
      id: plotIds[plotIdx++],
      farmId: farmIds[5],
      name: "Blueberry Terrace North",
      size: "70 sqm",
      cropType: "berries",
      season: "Summer 2026",
      farmPrice: 3000,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 4000,
      depositAmount: 1000,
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
      farmPrice: 2500,
      serviceFee: 500,
      shippingEstimate: 500,
      priceTotal: 3500,
      depositAmount: 900,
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
      farmPrice: 2200,
      serviceFee: 400,
      shippingEstimate: 400,
      priceTotal: 3000,
      depositAmount: 800,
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
      farmPrice: 2000,
      serviceFee: 400,
      shippingEstimate: 400,
      priceTotal: 2800,
      depositAmount: 700,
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
      farmPrice: 1800,
      serviceFee: 400,
      shippingEstimate: 300,
      priceTotal: 2500,
      depositAmount: 700,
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
    // --- Coorg Valley Orchard: 10 trees (apple, pear, cherry) ---
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Gravenstein Apple", treeNumber: "APL-001", qrCode: "RENT-APL-001-HV", estimatedYield: "45 kg", age: "12 years", farmPrice: 3000, serviceFee: 700, shippingEstimate: 600, pricePerSeason: 5000, depositAmount: 1300, status: "rented" as const, harvestMonth: "September", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Cox Orange Pippin", treeNumber: "APL-002", qrCode: "RENT-APL-002-HV", estimatedYield: "40 kg", age: "15 years", farmPrice: 3000, serviceFee: 700, shippingEstimate: 600, pricePerSeason: 5000, depositAmount: 1300, status: "rented" as const, harvestMonth: "October", image: cropCloseups.apples[1], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Northern Spy", treeNumber: "APL-003", qrCode: "RENT-APL-003-HV", estimatedYield: "50 kg", age: "10 years", farmPrice: 3000, serviceFee: 700, shippingEstimate: 600, pricePerSeason: 5000, depositAmount: 1300, status: "available" as const, harvestMonth: "October", image: cropCloseups.apples[2], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Honeycrisp", treeNumber: "APL-004", qrCode: "RENT-APL-004-HV", estimatedYield: "35 kg", age: "7 years", farmPrice: 3000, serviceFee: 700, shippingEstimate: 600, pricePerSeason: 5000, depositAmount: 1300, status: "rented" as const, harvestMonth: "September", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Bartlett Pear", treeNumber: "PER-001", qrCode: "RENT-PER-001-HV", estimatedYield: "30 kg", age: "9 years", farmPrice: 2800, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 4500, depositAmount: 1200, status: "rented" as const, harvestMonth: "August", image: cropCloseups.apples[1], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Anjou Pear", treeNumber: "PER-002", qrCode: "RENT-PER-002-HV", estimatedYield: "28 kg", age: "8 years", farmPrice: 2800, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 4500, depositAmount: 1200, status: "available" as const, harvestMonth: "September", image: cropCloseups.apples[2], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Comice Pear", treeNumber: "PER-003", qrCode: "RENT-PER-003-HV", estimatedYield: "25 kg", age: "6 years", farmPrice: 2800, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 4500, depositAmount: 1200, status: "rented" as const, harvestMonth: "September", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Bing Cherry", treeNumber: "CHR-001", qrCode: "RENT-CHR-001-HV", estimatedYield: "20 kg", age: "5 years", farmPrice: 2500, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 4000, depositAmount: 1000, status: "available" as const, harvestMonth: "July", image: cropCloseups.apples[1], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Rainier Cherry", treeNumber: "CHR-002", qrCode: "RENT-CHR-002-HV", estimatedYield: "18 kg", age: "4 years", farmPrice: 2500, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 4000, depositAmount: 1000, status: "available" as const, harvestMonth: "July", image: cropCloseups.apples[2], createdAt: fmt(subDays(now, 300)) },
    { id: treeIds[treeIdx++], farmId: farmIds[1], treeType: "Stella Cherry", treeNumber: "CHR-003", qrCode: "RENT-CHR-003-HV", estimatedYield: "15 kg", age: "3 years", farmPrice: 2500, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 4000, depositAmount: 1000, status: "rented" as const, harvestMonth: "July", image: cropCloseups.apples[0], createdAt: fmt(subDays(now, 300)) },

    // --- Konkan Citrus: 10 trees (orange, lemon, tangerine) ---
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Navel Orange", treeNumber: "ORG-001", qrCode: "RENT-ORG-001-SC", estimatedYield: "60 kg", age: "14 years", farmPrice: 4000, serviceFee: 800, shippingEstimate: 600, pricePerSeason: 6500, depositAmount: 1600, status: "rented" as const, harvestMonth: "January", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Navel Orange", treeNumber: "ORG-002", qrCode: "RENT-ORG-002-SC", estimatedYield: "55 kg", age: "13 years", farmPrice: 4000, serviceFee: 800, shippingEstimate: 600, pricePerSeason: 6500, depositAmount: 1600, status: "rented" as const, harvestMonth: "January", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Valencia Orange", treeNumber: "ORG-003", qrCode: "RENT-ORG-003-SC", estimatedYield: "50 kg", age: "11 years", farmPrice: 4000, serviceFee: 800, shippingEstimate: 600, pricePerSeason: 6500, depositAmount: 1600, status: "available" as const, harvestMonth: "March", image: cropCloseups.oranges[1], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Cara Cara Orange", treeNumber: "ORG-004", qrCode: "RENT-ORG-004-SC", estimatedYield: "45 kg", age: "9 years", farmPrice: 4000, serviceFee: 800, shippingEstimate: 600, pricePerSeason: 6500, depositAmount: 1600, status: "rented" as const, harvestMonth: "February", image: cropCloseups.oranges[2], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Eureka Lemon", treeNumber: "LMN-001", qrCode: "RENT-LMN-001-SC", estimatedYield: "35 kg", age: "10 years", farmPrice: 3500, serviceFee: 700, shippingEstimate: 600, pricePerSeason: 5500, depositAmount: 1400, status: "available" as const, harvestMonth: "Year-round", image: cropCloseups.oranges[1], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Meyer Lemon", treeNumber: "LMN-002", qrCode: "RENT-LMN-002-SC", estimatedYield: "30 kg", age: "7 years", farmPrice: 3500, serviceFee: 700, shippingEstimate: 600, pricePerSeason: 5500, depositAmount: 1400, status: "rented" as const, harvestMonth: "November", image: cropCloseups.oranges[1], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Clementine", treeNumber: "TNG-001", qrCode: "RENT-TNG-001-SC", estimatedYield: "40 kg", age: "8 years", farmPrice: 3000, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 5000, depositAmount: 1300, status: "rented" as const, harvestMonth: "December", image: cropCloseups.oranges[2], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Satsuma Mandarin", treeNumber: "TNG-002", qrCode: "RENT-TNG-002-SC", estimatedYield: "35 kg", age: "6 years", farmPrice: 3000, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 5000, depositAmount: 1300, status: "rented" as const, harvestMonth: "November", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Dancy Tangerine", treeNumber: "TNG-003", qrCode: "RENT-TNG-003-SC", estimatedYield: "30 kg", age: "5 years", farmPrice: 3000, serviceFee: 600, shippingEstimate: 500, pricePerSeason: 5000, depositAmount: 1300, status: "available" as const, harvestMonth: "December", image: cropCloseups.oranges[2], createdAt: fmt(subDays(now, 280)) },
    { id: treeIds[treeIdx++], farmId: farmIds[2], treeType: "Blood Orange", treeNumber: "ORG-015", qrCode: "RENT-ORG-015-SC", estimatedYield: "15 kg", age: "2 years", farmPrice: 2500, serviceFee: 500, shippingEstimate: 500, pricePerSeason: 4000, depositAmount: 1000, status: "available" as const, harvestMonth: "February", image: cropCloseups.oranges[0], createdAt: fmt(subDays(now, 280)) },

    // --- Nilgiri Hills Estate: 8 trees (berry bushes) ---
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Highbush Blueberry", treeNumber: "BLU-001", qrCode: "RENT-BLU-001-AM", estimatedYield: "5 kg", age: "5 years", farmPrice: 2000, serviceFee: 500, shippingEstimate: 400, pricePerSeason: 3500, depositAmount: 900, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[0], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Highbush Blueberry", treeNumber: "BLU-002", qrCode: "RENT-BLU-002-AM", estimatedYield: "4 kg", age: "4 years", farmPrice: 2000, serviceFee: 500, shippingEstimate: 400, pricePerSeason: 3500, depositAmount: 900, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[0], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Lowbush Blueberry", treeNumber: "BLU-003", qrCode: "RENT-BLU-003-AM", estimatedYield: "3 kg", age: "6 years", farmPrice: 2000, serviceFee: 500, shippingEstimate: 400, pricePerSeason: 3500, depositAmount: 900, status: "available" as const, harvestMonth: "August", image: cropCloseups.berries[0], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Heritage Raspberry", treeNumber: "RSP-001", qrCode: "RENT-RSP-001-AM", estimatedYield: "3 kg", age: "3 years", farmPrice: 1800, serviceFee: 400, shippingEstimate: 400, pricePerSeason: 3000, depositAmount: 800, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[1], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Golden Raspberry", treeNumber: "RSP-002", qrCode: "RENT-RSP-002-AM", estimatedYield: "3 kg", age: "3 years", farmPrice: 1800, serviceFee: 400, shippingEstimate: 400, pricePerSeason: 3000, depositAmount: 800, status: "rented" as const, harvestMonth: "July", image: cropCloseups.berries[1], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Autumn Bliss Raspberry", treeNumber: "RSP-003", qrCode: "RENT-RSP-003-AM", estimatedYield: "2 kg", age: "2 years", farmPrice: 1800, serviceFee: 400, shippingEstimate: 400, pricePerSeason: 3000, depositAmount: 800, status: "available" as const, harvestMonth: "September", image: cropCloseups.berries[1], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Invicta Gooseberry", treeNumber: "GSB-001", qrCode: "RENT-GSB-001-AM", estimatedYield: "4 kg", age: "4 years", farmPrice: 1800, serviceFee: 400, shippingEstimate: 400, pricePerSeason: 3000, depositAmount: 800, status: "rented" as const, harvestMonth: "June", image: cropCloseups.berries[2], createdAt: fmt(subDays(now, 180)) },
    { id: treeIds[treeIdx++], farmId: farmIds[5], treeType: "Hinnomaki Red Gooseberry", treeNumber: "GSB-002", qrCode: "RENT-GSB-002-AM", estimatedYield: "3 kg", age: "3 years", farmPrice: 1800, serviceFee: 400, shippingEstimate: 400, pricePerSeason: 3000, depositAmount: 800, status: "available" as const, harvestMonth: "June", image: cropCloseups.berries[2], createdAt: fmt(subDays(now, 180)) },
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
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[0], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 800, remainingAmount: 2400, totalAmount: 3200, seasonStart: fmtDate(subDays(now, 45)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 50)) },
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[2], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 700, remainingAmount: 1800, totalAmount: 2500, seasonStart: fmtDate(subDays(now, 30)), seasonEnd: fmtDate(addMonths(now, 6)), createdAt: fmt(subDays(now, 35)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[5], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 1800, remainingAmount: 5200, totalAmount: 7000, seasonStart: fmtDate(subDays(now, 60)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 65)) },
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[4], treeId: null, type: "plot" as const, status: "delivered" as const, depositPaid: 900, remainingAmount: 0, totalAmount: 3500, seasonStart: fmtDate(subDays(now, 120)), seasonEnd: fmtDate(subDays(now, 10)), createdAt: fmt(subDays(now, 125)) },

    // Coorg Valley reservations
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[8], treeId: treeIds[0], type: "tree" as const, status: "growing" as const, depositPaid: 1300, remainingAmount: 3700, totalAmount: 5000, seasonStart: fmtDate(subDays(now, 90)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 95)) },
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[8], treeId: treeIds[1], type: "tree" as const, status: "confirmed" as const, depositPaid: 1300, remainingAmount: 3700, totalAmount: 5000, seasonStart: fmtDate(subDays(now, 85)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 90)) },
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[8], treeId: treeIds[3], type: "tree" as const, status: "harvested" as const, depositPaid: 1300, remainingAmount: 0, totalAmount: 5000, seasonStart: fmtDate(subDays(now, 150)), seasonEnd: fmtDate(subDays(now, 20)), createdAt: fmt(subDays(now, 155)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[9], treeId: treeIds[4], type: "tree" as const, status: "growing" as const, depositPaid: 1200, remainingAmount: 3300, totalAmount: 4500, seasonStart: fmtDate(subDays(now, 80)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 85)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[9], treeId: treeIds[6], type: "tree" as const, status: "confirmed" as const, depositPaid: 1200, remainingAmount: 3300, totalAmount: 4500, seasonStart: fmtDate(addDays(now, 10)), seasonEnd: fmtDate(addMonths(now, 6)), createdAt: fmt(subDays(now, 5)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[11], treeId: null, type: "plot" as const, status: "completed" as const, depositPaid: 2200, remainingAmount: 0, totalAmount: 8800, seasonStart: fmtDate(subDays(now, 200)), seasonEnd: fmtDate(subDays(now, 50)), createdAt: fmt(subDays(now, 205)) },
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[11], treeId: treeIds[9], type: "tree" as const, status: "shipped" as const, depositPaid: 1000, remainingAmount: 0, totalAmount: 4000, seasonStart: fmtDate(subDays(now, 140)), seasonEnd: fmtDate(subDays(now, 15)), createdAt: fmt(subDays(now, 145)) },

    // Konkan Citrus reservations
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[14], treeId: treeIds[10], type: "tree" as const, status: "confirmed" as const, depositPaid: 1600, remainingAmount: 4900, totalAmount: 6500, seasonStart: fmtDate(subDays(now, 100)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 105)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[14], treeId: treeIds[11], type: "tree" as const, status: "growing" as const, depositPaid: 1600, remainingAmount: 4900, totalAmount: 6500, seasonStart: fmtDate(subDays(now, 95)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 100)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[14], treeId: treeIds[13], type: "tree" as const, status: "harvested" as const, depositPaid: 1600, remainingAmount: 0, totalAmount: 6500, seasonStart: fmtDate(subDays(now, 160)), seasonEnd: fmtDate(subDays(now, 10)), createdAt: fmt(subDays(now, 165)) },
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[16], treeId: treeIds[16], type: "tree" as const, status: "confirmed" as const, depositPaid: 1300, remainingAmount: 3700, totalAmount: 5000, seasonStart: fmtDate(subDays(now, 50)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 55)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[16], treeId: treeIds[17], type: "tree" as const, status: "pending" as const, depositPaid: 1300, remainingAmount: 3700, totalAmount: 5000, seasonStart: fmtDate(addDays(now, 5)), seasonEnd: fmtDate(addMonths(now, 6)), createdAt: fmt(subDays(now, 2)) },
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[15], treeId: treeIds[15], type: "tree" as const, status: "delivered" as const, depositPaid: 1400, remainingAmount: 0, totalAmount: 5500, seasonStart: fmtDate(subDays(now, 180)), seasonEnd: fmtDate(subDays(now, 30)), createdAt: fmt(subDays(now, 185)) },

    // Munnar Tea & Spice reservations
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[20], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 2200, remainingAmount: 6600, totalAmount: 8800, seasonStart: fmtDate(subDays(now, 70)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 75)) },
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[22], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 1200, remainingAmount: 3400, totalAmount: 4600, seasonStart: fmtDate(subDays(now, 40)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 45)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[25], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 1000, remainingAmount: 3000, totalAmount: 4000, seasonStart: fmtDate(subDays(now, 35)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 40)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[24], treeId: null, type: "plot" as const, status: "completed" as const, depositPaid: 1000, remainingAmount: 0, totalAmount: 3800, seasonStart: fmtDate(subDays(now, 180)), seasonEnd: fmtDate(subDays(now, 40)), createdAt: fmt(subDays(now, 185)) },

    // Sahyadri Orchards reservations
    { id: reservationIds[resIdx++], userId: consumerIds[1], plotId: plotIds[26], treeId: null, type: "plot" as const, status: "confirmed" as const, depositPaid: 800, remainingAmount: 2400, totalAmount: 3200, seasonStart: fmtDate(subDays(now, 55)), seasonEnd: fmtDate(addMonths(now, 3)), createdAt: fmt(subDays(now, 60)) },
    { id: reservationIds[resIdx++], userId: consumerIds[3], plotId: plotIds[28], treeId: null, type: "plot" as const, status: "growing" as const, depositPaid: 1000, remainingAmount: 3000, totalAmount: 4000, seasonStart: fmtDate(subDays(now, 30)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 35)) },
    { id: reservationIds[resIdx++], userId: consumerIds[0], plotId: plotIds[29], treeId: null, type: "plot" as const, status: "cancelled" as const, depositPaid: 900, remainingAmount: 2600, totalAmount: 3500, cancelledAt: fmt(subDays(now, 50)), cancellationReason: "Personal reasons", seasonStart: fmtDate(subDays(now, 60)), seasonEnd: fmtDate(addMonths(now, 2)), createdAt: fmt(subDays(now, 65)) },

    // Nilgiri Hills reservations
    { id: reservationIds[resIdx++], userId: consumerIds[4], plotId: plotIds[30], treeId: treeIds[20], type: "tree" as const, status: "confirmed" as const, depositPaid: 900, remainingAmount: 2600, totalAmount: 3500, seasonStart: fmtDate(subDays(now, 20)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 25)) },
    { id: reservationIds[resIdx++], userId: consumerIds[6], plotId: plotIds[30], treeId: treeIds[21], type: "tree" as const, status: "growing" as const, depositPaid: 900, remainingAmount: 2600, totalAmount: 3500, seasonStart: fmtDate(subDays(now, 18)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 23)) },
    { id: reservationIds[resIdx++], userId: consumerIds[5], plotId: plotIds[31], treeId: treeIds[23], type: "tree" as const, status: "confirmed" as const, depositPaid: 800, remainingAmount: 2200, totalAmount: 3000, seasonStart: fmtDate(subDays(now, 15)), seasonEnd: fmtDate(addMonths(now, 4)), createdAt: fmt(subDays(now, 20)) },
    { id: reservationIds[resIdx++], userId: consumerIds[2], plotId: plotIds[34], treeId: treeIds[26], type: "tree" as const, status: "shipped" as const, depositPaid: 800, remainingAmount: 0, totalAmount: 3000, seasonStart: fmtDate(subDays(now, 160)), seasonEnd: fmtDate(subDays(now, 5)), createdAt: fmt(subDays(now, 165)) },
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
      notes: "Kerala specialty greens harvested at baby-leaf stage. Peak freshness.",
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
      shippingCost: 350,
      weight: "18.5 kg",
      address: "42 Koregaon Park, Pune 411001, India",
      createdAt: fmt(subDays(now, 10)),
    },
    {
      id: shipmentIds[1],
      reservationId: reservationIds[6],
      harvestId: harvestIds[1],
      status: "in_transit" as const,
      carrier: "DTDC Express",
      trackingNumber: "D12345678901",
      estimatedDelivery: fmtDate(addDays(now, 2)),
      shippingCost: 550,
      weight: "45.0 kg",
      address: "14 MG Road, Ernakulam, Kochi 682011, Kerala",
      createdAt: fmt(subDays(now, 3)),
    },
    {
      id: shipmentIds[2],
      reservationId: reservationIds[10],
      harvestId: harvestIds[3],
      status: "in_transit" as const,
      carrier: "Blue Dart",
      trackingNumber: "BD98765432101",
      estimatedDelivery: fmtDate(addDays(now, 3)),
      shippingCost: 450,
      weight: "28.0 kg",
      address: "22 Nungambakkam High Road, Chennai 600034, Tamil Nadu",
      createdAt: fmt(subDays(now, 2)),
    },
    {
      id: shipmentIds[3],
      reservationId: reservationIds[13],
      harvestId: harvestIds[4],
      status: "preparing" as const,
      carrier: "Delhivery",
      trackingNumber: "DL12345678IN",
      estimatedDelivery: fmtDate(addDays(now, 7)),
      shippingCost: 600,
      weight: "55.0 kg",
      address: "56 Linking Road, Bandra West, Mumbai 400050, Maharashtra",
      createdAt: fmt(subDays(now, 1)),
    },
    {
      id: shipmentIds[4],
      reservationId: reservationIds[16],
      harvestId: harvestIds[5],
      status: "delivered" as const,
      carrier: "India Post Speed Post",
      trackingNumber: "EE987654321IN",
      estimatedDelivery: fmtDate(subDays(now, 28)),
      actualDelivery: fmtDate(subDays(now, 29)),
      shippingCost: 400,
      weight: "32.0 kg",
      address: "78 Connaught Place, New Delhi 110001",
      createdAt: fmt(subDays(now, 32)),
    },
    {
      id: shipmentIds[5],
      reservationId: reservationIds[9],
      harvestId: harvestIds[2],
      status: "delivered" as const,
      carrier: "Blue Dart",
      trackingNumber: "BD11223344556",
      estimatedDelivery: fmtDate(subDays(now, 45)),
      actualDelivery: fmtDate(subDays(now, 46)),
      shippingCost: 800,
      weight: "120.0 kg",
      address: "12 Jayanagar 4th Block, Bengaluru 560041, Karnataka",
      createdAt: fmt(subDays(now, 50)),
    },
    {
      id: shipmentIds[6],
      reservationId: reservationIds[27],
      harvestId: harvestIds[9],
      status: "in_transit" as const,
      carrier: "DTDC Express",
      trackingNumber: "D99887766554",
      estimatedDelivery: fmtDate(addDays(now, 4)),
      shippingCost: 300,
      weight: "6.0 kg",
      address: "33 Anna Salai, T. Nagar, Chennai 600017, Tamil Nadu",
      createdAt: fmt(subDays(now, 1)),
    },
    {
      id: shipmentIds[7],
      reservationId: reservationIds[25],
      harvestId: harvestIds[8],
      status: "preparing" as const,
      carrier: "Delhivery",
      trackingNumber: null,
      estimatedDelivery: fmtDate(addDays(now, 10)),
      shippingCost: 350,
      weight: "8.5 kg",
      address: "45 Race Course Road, Coimbatore 641018, Tamil Nadu",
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

    // --- Coorg Valley Orchard (7 reviews) ---
    { id: reviewIds[7], userId: consumerIds[0], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Adopting tree APL-001 has been the highlight of my year. The apples arrived in a beautiful wooden crate, each one hand-picked and perfect. The QR code on my tree lets me check on it anytime. Pure magic.", createdAt: fmt(subDays(now, 28)) },
    { id: reviewIds[8], userId: consumerIds[1], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Cox Orange Pippin is a variety I hadn't tasted before. Anita and her family clearly pour their hearts into this orchard. The flavour is extraordinary \u2014 aromatic, complex, nothing like supermarket fruit.", createdAt: fmt(subDays(now, 22)) },
    { id: reviewIds[9], userId: consumerIds[2], farmId: farmIds[1], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 5, comment: "Visited during harvest season and the Coorg scenery was breathtaking. My Honeycrisp tree produced about 45 kg of gorgeous apples. A few had minor cosmetic blemishes but the taste was flawless.", createdAt: fmt(subDays(now, 18)) },
    { id: reviewIds[10], userId: consumerIds[3], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Rented the cider block and Anita even helped me press some of the apples on-site. The Kingston Black juice was the most complex thing I have ever tasted. Already booked for next year.", createdAt: fmt(subDays(now, 14)) },
    { id: reviewIds[11], userId: consumerIds[5], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Bartlett pears ripened slowly and the farm team sent detailed updates with brix readings. When they arrived, they were possibly the best pears I have ever eaten. Buttery, sweet, dripping with juice.", createdAt: fmt(subDays(now, 10)) },
    { id: reviewIds[12], userId: consumerIds[6], farmId: farmIds[1], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 5, comment: "The Comice pear tree is doing well. Updates were consistent and photos were gorgeous. Delivery was a day late but the fruit condition was perfect \u2014 clearly well-packed.", createdAt: fmt(subDays(now, 6)) },
    { id: reviewIds[13], userId: consumerIds[4], farmId: farmIds[1], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Rich, dark, intensely sweet cherries that arrived cool and firm. The tree adoption model makes me feel invested in the orchard's success. Already eyeing the Rainier for next season.", createdAt: fmt(subDays(now, 3)) },

    // --- Konkan Citrus Grove (6 reviews) ---
    { id: reviewIds[14], userId: consumerIds[2], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Nagpur oranges from my adopted tree were a revelation. So sweet I thought there must be added sugar \u2014 but no, just the Konkan sun doing its work. Vikram runs a phenomenal operation.", createdAt: fmt(subDays(now, 26)) },
    { id: reviewIds[15], userId: consumerIds[3], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The slow-ripening approach really pays off. These oranges have layers of flavour \u2014 sweet, tart, floral, all at once. The organic certification shows in the fruit's vitality.", createdAt: fmt(subDays(now, 20)) },
    { id: reviewIds[16], userId: consumerIds[5], farmId: farmIds[2], rating: 4, deliveryRating: 4, qualityRating: 5, freshnessRating: 4, comment: "The pink flesh and complex flavour were everything promised. Lost one star only because I wish the season were longer \u2014 I want these year-round! Fantastic farm-to-door experience.", createdAt: fmt(subDays(now, 16)) },
    { id: reviewIds[17], userId: consumerIds[0], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Easy-peel, seedless, incredibly juicy. I sent a box to my parents and they called within an hour asking how to get their own tree. That says everything.", createdAt: fmt(subDays(now, 11)) },
    { id: reviewIds[18], userId: consumerIds[1], farmId: farmIds[2], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 5, comment: "Thin-skinned, fragrant, and so versatile. I have made preserved lemons, lemon curd, and countless dishes. The tree adoption feels like having a permanent kitchen garden in Konkan.", createdAt: fmt(subDays(now, 7)) },
    { id: reviewIds[19], userId: consumerIds[6], farmId: farmIds[2], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The grove is stunning and the citrus is world-class. Tracking my Satsuma tree via QR code from Pune felt futuristic and fun. The fruit arrived immaculately packed.", createdAt: fmt(subDays(now, 4)) },

    // --- Munnar Tea & Spice Gardens (5 reviews) ---
    { id: reviewIds[20], userId: consumerIds[2], farmId: farmIds[3], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "This is the rice you dream about. Each grain is pearlescent and slightly sticky with a subtle sweetness. The companion planting method is beautiful \u2014 sustainable and effective. Worth every rupee.", createdAt: fmt(subDays(now, 24)) },
    { id: reviewIds[21], userId: consumerIds[4], farmId: farmIds[3], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Popped them out of the pod still warm from blanching and nearly cried. So sweet, so fresh, with that bright green colour you only get from just-picked beans. A transformative snack.", createdAt: fmt(subDays(now, 19)) },
    { id: reviewIds[22], userId: consumerIds[5], farmId: farmIds[3], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 4, comment: "The sweet potatoes were creamy, caramel-like, and incredibly dense. The updates showing the mounding technique were educational too. Shipping to my area took a bit longer.", createdAt: fmt(subDays(now, 13)) },
    { id: reviewIds[23], userId: consumerIds[6], farmId: farmIds[3], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The Kerala herbs I had never cooked with before, and now I cannot imagine my kitchen without them. Delicate, fragrant, and so fresh. The growing guide that came with them was a lovely touch.", createdAt: fmt(subDays(now, 9)) },
    { id: reviewIds[24], userId: consumerIds[3], farmId: farmIds[3], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 4, comment: "The companion planting is fascinating and the weekly photos of the spice gardens were delightful. Rice quality is premium. Would love an option for smaller quantities.", createdAt: fmt(subDays(now, 2)) },

    // --- Sahyadri Orchards (5 reviews) ---
    { id: reviewIds[25], userId: consumerIds[1], farmId: farmIds[4], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The heirloom tomato row delivered jaw-dropping varieties. But beyond the produce, it is the community aspect that shines \u2014 neighbours sharing tips, recipes, and surplus.", createdAt: fmt(subDays(now, 23)) },
    { id: reviewIds[26], userId: consumerIds[3], farmId: farmIds[4], rating: 4, deliveryRating: 3, qualityRating: 4, freshnessRating: 4, comment: "The sunflower and okra combination was genius \u2014 beautiful to look at, delicious to eat. The okra was tender and the sunflower seeds were a bonus. Some deliveries were delayed by weather.", createdAt: fmt(subDays(now, 17)) },
    { id: reviewIds[27], userId: consumerIds[0], farmId: farmIds[4], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 4, comment: "Good quality produce and transparent farming practices. The organic certification gives me confidence. The hot pepper variety was a highlight \u2014 ghost peppers that actually had flavour, not just heat.", createdAt: fmt(subDays(now, 12)) },
    { id: reviewIds[28], userId: consumerIds[4], farmId: farmIds[4], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Growing up in Maharashtra, fresh kokum and cashew mean home. These were plump, earthy, and cooked up beautifully. The nitrogen-fixing rotation is smart farming. Anita is doing incredible work.", createdAt: fmt(subDays(now, 8)) },
    { id: reviewIds[29], userId: consumerIds[6], farmId: farmIds[4], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "The herb and pollinator border is such a thoughtful design. My basil and oregano arrived fragrant and vibrant. Knowing they supported local bee populations made every meal feel meaningful.", createdAt: fmt(subDays(now, 3)) },

    // --- Nilgiri Hills Estate (5 reviews) ---
    { id: reviewIds[30], userId: consumerIds[4], farmId: farmIds[5], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Altitude makes all the difference. These blueberries were the fattest, juiciest, most intensely flavoured I have ever eaten. They arrived in a gorgeous wooden punnet with the farm's stamp. Perfection.", createdAt: fmt(subDays(now, 21)) },
    { id: reviewIds[31], userId: consumerIds[6], farmId: farmIds[5], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Everything about Nilgiri Hills Estate is meticulous \u2014 from the numbered bushes to the perfectly timed harvest updates. But the berries themselves taste wild and untamed. Best of both worlds.", createdAt: fmt(subDays(now, 15)) },
    { id: reviewIds[32], userId: consumerIds[5], farmId: farmIds[5], rating: 4, deliveryRating: 3, qualityRating: 5, freshnessRating: 4, comment: "Deep red, fragrant, and delicate. These are the kind of raspberries that collapse on your tongue. They do not travel well so I appreciated the careful insulated packaging. A few crushed but forgivable.", createdAt: fmt(subDays(now, 10)) },
    { id: reviewIds[33], userId: consumerIds[2], farmId: farmIds[5], rating: 5, deliveryRating: 5, qualityRating: 5, freshnessRating: 5, comment: "Received a gorgeous batch of green and red gooseberries and made the best jam of my life. The tartness was perfect for preserving. The recipe card included was a thoughtful bonus.", createdAt: fmt(subDays(now, 6)) },
    { id: reviewIds[34], userId: consumerIds[3], farmId: farmIds[5], rating: 4, deliveryRating: 4, qualityRating: 4, freshnessRating: 4, comment: "The Nilgiri Hills setting is spectacular and the berries match the scenery. Wild strawberries were tiny but explosively flavourful. Would love to see a mixed berry subscription option.", createdAt: fmt(subDays(now, 1)) },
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
    { id: productIds[0], farmId: farmIds[0], farmerId: farmerIds[0], name: "Organic Heirloom Tomato Mix", description: "A vibrant 2kg box of mixed heirloom tomatoes \u2014 Cherokee Purple, Brandywine, Green Zebra, and Black Krim. Sun-ripened on the vine.", category: "vegetables", pricePerUnit: 350, serviceFee: 50, shippingEstimate: 100, totalPrice: 500, unit: "kg", availableQuantity: 50, isOrganic: true, harvestDate: fmtDate(subDays(now, 3)), image: cropCloseups.tomatoes[0], status: "available" as const, createdAt: fmt(subDays(now, 60)) },
    { id: productIds[1], farmId: farmIds[0], farmerId: farmerIds[0], name: "Fresh Herb Bundle", description: "A generous bunch of hand-picked basil, cilantro, mint, and lemongrass. Fragrant and just-harvested.", category: "herbs", pricePerUnit: 150, serviceFee: 30, shippingEstimate: 70, totalPrice: 250, unit: "bundle", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.herbs[0], status: "available" as const, createdAt: fmt(subDays(now, 55)) },
    { id: productIds[2], farmId: farmIds[0], farmerId: farmerIds[0], name: "Alphonso Mango Box (6 pcs)", description: "Six premium Alphonso mangoes, hand-selected at peak ripeness. The king of mangoes from Konkan.", category: "fruit", pricePerUnit: 600, serviceFee: 80, shippingEstimate: 120, totalPrice: 800, unit: "box", availableQuantity: 20, isOrganic: true, harvestDate: fmtDate(subDays(now, 2)), image: cropCloseups.mango[0], status: "available" as const, createdAt: fmt(subDays(now, 40)) },
    { id: productIds[3], farmId: farmIds[0], farmerId: farmerIds[0], name: "Mixed Organic Vegetable Box", description: "A seasonal surprise box with 5kg of mixed organic vegetables. Contents vary weekly based on harvest.", category: "vegetables", pricePerUnit: 500, serviceFee: 70, shippingEstimate: 130, totalPrice: 700, unit: "box", availableQuantity: 40, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.vegetables[0], status: "available" as const, createdAt: fmt(subDays(now, 30)) },

    // Coorg Valley Orchard (4 products)
    { id: productIds[4], farmId: farmIds[1], farmerId: farmerIds[1], name: "Heritage Apple Sampler", description: "A 3kg box featuring 6 heritage varieties: Gravenstein, Cox, Northern Spy, Honeycrisp, Fuji, and Braeburn.", category: "fruit", pricePerUnit: 500, serviceFee: 70, shippingEstimate: 130, totalPrice: 700, unit: "box", availableQuantity: 35, isOrganic: true, harvestDate: fmtDate(subDays(now, 5)), image: cropCloseups.apples[0], status: "available" as const, createdAt: fmt(subDays(now, 50)) },
    { id: productIds[5], farmId: farmIds[1], farmerId: farmerIds[1], name: "Fresh-Pressed Apple Cider (1L)", description: "Unfiltered, unpasteurised apple cider pressed from our Kingston Black and Dabinett varieties. Complex and tannic.", category: "beverages", pricePerUnit: 400, serviceFee: 50, shippingEstimate: 100, totalPrice: 550, unit: "bottle", availableQuantity: 25, isOrganic: true, harvestDate: fmtDate(subDays(now, 7)), image: produceShots[2], status: "available" as const, createdAt: fmt(subDays(now, 45)) },
    { id: productIds[6], farmId: farmIds[1], farmerId: farmerIds[1], name: "Bartlett Pear Box (3kg)", description: "Ripe Bartlett pears, buttery and sweet. Perfect for eating fresh, baking, or making preserves.", category: "fruit", pricePerUnit: 450, serviceFee: 60, shippingEstimate: 90, totalPrice: 600, unit: "box", availableQuantity: 20, isOrganic: true, harvestDate: fmtDate(subDays(now, 4)), image: cropCloseups.apples[1], status: "available" as const, createdAt: fmt(subDays(now, 35)) },
    { id: productIds[7], farmId: farmIds[1], farmerId: farmerIds[1], name: "Dried Apple Rings (500g)", description: "Slowly dehydrated heritage apple rings. No added sugar, no preservatives. A healthy, sweet snack.", category: "dried_goods", pricePerUnit: 300, serviceFee: 40, shippingEstimate: 60, totalPrice: 400, unit: "bag", availableQuantity: 45, isOrganic: true, image: produceShots[4], status: "available" as const, createdAt: fmt(subDays(now, 20)) },

    // Konkan Citrus Grove (4 products)
    { id: productIds[8], farmId: farmIds[2], farmerId: farmerIds[2], name: "Nagpur Orange Box (5kg)", description: "Sun-ripened Nagpur oranges from the Konkan coast. Seedless, sweet, and bursting with juice. Peak season selection.", category: "fruit", pricePerUnit: 500, serviceFee: 70, shippingEstimate: 130, totalPrice: 700, unit: "box", availableQuantity: 60, isOrganic: true, harvestDate: fmtDate(subDays(now, 3)), image: cropCloseups.oranges[0], status: "available" as const, createdAt: fmt(subDays(now, 55)) },
    { id: productIds[9], farmId: farmIds[2], farmerId: farmerIds[2], name: "Meyer Lemon Bag (2kg)", description: "Thin-skinned Meyer lemons, sweeter and more floral than standard lemons. Ideal for cooking and drinks.", category: "fruit", pricePerUnit: 300, serviceFee: 40, shippingEstimate: 60, totalPrice: 400, unit: "bag", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 2)), image: cropCloseups.oranges[1], status: "available" as const, createdAt: fmt(subDays(now, 42)) },
    { id: productIds[10], farmId: farmIds[2], farmerId: farmerIds[2], name: "Kinnow Crate (3kg)", description: "Easy-peel Kinnow tangerines, seedless and incredibly sweet. A favourite for lunchboxes and snacking.", category: "fruit", pricePerUnit: 400, serviceFee: 50, shippingEstimate: 100, totalPrice: 550, unit: "crate", availableQuantity: 40, isOrganic: true, harvestDate: fmtDate(subDays(now, 4)), image: cropCloseups.oranges[2], status: "available" as const, createdAt: fmt(subDays(now, 30)) },
    { id: productIds[11], farmId: farmIds[2], farmerId: farmerIds[2], name: "Blood Orange Marmalade (340g)", description: "Small-batch marmalade made from our Moro blood oranges. Bittersweet with a stunning ruby colour.", category: "preserves", pricePerUnit: 250, serviceFee: 30, shippingEstimate: 70, totalPrice: 350, unit: "jar", availableQuantity: 50, isOrganic: true, image: produceShots[1], status: "available" as const, createdAt: fmt(subDays(now, 18)) },

    // Munnar Tea & Spice Gardens (4 products)
    { id: productIds[12], farmId: farmIds[3], farmerId: farmerIds[0], name: "Premium Sona Masoori Rice (5kg)", description: "Single-origin Sona Masoori rice from our organic paddies. Pearlescent grains with subtle sweetness.", category: "grains", pricePerUnit: 800, serviceFee: 100, shippingEstimate: 200, totalPrice: 1100, unit: "bag", availableQuantity: 25, isOrganic: true, harvestDate: fmtDate(subDays(now, 10)), image: cropCloseups.rice[0], status: "available" as const, createdAt: fmt(subDays(now, 48)) },
    { id: productIds[13], farmId: farmIds[3], farmerId: farmerIds[0], name: "Fresh Green Beans (1kg)", description: "Young green beans harvested at peak sweetness. Steam for 3 minutes, sprinkle with sea salt. Pure flavour.", category: "vegetables", pricePerUnit: 200, serviceFee: 30, shippingEstimate: 70, totalPrice: 300, unit: "kg", availableQuantity: 20, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.vegetables[0], status: "available" as const, createdAt: fmt(subDays(now, 35)) },
    { id: productIds[14], farmId: farmIds[3], farmerId: farmerIds[0], name: "Organic Sweet Potato (3kg)", description: "Sweet potatoes with creamy, caramel-like flesh. Incredible roasted or in curries.", category: "vegetables", pricePerUnit: 300, serviceFee: 40, shippingEstimate: 80, totalPrice: 420, unit: "bag", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 3)), image: cropCloseups.vegetables[2], status: "available" as const, createdAt: fmt(subDays(now, 22)) },
    { id: productIds[15], farmId: farmIds[3], farmerId: farmerIds[0], name: "Kerala Spice & Herb Pack", description: "Fresh-cut Kerala herbs \u2014 curry leaves, lemongrass, and holy basil. Essential for authentic South Indian cuisine.", category: "herbs", pricePerUnit: 180, serviceFee: 25, shippingEstimate: 45, totalPrice: 250, unit: "pack", availableQuantity: 15, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.herbs[1], status: "available" as const, createdAt: fmt(subDays(now, 10)) },

    // Sahyadri Orchards (3 products)
    { id: productIds[16], farmId: farmIds[4], farmerId: farmerIds[1], name: "Heirloom Tomato Chutney (500ml)", description: "Fresh chutney made from our Cherokee Purple tomatoes, green chillies, and cilantro. Medium heat, maximum flavour.", category: "preserves", pricePerUnit: 200, serviceFee: 30, shippingEstimate: 70, totalPrice: 300, unit: "jar", availableQuantity: 35, isOrganic: true, image: cropCloseups.tomatoes[2], status: "available" as const, createdAt: fmt(subDays(now, 38)) },
    { id: productIds[17], farmId: farmIds[4], farmerId: farmerIds[1], name: "Ghost Pepper Hot Sauce (150ml)", description: "Not for the faint-hearted. Bhut jolokia peppers fermented for 6 months. Fiery with surprising depth.", category: "preserves", pricePerUnit: 350, serviceFee: 40, shippingEstimate: 60, totalPrice: 450, unit: "bottle", availableQuantity: 20, isOrganic: true, image: cropCloseups.vegetables[2], status: "available" as const, createdAt: fmt(subDays(now, 25)) },
    { id: productIds[18], farmId: farmIds[4], farmerId: farmerIds[1], name: "Dried Black-Eyed Peas (2kg)", description: "Sun-dried, hand-sorted black-eyed peas. A pantry staple, rich in protein and fibre.", category: "dried_goods", pricePerUnit: 250, serviceFee: 30, shippingEstimate: 70, totalPrice: 350, unit: "bag", availableQuantity: 40, isOrganic: true, image: produceShots[3], status: "available" as const, createdAt: fmt(subDays(now, 15)) },

    // Nilgiri Hills Estate (3 products)
    { id: productIds[19], farmId: farmIds[5], farmerId: farmerIds[2], name: "Nilgiri Blueberry Punnet (500g)", description: "Hand-picked highbush blueberries from 2,000m altitude. Fat, dusky, and bursting with concentrated flavour.", category: "fruit", pricePerUnit: 500, serviceFee: 70, shippingEstimate: 130, totalPrice: 700, unit: "punnet", availableQuantity: 30, isOrganic: true, harvestDate: fmtDate(subDays(now, 2)), image: cropCloseups.berries[0], status: "available" as const, createdAt: fmt(subDays(now, 32)) },
    { id: productIds[20], farmId: farmIds[5], farmerId: farmerIds[2], name: "Heritage Raspberry Box (400g)", description: "Delicate heritage red raspberries in insulated packaging. Fragrant and deeply coloured.", category: "fruit", pricePerUnit: 450, serviceFee: 50, shippingEstimate: 100, totalPrice: 600, unit: "box", availableQuantity: 25, isOrganic: true, harvestDate: fmtDate(subDays(now, 1)), image: cropCloseups.berries[1], status: "available" as const, createdAt: fmt(subDays(now, 20)) },
    { id: productIds[21], farmId: farmIds[5], farmerId: farmerIds[2], name: "Mixed Berry Jam Trio", description: "Three 200g jars: blueberry, raspberry, and gooseberry. Made with Nilgiri mountain berries and jaggery.", category: "preserves", pricePerUnit: 600, serviceFee: 80, shippingEstimate: 120, totalPrice: 800, unit: "set", availableQuantity: 40, isOrganic: true, image: produceShots[5], status: "available" as const, createdAt: fmt(subDays(now, 8)) },
  ]

  await db.insert(products).values(productsData)

  // =========================================================================
  // ORDERS (8 total, various statuses)
  // Schema: id, userId, status, subtotal, serviceFee, shippingCost,
  //         totalAmount, shippingAddress, notes, createdAt
  // =========================================================================

  const ordersData = [
    { id: orderIds[0], userId: consumerIds[0], status: "delivered" as const, subtotal: 2300, serviceFee: 250, shippingCost: 350, totalAmount: 2900, shippingAddress: "42 Koregaon Park, Pune 411001, Maharashtra", createdAt: fmt(subDays(now, 28)) },
    { id: orderIds[1], userId: consumerIds[1], status: "shipped" as const, subtotal: 1800, serviceFee: 200, shippingCost: 300, totalAmount: 2300, shippingAddress: "14 MG Road, Ernakulam, Kochi 682011, Kerala", createdAt: fmt(subDays(now, 14)) },
    { id: orderIds[2], userId: consumerIds[2], status: "preparing" as const, subtotal: 3500, serviceFee: 400, shippingCost: 600, totalAmount: 4500, shippingAddress: "33 Anna Salai, T. Nagar, Chennai 600017, Tamil Nadu", createdAt: fmt(subDays(now, 5)) },
    { id: orderIds[3], userId: consumerIds[3], status: "delivered" as const, subtotal: 1650, serviceFee: 200, shippingCost: 350, totalAmount: 2200, shippingAddress: "78 Connaught Place, New Delhi 110001", createdAt: fmt(subDays(now, 42)) },
    { id: orderIds[4], userId: consumerIds[4], status: "pending" as const, subtotal: 1700, serviceFee: 200, shippingCost: 350, totalAmount: 2250, shippingAddress: "22 Nungambakkam High Road, Chennai 600034, Tamil Nadu", createdAt: fmt(subDays(now, 2)) },
    { id: orderIds[5], userId: consumerIds[5], status: "delivered" as const, subtotal: 1500, serviceFee: 150, shippingCost: 300, totalAmount: 1950, shippingAddress: "56 Linking Road, Bandra West, Mumbai 400050, Maharashtra", createdAt: fmt(subDays(now, 35)) },
    { id: orderIds[6], userId: consumerIds[6], status: "cancelled" as const, subtotal: 1400, serviceFee: 150, shippingCost: 250, totalAmount: 1800, shippingAddress: "45 Race Course Road, Coimbatore 641018, Tamil Nadu", createdAt: fmt(subDays(now, 20)) },
    { id: orderIds[7], userId: consumerIds[2], status: "shipped" as const, subtotal: 1900, serviceFee: 200, shippingCost: 350, totalAmount: 2450, shippingAddress: "12 Jayanagar 4th Block, Bengaluru 560041, Karnataka", createdAt: fmt(subDays(now, 8)) },
  ]

  await db.insert(orders).values(ordersData)

  // =========================================================================
  // ORDER ITEMS (20 total, 1-4 per order)
  // Schema: id, orderId, productId, quantity, unitPrice, totalPrice
  // =========================================================================

  let oiIdx = 0

  const orderItemsData = [
    // Order 0 (delivered, ₹2,900): 3 items from Green Valley
    { id: orderItemIds[oiIdx++], orderId: orderIds[0], productId: productIds[0], quantity: 2, unitPrice: 500, totalPrice: 1000 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[0], productId: productIds[1], quantity: 2, unitPrice: 250, totalPrice: 500 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[0], productId: productIds[2], quantity: 1, unitPrice: 800, totalPrice: 800 },

    // Order 1 (shipped, ₹2,300): 2 items from Coorg Valley
    { id: orderItemIds[oiIdx++], orderId: orderIds[1], productId: productIds[4], quantity: 1, unitPrice: 700, totalPrice: 700 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[1], productId: productIds[5], quantity: 2, unitPrice: 550, totalPrice: 1100 },

    // Order 2 (preparing, ₹4,500): 4 items — mixed farms
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[19], quantity: 2, unitPrice: 700, totalPrice: 1400 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[20], quantity: 1, unitPrice: 600, totalPrice: 600 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[21], quantity: 1, unitPrice: 800, totalPrice: 800 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[2], productId: productIds[8], quantity: 1, unitPrice: 700, totalPrice: 700 },

    // Order 3 (delivered, ₹2,200): 3 items from Konkan Citrus
    { id: orderItemIds[oiIdx++], orderId: orderIds[3], productId: productIds[8], quantity: 1, unitPrice: 700, totalPrice: 700 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[3], productId: productIds[9], quantity: 1, unitPrice: 400, totalPrice: 400 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[3], productId: productIds[10], quantity: 1, unitPrice: 550, totalPrice: 550 },

    // Order 4 (pending, ₹2,250): 2 items from Coorg Valley + Munnar
    { id: orderItemIds[oiIdx++], orderId: orderIds[4], productId: productIds[6], quantity: 1, unitPrice: 600, totalPrice: 600 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[4], productId: productIds[12], quantity: 1, unitPrice: 1100, totalPrice: 1100 },

    // Order 5 (delivered, ₹1,950): 2 items from Konkan Citrus
    { id: orderItemIds[oiIdx++], orderId: orderIds[5], productId: productIds[9], quantity: 2, unitPrice: 400, totalPrice: 800 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[5], productId: productIds[11], quantity: 2, unitPrice: 350, totalPrice: 700 },

    // Order 6 (cancelled, ₹1,800): 1 item
    { id: orderItemIds[oiIdx++], orderId: orderIds[6], productId: productIds[19], quantity: 2, unitPrice: 700, totalPrice: 1400 },

    // Order 7 (shipped, ₹2,450): 3 items from Munnar
    { id: orderItemIds[oiIdx++], orderId: orderIds[7], productId: productIds[12], quantity: 1, unitPrice: 1100, totalPrice: 1100 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[7], productId: productIds[13], quantity: 1, unitPrice: 300, totalPrice: 300 },
    { id: orderItemIds[oiIdx++], orderId: orderIds[7], productId: productIds[15], quantity: 2, unitPrice: 250, totalPrice: 500 },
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
