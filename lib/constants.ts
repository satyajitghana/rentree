// Plot statuses
export const plotStatuses = [
  "available",
  "reserved",
  "growing",
  "harvesting",
  "completed",
] as const
export type PlotStatus = (typeof plotStatuses)[number]

// Tree statuses
export const treeStatuses = [
  "available",
  "rented",
  "fruiting",
  "harvesting",
  "dormant",
] as const
export type TreeStatus = (typeof treeStatuses)[number]

// Reservation statuses
export const reservationStatuses = [
  "pending",
  "confirmed",
  "growing",
  "ready_to_harvest",
  "harvested",
  "shipped",
  "delivered",
  "completed",
  "cancelled",
  "issue_reported",
] as const
export type ReservationStatus = (typeof reservationStatuses)[number]

// Shipment statuses
export const shipmentStatuses = [
  "preparing",
  "picked_up",
  "in_transit",
  "out_for_delivery",
  "delivered",
] as const
export type ShipmentStatus = (typeof shipmentStatuses)[number]

// Order statuses
export const orderStatuses = [
  "pending",
  "confirmed",
  "preparing",
  "shipped",
  "delivered",
  "cancelled",
] as const
export type OrderStatus = (typeof orderStatuses)[number]

// Product statuses
export const productStatuses = [
  "available",
  "low_stock",
  "sold_out",
] as const
export type ProductStatus = (typeof productStatuses)[number]

// Crop update types
export const cropUpdateTypes = ["update", "milestone", "issue"] as const
export type CropUpdateType = (typeof cropUpdateTypes)[number]

// Quality grades
export const qualityGrades = ["premium", "standard", "mixed"] as const
export type QualityGrade = (typeof qualityGrades)[number]

// User roles
export const userRoles = ["consumer", "farmer"] as const
export type UserRole = (typeof userRoles)[number]

// Reservation types
export const reservationTypes = ["plot", "tree"] as const
export type ReservationType = (typeof reservationTypes)[number]

// Crop types organized by category
export const cropTypes = {
  vegetables: [
    "Tomatoes",
    "Peppers",
    "Cucumbers",
    "Lettuce",
    "Spinach",
    "Kale",
    "Carrots",
    "Potatoes",
    "Onions",
    "Garlic",
    "Broccoli",
    "Cauliflower",
    "Zucchini",
    "Eggplant",
    "Green Beans",
    "Peas",
    "Corn",
    "Radishes",
    "Beets",
    "Cabbage",
  ],
  fruits: [
    "Strawberries",
    "Blueberries",
    "Raspberries",
    "Watermelon",
    "Cantaloupe",
    "Pumpkins",
    "Squash",
  ],
  herbs: [
    "Basil",
    "Cilantro",
    "Parsley",
    "Mint",
    "Rosemary",
    "Thyme",
    "Oregano",
    "Dill",
    "Chives",
    "Sage",
  ],
  grains: [
    "Wheat",
    "Rice",
    "Oats",
    "Barley",
    "Quinoa",
  ],
  legumes: [
    "Soybeans",
    "Lentils",
    "Chickpeas",
    "Black Beans",
    "Pinto Beans",
  ],
} as const

export const cropTypesList = Object.values(cropTypes).flat()

// Seasons
export const seasons = ["spring", "summer", "fall", "winter"] as const
export type Season = (typeof seasons)[number]

// Harvest months
export const harvestMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const
export type HarvestMonth = (typeof harvestMonths)[number]

// Product categories
export const productCategories = [
  "Vegetables",
  "Fruits",
  "Herbs",
  "Grains",
  "Legumes",
  "Dairy",
  "Eggs",
  "Honey",
  "Preserves",
  "Baked Goods",
  "Other",
] as const
export type ProductCategory = (typeof productCategories)[number]

// Status label maps for display
export const reservationStatusLabels: Record<ReservationStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  growing: "Growing",
  ready_to_harvest: "Ready to Harvest",
  harvested: "Harvested",
  shipped: "Shipped",
  delivered: "Delivered",
  completed: "Completed",
  cancelled: "Cancelled",
  issue_reported: "Issue Reported",
}

export const shipmentStatusLabels: Record<ShipmentStatus, string> = {
  preparing: "Preparing",
  picked_up: "Picked Up",
  in_transit: "In Transit",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
}
