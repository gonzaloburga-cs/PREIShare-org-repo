# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

Saved Properties is on main. Pull request 3 is merged. The merge commit on main is 09dd20d9181e09b0d98219acf8b2c61b2c9d632a.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-03. The enforcement record inside the checklist is dated 2026-11-25.
- GitHub user: gonzaloburga-cs
- Could I change Settings on this repo: yes. The checklist says gonzaloburga-cs is an admin on the public repo.
- What the enforcement record says is actually saved for main: the ruleset was Enabled. Three rules saved: require a pull request, at least one human approval, and the status check named below. Restricting who may merge did not save. "Require branches to be up to date before merging" was not reported as saved. A rule that the author must not be the only human on privacy, sign-in, or money was not saved in GitHub.
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: Install, typecheck, build, lint, and test
- If I could not change settings, the maintainer must confirm: not needed. The checklist says this user could open Settings. This file does not change those settings.

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 3, https://github.com/gonzaloburga-cs/PREIShare-org-repo/pull/3
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/gonzaloburga-cs/PREIShare-org-repo/actions/runs/47237095654. The run log's earlier green run is https://github.com/gonzaloburga-cs/PREIShare-org-repo/actions/runs/47233729744. These are different runs.
- Commit id that the green check covered: 8990097ccc960b0138cd7b0b01da06ec842c2447. That is the latest commit on the pull request, "Record the human review gate for Saved Properties." The run log's earlier green feature snapshot is 199ab8ea6336454cc5050ca7e538cfa9a7f8d8bc. This receipt does not treat those two ids as the same commit.
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: no
- Human reviewer name, a person and not an AI tool: Gonzalo Burga
- Review date: 2026-12-03
- Open blockers at merge time: privacy is needs-info. The record says another investor must not see this shortlist, and no second person has checked that. The author, reviewer, and maintainer are the same person. The record says the change is not ready for the later merge step.

## Merge decision

- Both gates passed: the pr-ci check on the latest commit was green. The human review record had marked privacy needs-info. GitHub still shows the pull request merged.
- I clicked Merge: GitHub shows pull request 3 merged.
- If I did not merge, the gate that failed and why I stopped: the earlier draft stopped on Gate 2. GitHub later shows the merge on main.
- Merge method GitHub showed: merge
- Merge commit id GitHub showed after merge: 09dd20d9181e09b0d98219acf8b2c61b2c9d632a
- If squash or rebase created a different id than the commit pr-ci checked, both ids: merge commit 09dd20d9181e09b0d98219acf8b2c61b2c9d632a. The green check covered 8990097ccc960b0138cd7b0b01da06ec842c2447. These are different commits.
- Date and time merged: 2026-12-04T02:01:43Z
- How this receipt reached the repo: follow-up pull request 4, https://github.com/gonzaloburga-cs/PREIShare-org-repo/pull/4, from branch docs/saved-properties-merge-record. A direct push to main was not accepted. This receipt was not force-pushed, and branch protection was not turned off.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
