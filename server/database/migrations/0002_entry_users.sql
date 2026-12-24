DROP INDEX "entries_single_running";--> statement-breakpoint
ALTER TABLE "entries" ADD COLUMN "user_id" text;--> statement-breakpoint
ALTER TABLE "entries" ADD CONSTRAINT "entries_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "entries_user_id_index" ON "entries" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "entries_single_running" ON "entries" USING btree ("user_id") WHERE "entries"."ended_at" is null;