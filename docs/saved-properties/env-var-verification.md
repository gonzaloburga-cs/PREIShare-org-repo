# Environment variable name check — Saved Properties

This file records **names only**. It does not contain secret values, pasted keys, or connection strings.

Compared:

- `.env.example` (names only; placeholders were not copied)
- `docs/setup/supabase-env-checklist.md`
- `docs/env-var-checklist.md`
- Existing Vercel Hobby project named in `docs/saved-properties/production-deploy-check.md`
- Production environment for that same project (not a Preview environment, not localhost)

No new Vercel project was created. No new Supabase project was created.

The existing project's environment page asked for a login. No name list was shown, so the Production column is not observed. It is not marked present, and it is not marked missing.

## Name presence on the existing Production environment

| Name | In .env.example | In docs/setup/supabase-env-checklist.md | In docs/env-var-checklist.md | On existing Vercel Production | Ship count |
| --- | --- | --- | --- | --- | --- |
| VITE_SUPABASE_URL | yes | yes | yes | not observed | not observed |
| VITE_SUPABASE_ANON_KEY | yes | yes | yes | not observed | not observed |
| SUPABASE_URL | yes | yes | yes | not observed | not observed |
| SUPABASE_SERVICE_ROLE_KEY | yes | yes | yes | not observed | not observed |

Extra names from the checklists, if any (names only): EMBEDDING_API_KEY, EMBEDDING_MODEL. Both are in `.env.example` and `docs/env-var-checklist.md`. Their Production presence was not observed.

Values copied into this file: none.

## What a missing name would break

One plain sentence per name. No values. Checked against `docs/env-var-checklist.md`, `docs/setup/supabase-env-checklist.md`, and the server clients.

- If `VITE_SUPABASE_URL` is missing on Production: the browser cannot find the existing Supabase project, so sign-in fails and `/saved` cannot load that investor's shortlist.
- If `VITE_SUPABASE_ANON_KEY` is missing on Production: the browser client cannot make Row Level Security requests, so sign-in and saved-property reads fail.
- If `SUPABASE_URL` is missing on Production: server code that reads this unprefixed name cannot reach Supabase, so server functions that list or change saved rows can fail even when the browser name is set.
- If `SUPABASE_SERVICE_ROLE_KEY` is missing on Production: More like this breaks, because similarity search builds the service-role client from this name. Listing and removing a saved row use the signed-in anon client and do not read this name. This name must not gain a `VITE_` prefix, because that prefix would send a key that bypasses Row Level Security to the browser.

## Agent correction log

- Agent invented a secret value or example key: no
- Agent suggested a new Vercel or Supabase project: no
- Preview-only names treated as missing for Production: no
- Service role key kept without a VITE_ prefix: yes
