/*
# Tighten INSERT policy on bot_inquiries

1. Security
- Drop the permissive `anon_insert_inquiries` policy (WITH CHECK (true)).
- Replace with `anon_insert_inquiries_validated` that enforces:
  - Required fields non-empty: name, email, server_type, message.
  - email matches a basic RFC-ish pattern.
  - server_type must be one of the allowed enum values.
  - budget (if provided) must be one of the allowed budget tiers.
  - modules (if provided) must be a subset of the allowed module list.
  - message length capped at 4000 chars to prevent abuse.
- Read access remains blocked for anon/authenticated (inquiries are private to the studio).

2. Notes
- No new tables or columns.
- Idempotent: drops the old policy before recreating.
*/

DROP POLICY IF EXISTS "anon_insert_inquiries" ON bot_inquiries;
DROP POLICY IF EXISTS "anon_insert_inquiries_validated" ON bot_inquiries;

CREATE POLICY "anon_insert_inquiries_validated"
ON bot_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND server_type IN ('Społeczność', 'Marka / Firma', 'Twórca', 'Inne')
  AND (budget IS NULL OR budget IN ('< 1 000 zł', '1 000 – 5 000 zł', '5 000 – 15 000 zł', '15 000+ zł'))
  AND (
    modules IS NULL
    OR array_length(modules, 1) IS NULL
    OR array_length(
      (SELECT array_agg(m) FROM unnest(modules) AS m
       WHERE m IN ('Moderacja','Tickety','Ekonomia','Płatności (Stripe/Crypto)','Integracje API','Dashboard web','Custom slash commands')),
      1
    ) = array_length(modules, 1)
  )
  AND char_length(message) BETWEEN 1 AND 4000
);
