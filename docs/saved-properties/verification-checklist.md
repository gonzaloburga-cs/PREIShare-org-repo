# Saved Properties verification checklist

## How to run the checks that already exist
- From the project folder, run the typecheck script named in package.json (often `npm run typecheck`).
- Then run the test script named in package.json (often `npm test`).
- Those scripts are already what `.github/workflows/pr-ci.yml` runs.
- Do not add a second GitHub Actions workflow. Do not add a file under `.github/workflows`.
- Automated ownership cases live in `src/server/saved-properties.test.ts` and call `savedRowBelongsToUser`.

## Two-investor thought experiment (Row Level Security)
- Investor A saves a property. The row's user id is A's id, the same id auth.uid() would return for A.
- Investor B signs in. B's shortlist query must not return A's row.
- If B tries to remove A's row, the database must refuse because the row does not belong to B.
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. The helper must agree with that rule; it does not replace it.

## /saved sign-in gate
- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior (redirect to login or an equivalent block).
- A signed-out visitor must not see another investor's shortlist.
- Do not build a new auth system for this check.

## Save and remove
- On a listing card, Save adds the property for the signed-in investor only. The control then offers Remove. Remove drops that investor's row only.
- The same shared control, `src/components/listings/SavePropertyButton.tsx`, appears on search results. Do not build a second button.

## More Like This
- More Like This reuses the existing similarity helper (`match_properties` or the existing search helper).
- It does not add a second embedding column, a new pgvector migration, or a recreated `properties` table.

## Secrets
- No service role key, anon key, password, or live project URL belongs in the test or in this checklist.
