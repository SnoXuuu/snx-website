/*
# Create bot_inquiries table for SNX Service quote requests

1. New Tables
- `bot_inquiries`
- `id` (uuid, primary key)
- `name` (text, not null) — contact name
- `email` (text, not null) — contact email
- `discord_handle` (text, optional) — Discord username/tag
- `server_type` (text, not null) — community / brand / creator / other
- `budget` (text, optional) — selected budget tier
- `modules` (text[], optional) — selected feature modules
- `message` (text, not null) — project description
- `status` (text, default 'new') — workflow status
- `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `bot_inquiries`.
- Single-tenant, no auth: allow anon + authenticated INSERT only (public quote form).
- No SELECT/UPDATE/DELETE for anon — inquiries are private to the studio.
*/

CREATE TABLE IF NOT EXISTS bot_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  discord_handle text,
  server_type text NOT NULL,
  budget text,
  modules text[] DEFAULT '{}',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bot_inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_inquiries" ON bot_inquiries;
CREATE POLICY "anon_insert_inquiries"
ON bot_inquiries FOR INSERT
TO anon, authenticated WITH CHECK (true);
