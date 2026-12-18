-- Run once in the Neon SQL editor. Same table shape Prisma created on Zeabur,
-- so a pg_dump of the old "Inquiry" table can be restored straight into it.
CREATE TABLE IF NOT EXISTS "Inquiry" (
  "id"          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName"    TEXT NOT NULL,
  "email"       TEXT NOT NULL,
  "companyName" TEXT NOT NULL,
  "website"     TEXT,
  "message"     TEXT,
  "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
