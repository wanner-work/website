-- Keep the first account in charge and preserve existing app access.
UPDATE "public"."user"
SET "role" = 'admin'
WHERE "id" = (
  SELECT "id" FROM "public"."user"
  ORDER BY "created_at", "id"
  LIMIT 1
);
--> statement-breakpoint
INSERT INTO "users"."app_access" ("user_id", "app_id")
SELECT "user"."id", "app"."id"
FROM "public"."user" AS "user"
CROSS JOIN (VALUES ('worktime'), ('pushups')) AS "app" ("id")
ON CONFLICT ("user_id", "app_id") DO NOTHING;
