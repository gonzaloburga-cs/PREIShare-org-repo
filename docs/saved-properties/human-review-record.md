# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: https://github.com/gonzaloburga-cs/PREIShare-org-repo/pull/3 — Feature/saved properties
- Branch: feature/saved-properties
- Date: 2026-12-03
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green
- pr-ci run link or run id: https://github.com/gonzaloburga-cs/PREIShare-org-repo/actions/runs/47233729744
- Green check is permission to merge: no
- Merged in this step: no

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Gonzalo Burga
- Human reviewer: Gonzalo Burga (not the AI assistant)
- Maintainer: Gonzalo Burga
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes
- Privacy is touched, so the author is not the only human on the privacy outcome: no. Privacy is marked needs-info until a second human checks it.

## AI suggested — not a decision

The assistant's reply in this chat was the system instruction and a one-off task prompt. It did not review the pull request. That reply is not the review.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

The assistant reported no findings.

### Not found

The assistant returned no not-found blocks.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- If there were no findings: I still walked the checklist myself. Reason: the assistant never returned a finding or a not-found result, so its silence is not a pass on sign-in, money, privacy, or product intent.

Do not copy EXAMPLE_ONLY lines from the prompt pack as findings about this pull request.

## Human outcomes

Marked by: Gonzalo Burga. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: pass
- What I opened: src/routes/saved.tsx
- Whose data a signed-in investor should see: only their own shortlist
- What the file does: beforeLoad calls getSponsor(), and a visitor with no user is redirected to /login before the shortlist loader runs.

### Money

- Outcome: pass
- What I opened: src/components/listings/ListingCard.tsx and src/routes/saved.tsx
- Money words found: ListingCard shows "Price:" and the listing's price. The /saved page shows the property id. It does not add a charge, a balance, or a payout.

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: supabase/migrations/20260415000000_saved_properties.sql, src/routes/saved.tsx, and src/components/listings/SavePropertyButton.tsx
- Who may see a row: the signed-in investor who owns it, not a different investor. The migration policy uses user_id = auth.uid() for select.
- Second human who checked this, if outcome is pass: none. Gonzalo Burga is the author, the reviewer, and the maintainer. No different person is named.
- AI "looks fine" used as evidence: no
- Rehearsal note from docs/saved-properties/demo-rehearsal.md: a signed-out visit and a second test account were not observed. Privacy between two investors was not tested.

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. The feature brief says the signed-in investor keeps a private shortlist, can save and remove, can open /saved, and sees More like this from the search this app already had.

## Scope (human)

- Recreated the properties table: no. The migration says it adds only the shortlist and does not create public.properties.
- Added a second CI workflow: no. The only workflow named in the run log is .github/workflows/pr-ci.yml.
- Created a new hosting project: no. The delivery plan stays on the existing Hobby project.
- Replaced an existing route or wrote a second pr-ci workflow: no. /saved is a new route file. pr-ci.yml was not replaced.

## Gate result

- Any section fail or needs-info: yes
- Ready for the later merge step: no
- Merge clicked in this step: no
