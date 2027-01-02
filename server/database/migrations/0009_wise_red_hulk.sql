CREATE SCHEMA "invoices";
--> statement-breakpoint
CREATE TABLE "invoices"."bills" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"recipient_id" uuid NOT NULL,
	"kind" text DEFAULT 'invoice' NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"number" text,
	"title" text NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"issued_on" date NOT NULL,
	"due_days" integer NOT NULL,
	"paid_on" date,
	"sender" jsonb,
	"recipient" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bills_number_unique" UNIQUE("number")
);
--> statement-breakpoint
CREATE TABLE "invoices"."settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"name" text DEFAULT '' NOT NULL,
	"street" text DEFAULT '' NOT NULL,
	"house_number" text DEFAULT '' NOT NULL,
	"postal_code" text DEFAULT '' NOT NULL,
	"city" text DEFAULT '' NOT NULL,
	"country" text DEFAULT 'CH' NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"website" text DEFAULT '' NOT NULL,
	"iban" text DEFAULT '' NOT NULL,
	"due_days" integer DEFAULT 30 NOT NULL,
	CONSTRAINT "settings_single_row" CHECK ("invoices"."settings"."id" = 1)
);
--> statement-breakpoint
CREATE TABLE "invoices"."positions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"bill_id" uuid NOT NULL,
	"rank" integer NOT NULL,
	"period" text DEFAULT '' NOT NULL,
	"description" text NOT NULL,
	"quantity" numeric(12, 3) NOT NULL,
	"unit" text DEFAULT '' NOT NULL,
	"unit_price" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoices"."recipients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"street" text DEFAULT '' NOT NULL,
	"house_number" text DEFAULT '' NOT NULL,
	"postal_code" text NOT NULL,
	"city" text NOT NULL,
	"country" text DEFAULT 'CH' NOT NULL,
	"archived_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "invoices"."bills" ADD CONSTRAINT "bills_recipient_id_recipients_id_fk" FOREIGN KEY ("recipient_id") REFERENCES "invoices"."recipients"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices"."positions" ADD CONSTRAINT "positions_bill_id_bills_id_fk" FOREIGN KEY ("bill_id") REFERENCES "invoices"."bills"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "bills_recipient_id_index" ON "invoices"."bills" USING btree ("recipient_id");--> statement-breakpoint
CREATE INDEX "bills_issued_on_created_at_index" ON "invoices"."bills" USING btree ("issued_on","created_at");--> statement-breakpoint
CREATE INDEX "positions_bill_id_rank_index" ON "invoices"."positions" USING btree ("bill_id","rank");