CREATE TABLE "pushups"."reactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"challenge_id" uuid NOT NULL,
	"day" date NOT NULL,
	"user_id" text NOT NULL,
	"kind" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pushups"."reactions" ADD CONSTRAINT "reactions_challenge_id_challenges_id_fk" FOREIGN KEY ("challenge_id") REFERENCES "pushups"."challenges"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pushups"."reactions" ADD CONSTRAINT "reactions_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "reactions_challenge_id_day_user_id_index" ON "pushups"."reactions" USING btree ("challenge_id","day","user_id");--> statement-breakpoint
CREATE INDEX "reactions_user_id_index" ON "pushups"."reactions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "reactions_day_index" ON "pushups"."reactions" USING btree ("day");