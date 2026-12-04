# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result

- Result: PASS
- Checked at: 2026-12-03 8:34 PM (UTC-7)
- Checker: Gonzalo

## Production URL

- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-chi.vercel.app
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

## HTTP status and screen

- How you checked: curl.exe -s -o NUL -w "%{http_code}" "https://prei-share-org-repo-chi.vercel.app"; then the same URL in the browser
- Home status code: 200
- Home screen: PREIshare app. Title PREIshare Investor Dashboard. Heading PREIshare. Text "Investor dashboard shell — starter home route." An Open dashboard link was visible.
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: sent to the login page on the same host. Heading Sponsor sign in. Email and Password fields and a Sign in button were visible. Address ended at /login.
- Signed-in /saved: heading Saved properties. The property that had just been saved was listed.

## Investor A walkthrough

- Account label: Investor A. No password and no email recorded.
- Saved a property from: a search result on the Production search page
- Save control: the button changed to Saved — Remove
- /saved after save: heading Saved properties, and that property was listed
- More Like This: heading More like this, and other listings appeared
- Removed one saved property: yes. It left this account's shortlist.

## Investor B privacy check

- Second account label: Investor B. No password and no email recorded.
- Could B see A's saved property: no
- B's /saved screen: did not show A's saved property

## Deployment logs

- Project: existing Hobby project, not a new project
- Deployment: current Production deployment G8sTbZEDN, serving https://prei-share-org-repo-chi.vercel.app. This is the Production redeploy of main on that same project, not a Preview.
- Log view label: Request Logs
- Time window: Last 30 minutes, about 8:04 PM to 8:34 PM (UTC-7) on 2026-12-03
- What the logs showed: On the Production host, GET /saved returned 200, GET /search returned 200, GET /login returned 200, and POST /api/properties/search returned 200. Server-function POSTs in that window also returned 200. Console warning, error, and fatal counts were 0. One GET /savexc returned 404. That path is not /saved.
- Secret values pasted: no

## Comparison

- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: none recorded
- Mismatches with docs/saved-properties/demo-script.md: none recorded. The save in this check was from a search result.
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here

## Fail rules applied

- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no. The /savexc 404 is recorded above and is not the Saved page.
- Overall Result matches the evidence above: yes

## Out of scope

- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

- Production URL used, including https://: https://prei-share-org-repo-chi.vercel.app
- Command: curl.exe -s -o NUL -w "%{http_code}" "https://prei-share-org-repo-chi.vercel.app"
- Status number printed: 200
- Redirect status 301, 302, 307, or 308: not printed
- The same command with -L: not run
- Final address: the same Production URL
- Browser home: PREIshare app, not a host 404. Heading PREIshare. Text "Investor dashboard shell — starter home route."
- Signed-out /saved: login page on the same host, heading Sponsor sign in
- Signed-in /saved: heading Saved properties, with the property that was just saved
- Investor A saved from a search result. The button changed to Saved — Remove. More like this showed other listings. Remove took that property off this account's shortlist.
- Investor B's /saved did not show A's saved property.
- Request Logs for Production deployment G8sTbZEDN, last 30 minutes ending about 8:34 PM (UTC-7): /saved, /search, /login, and /api/properties/search returned 200. One GET /savexc returned 404.
- No passwords, emails, keys, or tokens in these notes.
