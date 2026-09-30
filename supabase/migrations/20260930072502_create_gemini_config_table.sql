/*
# Create gemini_config table for secure API key storage

1. New Tables
- `gemini_config`: stores the Gemini API key server-side so browser code never sees it.
  - `id` (int, primary key, always 1 — singleton row)
  - `api_key` (text, not null) — the Gemini API key
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

2. Security
- Enable RLS on `gemini_config`.
- Deny ALL access to anon and authenticated roles (no SELECT/INSERT/UPDATE/DELETE policies).
- Only the service role (used by edge functions) can read the key.
- This ensures the API key is never exposed to the browser.

3. Seed Data
- Insert the provided Gemini API key as the singleton row.
*/

CREATE TABLE IF NOT EXISTS gemini_config (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  api_key text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE gemini_config ENABLE ROW LEVEL SECURITY;

-- No policies = deny all access to anon and authenticated roles.
-- Only the service_role key (used inside edge functions) bypasses RLS.

INSERT INTO gemini_config (id, api_key)
VALUES (1, 'AQ.Ab8RN6InJ6GDWmy5OzcQzweL2MeMFI6AkuxCcGSqHpu3hwkPXg')
ON CONFLICT (id) DO UPDATE SET api_key = EXCLUDED.api_key, updated_at = now();
