# Saved properties data model

Feature brief: `docs/saved-properties/feature-brief.md`

## Migration file

- Path: `supabase/migrations/20260415000000_saved_properties.sql`
- Creates: `public.saved_properties`, unique `(user_id, property_id)`, index on `user_id`, row level security, four policies
- Does not create: `properties`, `property_listings`, pgvector, an embedding column, or `match_properties`

## Columns (later steps must keep these names)

| Column | Type | Rule |
| --- | --- | --- |
| id | uuid | primary key, default `gen_random_uuid()` |
| user_id | uuid | not null, references `auth.users(id)` on delete cascade, compared to `auth.uid()` |
| property_id | uuid | not null, references the existing listings table on delete cascade |
| created_at | timestamptz | not null, default `now()` |

## Foreign key target

- Listings table used: `public.properties`
- Why this name: the feature brief names `public.properties` as the existing listings table, and `match_properties` already ranks that table.
- This migration does not CREATE that table: yes

## Policies (plain language)

| Policy | Action | Who | Rule |
| --- | --- | --- | --- |
| saved_properties_select_own | SELECT | authenticated | USING `user_id = auth.uid()` |
| saved_properties_insert_own | INSERT | authenticated | WITH CHECK `user_id = auth.uid()` |
| saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK `user_id = auth.uid()` |
| saved_properties_delete_own | DELETE | authenticated | USING `user_id = auth.uid()` |
| (none) | any | anon | no policy; privileges revoked |

## Second-pass review (you write this, not the agent)

- Reviewed SQL before apply: yes
- Reviewer: Gonzalo Burga
- Date: 2026-12-03
- Problems sent back to the agent: none

## Apply status

- Existing Supabase project label only (no URL with a key, no password): qonplfndsiwinvltcsgg
- Applied / Not applied yet: Not applied yet
- New Supabase project created: no

## Risks

- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo.
