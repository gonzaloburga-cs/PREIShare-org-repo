# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: `feature/saved-properties`
This file is the talk track only. It is not the rehearsal notes and not a pull request.

The demo follows the delivery plan: show the branch before anyone claims the public site has Save, `/saved`, or More Like This. Open More like this before Remove, so the suggestion is still on screen if only one property was saved.

## Who this is for

We will click through the private Saved list in the PREIshare app you already have. We will not tour code. The words on the sign-in screen say "sponsor." That still means one signed-in account, not a shared company list.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app, on the branch `feature/saved-properties`.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL. Production still serves `main`. A working public homepage does not mean `/saved` is live.
- We will not show passwords, keys, or `.env` values.
- Hiding the Save button is not what keeps the list private. The database keeps each shortlist with the signed-in account.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | The existing Sign in button on the page titled Sponsor sign in | Sponsor sign in. Then the dashboard for that account. | `src/routes/saved.tsx` sends a visitor who is not signed in to the existing login page | The shortlist is not a public page |
| Save from a property card | The button labeled Save on a listing card | The card shows the listing title, city, Price, and Status. The button then reads Saved — Remove. While it works it may read Saving… | `src/components/listings/ListingCard.tsx` and `src/components/listings/SavePropertyButton.tsx` | The save belongs to this signed-in account, not a shared company list |
| Same control on search | The same Save button on one search result | The page title is PREIshare property search. A result shows its title, a short description, and Similarity. The button uses the same Save and Saved — Remove labels. | `src/components/search/SearchResults.tsx` and `src/components/listings/SavePropertyButton.tsx` | Search listings are shared. Only the shortlist row is private |
| Open Saved | Nav label Saved | The address ends in `/saved`, not `/saved-properties`. The page heading is Saved properties. | `src/components/layout/navConfig.ts` and `src/routes/saved.tsx` | The page loads this account's rows. Do not type a user id in the address |
| More like this | The block under a saved row | The heading is More like this. While it loads, the sentence is Looking for similar listings…. If nothing remains, the sentence is No similar listings yet. | `src/components/saved/MoreLikeThis.tsx` | Suggestions are similar listings, not another investor's private saves. No new embedding column |
| Remove one | The button labeled Saved — Remove | The label may briefly read Removing…. That property leaves this account's shortlist. | `src/components/listings/SavePropertyButton.tsx` | This account removes its own row. The listing stays for everyone else |
| Investor B | Sign out on the dashboard, then sign in as B and open Saved | The existing button reads Sign out, then Signing out…. B's Saved properties page does not show A's property. | `src/routes/dashboard.tsx` for Sign out, and `src/routes/saved.tsx` for B's shortlist | Same app, different account. The database keeps each shortlist private |

## Talk track

### 1. Sign in as Investor A

Say: We are signing in as one investor, on the PREIshare app you already have. The heading says Sponsor sign in. That means this one account, not a company-wide list.
Click: the existing Sign in button. This is the login page the app already has. A visitor who opens Saved without signing in is sent here.
You should see: the dashboard for Investor A.
Privacy, in sponsor words: a person who is not signed in does not get this shortlist.

### 2. Save a property from a card

Say: This card is a listing that already exists. I will save the one whose title, city, and price are on the card. I am not reading out an account password.
Click: the button labeled Save on that card.
You should see: the label change to Saved — Remove. If the click is still working, it may say Saving…. If it says "We could not update your shortlist. Nothing was changed. Please try again," stop and say the save did not stick. The delivery plan already warns that Save can fail when the database change is not on the live database yet.
Privacy, in sponsor words: this save is for Investor A only.

### 3. Show the same control on search results

Say: Search is the shared list of properties. Saving one result still makes a private row for this investor.
Click: Search on the page titled PREIshare property search, then the Save button on one result.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: Saved is this account's shortlist. The address ends in `/saved`.
Click: the nav label Saved.
You should see: the heading Saved properties, and a line for the property you saved. You should not see a box that asks for a user id. If the list were empty, the page would say "You have not saved any properties yet."
Privacy, in sponsor words: this page is this account's list.

### 5. Open More like this

Say: These are similar listings, using the search this app already had. We did not add a new kind of search. I am opening this before I remove the save, so we can still see it on the one property we kept.
Click or point: the More like this block under the saved row.
You should see: the heading More like this, or the sentence Looking for similar listings… if it is still loading. If nothing similar remains, the sentence is No similar listings yet. Do not invent results. If it says "Similar listings could not be loaded. Try again later," say that out loud and move on.
Privacy, in sponsor words: these suggestions are not another investor's saved list, and we did not add a second embedding column.

### 6. Remove one

Say: We are taking this property off Investor A's list. We are not deleting the listing for everyone else.
Click: the button labeled Saved — Remove.
You should see: that property leave A's shortlist. The button may briefly say Removing….
Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Say: Same app, different signed-in person. Investor B should not see the property Investor A saved.
Click: the Sign out button already on the dashboard. Do not invent a new logout page. Sign in as Investor B on the same Sponsor sign in page. Open Saved again.
You should see: Investor A's property is absent. B may have their own saves. Those are not A's. If B has saved nothing, the page says "You have not saved any properties yet."
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or `.env` value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
