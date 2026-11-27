# Project memory

## Product intent & audience

- **ProvenZa** is a security/threat-intelligence demo/prototype app organized into multiple "Pillars" (feature views), including a Pillar 5 honeypot chat.
- Currently a non-production prototype: all user-facing data is mock/hardcoded; no real persistence or auth.

## Brand personality & voice

- Conveys a security operations / threat-recon aesthetic (threat registry, verified vendors, recon logs, telemetry, gatekeeper settings).

## Visual design & UX direction

- Vite + React + JSX, Tailwind CSS, Lucide React icons, `@/` path alias to `src/`.
- No UI theme/icon packages beyond the defaults.

## Decisions, constraints & rationale

- **Supabase backend**: A real Supabase project is provisioned and live — DB with one table `gemini_config` (RLS enabled, 0 rows), 2 applied migrations, one deployed Edge Function `gemini-honeypot` (active).
- **No frontend Supabase client**: The browser never instantiates a Supabase client or performs DB reads/writes. No `@supabase/supabase-js` import in `src/`.
- **No authentication**: No auth wiring, login/signup screens, or session checks anywhere in the frontend. The Edge Function requires a JWT (`verify_jwt = true` in `supabase/config.toml`), but the frontend only passes the public anon key as a Bearer token — not a user login.
- **Mock data only for UI**: `src/context.tsx` seeds all visible data (`seedThreats`, `seedVendors`, initial recon logs) via hardcoded arrays and React `useState`; changes are in-memory only and lost on reload.
- **Single live integration**: The `gemini-honeypot` Edge Function (`supabase/functions/gemini-honeypot/index.ts`) creates a server-side Supabase client with the service role key, queries `gemini_config` for a stored Gemini API key, then calls `generativelanguage.googleapis.com`. Because `gemini_config` is empty, the chat returns a fallback/"not configured" response.
- **Frontend call to Edge Function**: `src/views/Pillar5.tsx` calls the function URL built from `import.meta.env.VITE_SUPABASE_URL`; passes anon key as Bearer token.
- **No active third-party/paid API keys**: Gemini is wired but inert; only standard Supabase project credentials are configured as edge function secrets.

## Open questions & assumptions

- Whether auth, real DB persistence, and browser-side Supabase client should be added for production use.
- Whether a Gemini API key should be inserted into `gemini_config` server-side to activate the honeypot chat.
- Whether the mock data model in `src/context.tsx` is the intended long-term schema or a placeholder.