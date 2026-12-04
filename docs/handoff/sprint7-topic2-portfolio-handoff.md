# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

This step adds no application code, no migration, and no new host project.

## What an investor can do on Monday

A signed-in investor can save a property from a search result on the existing PREIshare site. The button then reads Saved — Remove. The demo script uses that same Save control on an existing property card.

They can remove a property from that private shortlist.

They can open Saved from the existing navigation. The page heading is Saved properties, and the property they saved is listed there.

On a saved property they can see More like this. Those suggestions reuse the similarity search the app already had. This topic did not add a second kind of search.

The stable Production URL is https://prei-share-org-repo-chi.vercel.app. That is the same Vercel Hobby project recorded in docs/setup/vercel-hobby-setup.md. The step name docs/vercel-hobby-setup.md is that file.

A Preview URL, localhost, and a 404 are not this proof.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves because the database returns only that person's rows. Hiding the Save button is not the protection.

The local rehearsal, on the search result Stillwater cottage, showed Save and then "We could not update your shortlist. Nothing was changed. Please try again." That rehearsal did not record a second test account.

## What changed since the topic 1 handoff

Topic 1 is [docs/handoff/sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md). That note said Save, `/saved`, and More Like This were on `feature/saved-properties` and were not on Production yet.

Topic 1's shortlist is done and live. The earlier note said it was not on Production yet. That warning is outdated because this topic merged and verified the same Production URL.

Feature branch that was merged: `feature/saved-properties`. Pull request 3 merged to `main`. The merge commit is `09dd20d9181e09b0d98219acf8b2c61b2c9d632a`.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green merge (pr-ci green, then human review, then merge; existing `.github/workflows/pr-ci.yml` unchanged): [../saved-properties/merge-record.md](../saved-properties/merge-record.md)
- Environment-variable name check (names only; values stay in the host dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- Production verification: [../saved-properties/production-verification.md](../saved-properties/production-verification.md)

The Production check on https://prei-share-org-repo-chi.vercel.app recorded a pass. Signed-in `/saved` showed Saved properties and the property that had just been saved from search. More like this showed other listings. Remove took that property off the shortlist. A second account's Saved page did not show the first account's property. Request logs for that Production deployment showed `GET /saved` returning 200. One request to `/savexc` returned 404. That path is not `/saved`.

## What a hiring manager can check

Gonzalo directed a coding agent to draft notes from the files already in this repo, then judged those notes against the shortlist that was already built. The agent was pointed at the topic 1 handoff, the demo script, the rehearsal, the merge record, the env-name check, and the Production verification. A Preview link, localhost, and a host 404 were not accepted as the live site. The Production proof is the stable Hobby URL above, a 200 on `/saved`, and that deployment's request log. No keys, passwords, or `.env` values were pasted into this handoff.

## Honest next actions

- Tell a sponsor that the live proof is the Production URL above, and that the local rehearsal at http://localhost:3001/ is not that proof.
- In an interview, explain that each shortlist stays private because the database returns only the signed-in person's rows, and that the Production check showed the second account's Saved page without the first account's property.
- On this same repo and the same Hobby project, confirm Save on a listing card. The live check saved from a search result. The local rehearsal opened Your property listings, saw the My Crib card, and did not see a Save button.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md
