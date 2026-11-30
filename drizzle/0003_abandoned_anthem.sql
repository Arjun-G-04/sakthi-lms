CREATE TABLE `daily_routine_logs` (
	`date` text PRIMARY KEY NOT NULL,
	`track_id` text DEFAULT 'A' NOT NULL,
	`blocks_json` text NOT NULL,
	`mistake_log_json` text DEFAULT '[]' NOT NULL,
	`non_negotiables_json` text DEFAULT '{}' NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `milestones` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`target_date` text NOT NULL,
	`category` text DEFAULT 'test' NOT NULL,
	`description` text,
	`is_pinned` integer DEFAULT true NOT NULL,
	`status` text DEFAULT 'upcoming' NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
