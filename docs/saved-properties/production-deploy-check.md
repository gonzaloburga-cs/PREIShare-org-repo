# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-04
Checked after the merge to main: yes

## Files I read

- docs/vercel-hobby-setup.md
- docs/setup/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

The step name is docs/vercel-hobby-setup.md. The file in this repo is docs/setup/vercel-hobby-setup.md. The stable Production URL below is copied from that file.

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

- Preview or git-hash URL I saw (or "none shown"): https://prei-share-org-repo-ft0oc2kem-gb-57c2.vercel.app
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: 09dd20d9181e09b0d98219acf8b2c61b2c9d632a
- Production deployment id or name: 8274447208
- Deployment git commit: 09dd20d9181e09b0d98219acf8b2c61b2c9d632a
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no

GitHub deployment 8274447208 is environment Production. Its git commit is the merge commit on main. The status was success at 2026-12-04T02:02:04Z. This is not a Preview deployment.

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: On 2026-12-04 at 02:03:58 UTC, after the merge at 2026-12-04T02:01:43Z, https://prei-share-org-repo-chi.vercel.app returned HTTP 200. The page title was PREIshare Investor Dashboard. The heading was PREIshare. The page text included "Investor dashboard shell — starter home route."
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable
- If no 404 happened: not applicable. This check was HTTP 200 and the app rendered. I did not create a new project and I did not set outputDirectory to dist.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note shows that merge commit 09dd20d9181e09b0d98219acf8b2c61b2c9d632a from docs/saved-properties/merge-record.md is Production deployment 8274447208 on the existing Hobby project, and that the stable URL returned HTTP 200 and rendered the app after that merge.
