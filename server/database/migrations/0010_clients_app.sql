-- Clients and projects get their own app and Postgres schema, shared by
-- Worktime and Invoices. The tables move with their rows, ids, indexes and
-- constraints, so every time entry keeps its project.
CREATE SCHEMA "clients";--> statement-breakpoint
ALTER TABLE "worktime"."clients" SET SCHEMA "clients";--> statement-breakpoint
ALTER TABLE "worktime"."projects" SET SCHEMA "clients";--> statement-breakpoint
-- The free text address goes on purpose: an invoice needs a structured one,
-- which is entered again by hand.
ALTER TABLE "clients"."clients" DROP COLUMN "address";--> statement-breakpoint
ALTER TABLE "clients"."clients" ADD COLUMN "street" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "clients"."clients" ADD COLUMN "house_number" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "clients"."clients" ADD COLUMN "postal_code" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "clients"."clients" ADD COLUMN "city" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "clients"."clients" ADD COLUMN "country" text DEFAULT 'CH' NOT NULL;--> statement-breakpoint
-- Recipients of invoices become clients with the same id.
INSERT INTO "clients"."clients" ("id", "name", "street", "house_number", "postal_code", "city", "country", "archived_at", "created_at")
SELECT "id", "name", "street", "house_number", "postal_code", "city", "country", "archived_at", "created_at" FROM "invoices"."recipients";--> statement-breakpoint
ALTER TABLE "invoices"."bills" DROP CONSTRAINT "bills_recipient_id_recipients_id_fk";--> statement-breakpoint
ALTER TABLE "invoices"."bills" RENAME COLUMN "recipient_id" TO "client_id";--> statement-breakpoint
ALTER INDEX "invoices"."bills_recipient_id_index" RENAME TO "bills_client_id_index";--> statement-breakpoint
ALTER TABLE "invoices"."bills" ADD CONSTRAINT "bills_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "clients"."clients"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices"."bills" ADD COLUMN "project_id" uuid;--> statement-breakpoint
ALTER TABLE "invoices"."bills" ADD CONSTRAINT "bills_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "clients"."projects"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "bills_project_id_index" ON "invoices"."bills" USING btree ("project_id");--> statement-breakpoint
DROP TABLE "invoices"."recipients";
