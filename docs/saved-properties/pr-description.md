# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`. The branch name is recorded in `docs/saved-properties/delivery-plan.md` and `docs/saved-properties/demo-rehearsal.md`.

It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project. `docs/saved-properties/delivery-plan.md` says to use the existing repo and the one Hobby project in `docs/setup/vercel-hobby-setup.md`.

It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL. `docs/saved-properties/demo-rehearsal.md` records the rehearsal at `http://localhost:3001/` and says that address was not the Production URL. `docs/saved-properties/delivery-plan.md` says Save, `/saved`, and More Like This are not live until a later merge to `main`.

Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed. This file does not open the pull request and does not merge it.

## User-visible change

A signed-in investor can keep a private shortlist of properties they chose to save (`docs/saved-properties/demo-script.md`). `docs/saved-properties/delivery-plan.md` says that shortlist is already on `feature/saved-properties` and is not what Production serves.

- Save and remove use the labels Save and Saved — Remove in `src/components/listings/SavePropertyButton.tsx`. `src/components/listings/ListingCard.tsx` renders that control on a listing card. `src/components/search/SearchResults.tsx` renders the same control on a search result.
- Open `/saved` is registered in `src/routes/saved.tsx`. That file sends a visitor who is not signed in to the existing login page. The nav label Saved and the path `/saved` are in `src/components/layout/navConfig.ts`.
- More Like This is the heading in `src/components/saved/MoreLikeThis.tsx`. `docs/saved-properties/demo-script.md` says it reuses the search this app already had.

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).

## Privacy risk

One investor must not read or change another investor's saved rows. `supabase/migrations/20260415000000_saved_properties.sql` is the shortlist table from topic 1, and `src/server/saved-properties.ts` reads the signed-in session user id instead of a user id sent by the browser. `docs/saved-properties/demo-script.md` says hiding the Save button is not what keeps the list private. This note does not say the change is safe to merge.

Rehearsal evidence from `docs/saved-properties/demo-rehearsal.md`: the signed-out visit to `/saved` is not observed. A second test account is not observed. The privacy note says "Privacy between two investors was not tested. I am not calling it proven."

Save also failed before any saved row was recorded. On `http://localhost:3001/`, the search result Stillwater cottage showed Save and "We could not update your shortlist. Nothing was changed. Please try again." (`docs/saved-properties/demo-rehearsal.md`). That local failure does not show that a signed-in account's subscription unlocks the shortlist, and it is not a Production result.

## How to demo

Follow `docs/saved-properties/demo-script.md`. The script opens More like this before Remove so the suggestion is still on screen.

1. Sign in as Investor A on the existing Sponsor sign in page (`docs/saved-properties/demo-script.md`).
2. Click Save on a listing card, then show the same Save control on one search result (`docs/saved-properties/demo-script.md`).
3. Click the nav label Saved. The address ends in `/saved` (`docs/saved-properties/demo-script.md`).
4. Point at More like this on a saved row (`docs/saved-properties/demo-script.md`).
5. Click Saved — Remove (`docs/saved-properties/demo-script.md`).
6. Sign out with the existing dashboard control, sign in as a second account, and open Saved again (`docs/saved-properties/demo-script.md`).

Rehearsal result from `docs/saved-properties/demo-rehearsal.md` only: failed, then blocked. Sign-in did not show a Save button. The listings card My Crib, under the heading Your property listings, did not show a Save button. The search result Stillwater cottage showed Save and "We could not update your shortlist. Nothing was changed. Please try again." Open Saved, More like this, Remove, the signed-out visit, and the second investor were not observed.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

The workflow name in that file is `PR CI`. The job id is `ci`. The job name is `Install, typecheck, build, lint, and test`. That file has no job named quality.

These existing checks must pass. They are the steps in `.github/workflows/pr-ci.yml`:

- install (`npm ci`)
- typecheck (`npm run typecheck`)
- build (`npm run build`)
- lint (`npm run lint`)
- test (`npm run test`)

A green check means those automated steps passed. It is not human approval. It is not Production proof (`docs/ci/ai-pr-review-prompts.md`, `docs/saved-properties/delivery-plan.md`).

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe (`docs/ci/ai-pr-review-prompts.md`).
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | `src/routes/saved.tsx` | yes |
| Save and remove appear on cards and search results | `src/components/listings/SavePropertyButton.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx` | yes |
| Shortlist is private to the signed-in investor | `supabase/migrations/20260415000000_saved_properties.sql` and `src/server/saved-properties.ts` | yes |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are install, typecheck, build, lint, test | `.github/workflows/pr-ci.yml` | yes |

The `/saved`, Save, and privacy rows match the source files on this branch. They do not match a completed rehearsal. `docs/saved-properties/demo-rehearsal.md` records those clicks as failed or not observed, and it says privacy between two investors was not tested.

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
