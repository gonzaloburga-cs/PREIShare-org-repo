# Saved Properties pr-ci run log

## What this log proves

This file records the existing PR CI run for the Saved Properties pull request.
It is not a merge record. It is not a Production deploy check.
No second workflow was added. The only workflow that counts is `.github/workflows/pr-ci.yml`.

## Pull request

- Branch: feature/saved-properties
- Base branch: main
- Pull request URL: https://github.com/gonzaloburga-cs/PREIShare-org-repo/pull/3
- Pull request title: Feature/saved properties
- Body source: docs/saved-properties/pr-description.md (pasted into the pull request; not rewritten here)

## Commit the green run tested

- Commit SHA tested by the green run: 199ab8ea6336454cc5050ca7e538cfa9a7f8d8bc
- Short SHA (first 7 characters): 199ab8e
- Commit message: Add the Saved Properties pull request proposal
- This SHA is the snapshot PR CI actually ran, not only the branch name.

## Workflow

- Workflow file: .github/workflows/pr-ci.yml
- Workflow name on GitHub: PR CI
- Job name: Install, typecheck, build, lint, and test
- That workflow file has no job named quality. The name above is the job GitHub showed for this run.
- Trigger that started the recorded run: opened
- Run URL (the Checks / Actions link for this run): https://github.com/gonzaloburga-cs/PREIShare-org-repo/actions/runs/47233729744
- Date and time you observed the result (include timezone): 2026-12-04 00:09:20 UTC (2026-12-03 5:09 PM UTC-7)

## Step results on that run

Record what the job showed. Use passed or failed. Overall must be passed before this log is done.

| Step | Result | Notes |
| --- | --- | --- |
| install | passed | The step named Install dependencies completed with success. |
| typecheck | passed | The step named Typecheck completed with success. |
| build | passed | The step named Build completed with success. |
| lint | passed | The step named Lint completed with success. |
| test | passed | The step named Test completed with success. |

- Overall pr-ci result: passed
- First run passed with no earlier failure: yes

The first run for this pull request passed. There was one attempt, and its conclusion was success.

## If an earlier run failed

No earlier failure.

- Failed step name: none
- Error in one sentence (no secrets): none
- Existing file the log named and that was changed: none
- What changed, in one sentence: none
- Later run that passed (run URL): none
- SHA of that later green run, if different: same

## Log commit after the green feature run

Pushing this file starts another pr-ci run. Do not pretend this log commit is the feature SHA above.

- Log commit SHA: 9840f471d9b079192c7702df165eedce74506e99
- This log commit SHA is not the feature SHA 199ab8ea6336454cc5050ca7e538cfa9a7f8d8bc.
- Newest run after the log push: https://github.com/gonzaloburga-cs/PREIShare-org-repo/actions/runs/47234642924
- Newest result: passed. That run tested 32c02040858a91ac42e39ebe4d5b60088a7c02b4. The job name was Install, typecheck, build, lint, and test. Install, typecheck, build, lint, and test each passed.

## What this step did not do

- Did not add a second workflow file.
- Did not edit branch protection.
- Did not merge the pull request.
- Did not treat a Vercel Preview URL, localhost, or a 404 as the pr-ci result.
- Did not paste secrets, .env values, or service-role keys.
