import type { InferSelectModel } from "drizzle-orm"
import type {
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
} from "./db/schema"

// Base entity types inferred from Drizzle schema
export type User = InferSelectModel<typeof users>
export type Farm = InferSelectModel<typeof farms>
export type Plot = InferSelectModel<typeof plots>
export type Tree = InferSelectModel<typeof trees>
export type Reservation = InferSelectModel<typeof reservations>
export type CropUpdate = InferSelectModel<typeof cropUpdates>
export type Harvest = InferSelectModel<typeof harvests>
export type Shipment = InferSelectModel<typeof shipments>
export type Review = InferSelectModel<typeof reviews>
export type Product = InferSelectModel<typeof products>
export type Order = InferSelectModel<typeof orders>
export type OrderItem = InferSelectModel<typeof orderItems>

// Composite types for detailed views

export type FarmWithDetails = Farm & {
  farmer: User
  plots: Plot[]
  trees: Tree[]
  reviews: Review[]
}

export type ReservationWithDetails = Reservation & {
  plot: Plot | null
  tree: Tree | null
  farm: Farm
  updates: CropUpdate[]
  harvest: Harvest | null
  shipment: Shipment | null
}

export type HarvestWithDetails = Harvest & {
  reservation: Reservation
  shipment: Shipment | null
}

export type ShipmentWithDetails = Shipment & {
  harvest: Harvest
  reservation: ReservationWithDetails
}

export type OrderWithItems = Order & {
  items: (OrderItem & {
    product: Product
  })[]
}

export type ProductWithFarm = Product & {
  farm: Farm
  farmer: User
}

export type ReviewWithUser = Review & {
  user: User
}

export type FarmListItem = Pick<
  Farm,
  | "id"
  | "name"
  | "location"
  | "images"
  | "rating"
  | "reviewCount"
  | "isOrganic"
  | "isActive"
> & {
  farmer: Pick<User, "id" | "name" | "avatar">
  plotCount: number
  treeCount: number
}

export type ReservationListItem = Pick<
  Reservation,
  | "id"
  | "type"
  | "status"
  | "totalAmount"
  | "depositPaid"
  | "seasonStart"
  | "seasonEnd"
  | "createdAt"
> & {
  farm: Pick<Farm, "id" | "name" | "location">
  plot: Pick<Plot, "id" | "name" | "cropType"> | null
  tree: Pick<Tree, "id" | "treeType" | "treeNumber"> | null
}
