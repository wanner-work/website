CREATE SCHEMA "pushups";
--> statement-breakpoint
CREATE TABLE "pushups"."challenges" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"start_count" integer NOT NULL,
	"started_on" date NOT NULL,
	"ended_at" timestamp with time zone,
	"ended_on" date,
	"end_reason" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pushups"."sets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"challenge_id" uuid NOT NULL,
	"day" date NOT NULL,
	"count" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pushups"."challenges" ADD CONSTRAINT "challenges_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pushups"."sets" ADD CONSTRAINT "sets_challenge_id_challenges_id_fk" FOREIGN KEY ("challenge_id") REFERENCES "pushups"."challenges"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "challenges_user_id_created_at_index" ON "pushups"."challenges" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "challenges_single_running" ON "pushups"."challenges" USING btree ("user_id") WHERE "pushups"."challenges"."ended_at" is null;--> statement-breakpoint
CREATE INDEX "sets_challenge_id_day_index" ON "pushups"."sets" USING btree ("challenge_id","day");