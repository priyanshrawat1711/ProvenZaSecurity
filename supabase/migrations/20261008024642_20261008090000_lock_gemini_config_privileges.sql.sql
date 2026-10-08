/*
# Lock Gemini credential table privileges

1. Purpose
- Remove direct Data API privileges from the public `anon` and `authenticated` roles.
- Keep the existing Gemini credential row intact so the AI Honeypot continues working.

2. Modified Tables
- `gemini_config`
- No columns or rows are changed.
- The existing `api_key` value remains stored server-side in this private table.

3. Security Changes
- Revoke SELECT, INSERT, UPDATE, and DELETE on `gemini_config` from `anon`.
- Revoke SELECT, INSERT, UPDATE, and DELETE on `gemini_config` from `authenticated`.
- The Edge Function continues to use the Supabase service-role client, which retains access to read the credential.
- No credential value is included in this migration.

4. Important Notes
- Row Level Security remains enabled and no public policies are added.
- The browser has no direct database permission for this table and receives only the generated AI reply.
*/

REVOKE SELECT, INSERT, UPDATE, DELETE ON TABLE gemini_config FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON TABLE gemini_config FROM authenticated;