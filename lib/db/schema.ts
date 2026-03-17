import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core"

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  role: text("role", { enum: ["consumer", "farmer"] }).default("consumer"),
  avatar: text("avatar"),
  phone: text("phone"),
  address: text("address"),
  createdAt: text("created_at").notNull(),
})

export const farms = sqliteTable("farms", {
  id: text("id").primaryKey(),
  farmerId: text("farmer_id")
    .notNull()
    .references(() => users.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  images: text("images").notNull(), // JSON array
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  isOrganic: integer("is_organic", { mode: "boolean" }).default(true),
  certifications: text("certifications"), // JSON
  farmSize: text("farm_size"),
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  createdAt: text("created_at").notNull(),
})

export const plots = sqliteTable("plots", {
  id: text("id").primaryKey(),
  farmId: text("farm_id")
    .notNull()
    .references(() => farms.id),
  name: text("name").notNull(),
  size: text("size").notNull(),
  cropType: text("crop_type").notNull(),
  season: text("season").notNull(),
  farmPrice: real("farm_price").notNull(),
  serviceFee: real("service_fee").notNull(),
  shippingEstimate: real("shipping_estimate").notNull(),
  priceTotal: real("price_total").notNull(),
  depositAmount: real("deposit_amount").notNull(),
  status: text("status", {
    enum: ["available", "reserved", "growing", "harvesting", "completed"],
  }).default("available"),
  estimatedHarvestDate: text("estimated_harvest_date"),
  estimatedDeliveryDate: text("estimated_delivery_date"),
  image: text("image"),
  createdAt: text("created_at").notNull(),
})

export const trees = sqliteTable("trees", {
  id: text("id").primaryKey(),
  farmId: text("farm_id")
    .notNull()
    .references(() => farms.id),
  treeType: text("tree_type").notNull(),
  treeNumber: text("tree_number").notNull(),
  qrCode: text("qr_code").notNull().unique(),
  estimatedYield: text("estimated_yield"),
  age: text("age"),
  farmPrice: real("farm_price").notNull(),
  serviceFee: real("service_fee").notNull(),
  shippingEstimate: real("shipping_estimate").notNull(),
  pricePerSeason: real("price_per_season").notNull(),
  depositAmount: real("deposit_amount").notNull(),
  status: text("status", {
    enum: ["available", "rented", "fruiting", "harvesting", "dormant"],
  }).default("available"),
  harvestMonth: text("harvest_month"),
  image: text("image"),
  createdAt: text("created_at").notNull(),
})

export const reservations = sqliteTable("reservations", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  plotId: text("plot_id").references(() => plots.id),
  treeId: text("tree_id").references(() => trees.id),
  type: text("type", { enum: ["plot", "tree"] }).notNull(),
  status: text("status", {
    enum: [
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
    ],
  }).default("pending"),
  depositPaid: real("deposit_paid").notNull(),
  remainingAmount: real("remaining_amount").notNull(),
  totalAmount: real("total_amount").notNull(),
  adjustedAmount: real("adjusted_amount"),
  creditAmount: real("credit_amount"),
  seasonStart: text("season_start").notNull(),
  seasonEnd: text("season_end").notNull(),
  cancelledAt: text("cancelled_at"),
  cancellationReason: text("cancellation_reason"),
  notes: text("notes"),
  createdAt: text("created_at").notNull(),
})

export const cropUpdates = sqliteTable("crop_updates", {
  id: text("id").primaryKey(),
  reservationId: text("reservation_id")
    .notNull()
    .references(() => reservations.id),
  type: text("type", { enum: ["update", "milestone", "issue"] }).default(
    "update"
  ),
  status: text("status").notNull(),
  title: text("title").notNull(),
  notes: text("notes"),
  photos: text("photos"), // JSON
  growthPercentage: integer("growth_percentage"),
  createdAt: text("created_at").notNull(),
})

export const harvests = sqliteTable("harvests", {
  id: text("id").primaryKey(),
  reservationId: text("reservation_id")
    .notNull()
    .references(() => reservations.id),
  yieldAmount: text("yield_amount").notNull(),
  quality: text("quality", {
    enum: ["premium", "standard", "mixed"],
  }).notNull(),
  harvestDate: text("harvest_date").notNull(),
  shipDate: text("ship_date"),
  notes: text("notes"),
  photos: text("photos"), // JSON
  createdAt: text("created_at").notNull(),
})

export const shipments = sqliteTable("shipments", {
  id: text("id").primaryKey(),
  harvestId: text("harvest_id")
    .notNull()
    .references(() => harvests.id),
  reservationId: text("reservation_id")
    .notNull()
    .references(() => reservations.id),
  trackingNumber: text("tracking_number"),
  carrier: text("carrier"),
  status: text("status", {
    enum: [
      "preparing",
      "picked_up",
      "in_transit",
      "out_for_delivery",
      "delivered",
    ],
  }).default("preparing"),
  estimatedDelivery: text("estimated_delivery"),
  actualDelivery: text("actual_delivery"),
  shippingCost: real("shipping_cost"),
  weight: text("weight"),
  address: text("address").notNull(),
  issueReported: integer("issue_reported", { mode: "boolean" }).default(false),
  issueDescription: text("issue_description"),
  createdAt: text("created_at").notNull(),
})

export const reviews = sqliteTable("reviews", {
  id: text("id").primaryKey(),
  farmId: text("farm_id")
    .notNull()
    .references(() => farms.id),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  rating: integer("rating").notNull(),
  deliveryRating: integer("delivery_rating"),
  qualityRating: integer("quality_rating"),
  freshnessRating: integer("freshness_rating"),
  comment: text("comment"),
  createdAt: text("created_at").notNull(),
})

export const products = sqliteTable("products", {
  id: text("id").primaryKey(),
  farmId: text("farm_id")
    .notNull()
    .references(() => farms.id),
  farmerId: text("farmer_id")
    .notNull()
    .references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  unit: text("unit").notNull(),
  pricePerUnit: real("price_per_unit").notNull(),
  serviceFee: real("service_fee").notNull(),
  shippingEstimate: real("shipping_estimate").notNull(),
  totalPrice: real("total_price").notNull(),
  availableQuantity: integer("available_quantity").notNull(),
  isOrganic: integer("is_organic", { mode: "boolean" }).default(true),
  harvestDate: text("harvest_date"),
  bestBefore: text("best_before"),
  image: text("image"),
  status: text("status", {
    enum: ["available", "low_stock", "sold_out"],
  }).default("available"),
  createdAt: text("created_at").notNull(),
})

export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  status: text("status", {
    enum: [
      "pending",
      "confirmed",
      "preparing",
      "shipped",
      "delivered",
      "cancelled",
    ],
  }).default("pending"),
  subtotal: real("subtotal").notNull(),
  serviceFee: real("service_fee").notNull(),
  shippingCost: real("shipping_cost").notNull(),
  totalAmount: real("total_amount").notNull(),
  shippingAddress: text("shipping_address").notNull(),
  notes: text("notes"),
  createdAt: text("created_at").notNull(),
})

export const orderItems = sqliteTable("order_items", {
  id: text("id").primaryKey(),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id),
  productId: text("product_id")
    .notNull()
    .references(() => products.id),
  quantity: integer("quantity").notNull(),
  unitPrice: real("unit_price").notNull(),
  totalPrice: real("total_price").notNull(),
})
