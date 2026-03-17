CREATE TABLE `crop_updates` (
	`id` text PRIMARY KEY NOT NULL,
	`reservation_id` text NOT NULL,
	`type` text DEFAULT 'update',
	`status` text NOT NULL,
	`title` text NOT NULL,
	`notes` text,
	`photos` text,
	`growth_percentage` integer,
	`created_at` text NOT NULL,
	FOREIGN KEY (`reservation_id`) REFERENCES `reservations`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `farms` (
	`id` text PRIMARY KEY NOT NULL,
	`farmer_id` text NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL,
	`location` text NOT NULL,
	`latitude` real,
	`longitude` real,
	`images` text NOT NULL,
	`rating` real DEFAULT 0,
	`review_count` integer DEFAULT 0,
	`is_organic` integer DEFAULT true,
	`certifications` text,
	`farm_size` text,
	`is_active` integer DEFAULT true,
	`created_at` text NOT NULL,
	FOREIGN KEY (`farmer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `harvests` (
	`id` text PRIMARY KEY NOT NULL,
	`reservation_id` text NOT NULL,
	`yield_amount` text NOT NULL,
	`quality` text NOT NULL,
	`harvest_date` text NOT NULL,
	`ship_date` text,
	`notes` text,
	`photos` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`reservation_id`) REFERENCES `reservations`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `order_items` (
	`id` text PRIMARY KEY NOT NULL,
	`order_id` text NOT NULL,
	`product_id` text NOT NULL,
	`quantity` integer NOT NULL,
	`unit_price` real NOT NULL,
	`total_price` real NOT NULL,
	FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`status` text DEFAULT 'pending',
	`subtotal` real NOT NULL,
	`service_fee` real NOT NULL,
	`shipping_cost` real NOT NULL,
	`total_amount` real NOT NULL,
	`shipping_address` text NOT NULL,
	`notes` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `plots` (
	`id` text PRIMARY KEY NOT NULL,
	`farm_id` text NOT NULL,
	`name` text NOT NULL,
	`size` text NOT NULL,
	`crop_type` text NOT NULL,
	`season` text NOT NULL,
	`farm_price` real NOT NULL,
	`service_fee` real NOT NULL,
	`shipping_estimate` real NOT NULL,
	`price_total` real NOT NULL,
	`deposit_amount` real NOT NULL,
	`status` text DEFAULT 'available',
	`estimated_harvest_date` text,
	`estimated_delivery_date` text,
	`image` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`farm_id`) REFERENCES `farms`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` text PRIMARY KEY NOT NULL,
	`farm_id` text NOT NULL,
	`farmer_id` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`category` text NOT NULL,
	`unit` text NOT NULL,
	`price_per_unit` real NOT NULL,
	`service_fee` real NOT NULL,
	`shipping_estimate` real NOT NULL,
	`total_price` real NOT NULL,
	`available_quantity` integer NOT NULL,
	`is_organic` integer DEFAULT true,
	`harvest_date` text,
	`best_before` text,
	`image` text,
	`status` text DEFAULT 'available',
	`created_at` text NOT NULL,
	FOREIGN KEY (`farm_id`) REFERENCES `farms`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`farmer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `reservations` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`plot_id` text,
	`tree_id` text,
	`type` text NOT NULL,
	`status` text DEFAULT 'pending',
	`deposit_paid` real NOT NULL,
	`remaining_amount` real NOT NULL,
	`total_amount` real NOT NULL,
	`adjusted_amount` real,
	`credit_amount` real,
	`season_start` text NOT NULL,
	`season_end` text NOT NULL,
	`cancelled_at` text,
	`cancellation_reason` text,
	`notes` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`plot_id`) REFERENCES `plots`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`tree_id`) REFERENCES `trees`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `reviews` (
	`id` text PRIMARY KEY NOT NULL,
	`farm_id` text NOT NULL,
	`user_id` text NOT NULL,
	`rating` integer NOT NULL,
	`delivery_rating` integer,
	`quality_rating` integer,
	`freshness_rating` integer,
	`comment` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`farm_id`) REFERENCES `farms`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `shipments` (
	`id` text PRIMARY KEY NOT NULL,
	`harvest_id` text NOT NULL,
	`reservation_id` text NOT NULL,
	`tracking_number` text,
	`carrier` text,
	`status` text DEFAULT 'preparing',
	`estimated_delivery` text,
	`actual_delivery` text,
	`shipping_cost` real,
	`weight` text,
	`address` text NOT NULL,
	`issue_reported` integer DEFAULT false,
	`issue_description` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`harvest_id`) REFERENCES `harvests`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`reservation_id`) REFERENCES `reservations`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `trees` (
	`id` text PRIMARY KEY NOT NULL,
	`farm_id` text NOT NULL,
	`tree_type` text NOT NULL,
	`tree_number` text NOT NULL,
	`qr_code` text NOT NULL,
	`estimated_yield` text,
	`age` text,
	`farm_price` real NOT NULL,
	`service_fee` real NOT NULL,
	`shipping_estimate` real NOT NULL,
	`price_per_season` real NOT NULL,
	`deposit_amount` real NOT NULL,
	`status` text DEFAULT 'available',
	`harvest_month` text,
	`image` text,
	`created_at` text NOT NULL,
	FOREIGN KEY (`farm_id`) REFERENCES `farms`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `trees_qr_code_unique` ON `trees` (`qr_code`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`role` text DEFAULT 'consumer',
	`avatar` text,
	`phone` text,
	`address` text,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);