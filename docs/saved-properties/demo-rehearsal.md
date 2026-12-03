# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-03
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://localhost:3001/
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): investor-a

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: Sign in as investor-a on the existing Sponsor sign in page.
- What I did: I signed in with my account.
- What I saw (heading, button, list, or error text): I do not see a Save button.
- Result: failed

### Script step: 2. Save a property from a card

- What the script told me to do: Click Save on a listing card and see the label change to Saved — Remove.
- What I did: I opened Listings.
- What I saw (heading, button, list, or error text): The heading was Your property listings. The card was My Crib, South Jordan, Price: $7,777,777.00, Status: draft. There is no Save button.
- Result: failed

### Script step: 3. Show the same control on search results

- What the script told me to do: Click Save on one search result.
- What I did: I opened a search result.
- What I saw (heading, button, list, or error text): Stillwater cottage. A two-bedroom cottage sits on a still lake. Most summer weekends are booked by guests, and those nightly stays have covered the mortgage for three seasons. Similarity: 0.512. Save. We could not update your shortlist. Nothing was changed. Please try again.
- Result: failed

### Script step: 4. Open Saved

- What the script told me to do: Click the nav label Saved and look for the heading Saved properties.
- What I did: not observed
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Script step: 5. Open More like this

- What the script told me to do: Point at More like this on a saved row before removing it.
- What I did: not observed
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Script step: 6. Remove one

- What the script told me to do: Click Saved — Remove and see that property leave this account's shortlist.
- What I did: not observed
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Sign out, sign in as a second account, and open Saved again.
- What I did: not observed
- What I saw (heading, button, list, or error text): not observed
- Result: not observed

### Signed-out visit to /saved

- What I did: not observed
- Where I landed: not observed
- What I saw: not observed
- Result: not observed

## Mismatches with the script

After sign-in I do not see a Save button. On Your property listings, the My Crib card showed South Jordan, Price: $7,777,777.00, and Status: draft, and there is no Save button. On the search result Stillwater cottage, the screen showed Save and "We could not update your shortlist. Nothing was changed. Please try again." Open Saved, More like this, Remove, a signed-out visit to /saved, and a second investor were not observed.

## Privacy note

- Second test account available: not observed
- What I tried: not observed
- What I saw: not observed
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

I rehearsed on the local server at http://localhost:3001/. This was not the Production URL. After sign-in I do not see a Save button. On the search result Stillwater cottage, the screen showed Save and "We could not update your shortlist. Nothing was changed. Please try again." A second investor was not observed. Privacy between two investors was not tested. This rehearsal is not a merge and not a live Production check.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or .env value is in this file.
