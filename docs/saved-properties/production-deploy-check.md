# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-03
Checked after the merge to main: no

## Files I read

- docs/setup/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

`docs/vercel-hobby-setup.md` is not in this repo. The Hobby notes are in `docs/setup/vercel-hobby-setup.md`.

## Same project

- Host: the existing Vercel Hobby project from docs/setup/vercel-hobby-setup.md
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: https://prei-share-org-repo-chi.vercel.app
- Copied from docs/setup/vercel-hobby-setup.md: yes
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"): none shown
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: not merged
- Production deployment id or name: not observed
- Deployment git commit: not observed
- Merge commit and deployment commit match: not observed
- Deployment target: not observed
- Source branch: not observed
- This deployment is a Preview deployment: not observed

`docs/saved-properties/merge-record.md` says Merge was not clicked, the merge commit id is not merged, and Saved Properties is not on main. No Production deployment id was observed for a merge commit, so those fields say not observed.

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: On 2026-12-03 the stable Production URL returned HTTP 200 and the existing app rendered. The page title was PREIshare Investor Dashboard and the home heading was PREIshare. This observation is from docs/saved-properties/production-readiness.md. It was not taken after a merge to main.
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and I did not change the Vercel output setting.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note does not show a merge commit as the Production deployment. The merge record says the pull request was not merged, and no deployment id was observed.
