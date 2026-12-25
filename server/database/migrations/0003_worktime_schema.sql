-- Worktime moves into its own Postgres schema (every app has one, named by its
-- id); the public schema keeps only the tables of Better Auth. Tables keep
-- their data, indexes and constraints.
CREATE SCHEMA "worktime";--> statement-breakpoint
ALTER TABLE "public"."clients" SET SCHEMA "worktime";--> statement-breakpoint
ALTER TABLE "public"."projects" SET SCHEMA "worktime";--> statement-breakpoint
ALTER TABLE "public"."entries" SET SCHEMA "worktime";--> statement-breakpoint
ALTER TABLE "public"."settings" SET SCHEMA "worktime";--> statement-breakpoint
-- Every entry has its user since the first account adopted the older ones.
ALTER TABLE "worktime"."entries" ALTER COLUMN "user_id" SET NOT NULL;--> statement-breakpoint
-- Periods of one user (overlap checks, the person filter) instead of the user
-- alone; it still serves the foreign key.
DROP INDEX "worktime"."entries_user_id_index";--> statement-breakpoint
CREATE INDEX "entries_user_id_started_at_index" ON "worktime"."entries" USING btree ("user_id","started_at");
