---
title: "devise-gallery: link a login that a never-confirmed account still holds"
status: draft
updated: 2027-01-02
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/devise-gallery/app/controllers/everythings/omniauth-callbacks-controller.ts` (trails#12207) refuses to link a
login that an account nobody ever confirmed still holds. `complete` lets a signed-out visitor replace such an account
(`isReplaceable`, line 77), but a signed-in account goes to `link` first, and line 102 refuses any identity whose
`everything_id` is another account's.

The reviewer reproduced it with a mocked Facebook login that sends no email:

1. Type `typo@example.com` on the "Your email" page. An unconfirmed account now holds the login.
2. Come back with the same login and type `katherine@example.com`, which has an account. The page answers "Email has
   already been taken", and says to sign in to that account first and then link Facebook on its page.
3. Sign in as Katherine and link it. The answer is `typo@example.com already signs in to another account`.

That is untrue, as nobody can sign in to that account, and it contradicts the page's own advice.

This is app code with no counterpart in Devise. `Everything#isNeverUsed` (`app/models/everything.ts:123`) says whether
an account was never confirmed and has a generated password, and `Everything.signUp` (line 83) already destroys such
an account in the transaction that replaces it.

## Acceptance criteria

- While signed in, a login held by an account that `isNeverUsed()` goes to the page that asks for the password, as a
  new login does.
- `IdentitiesController#create` destroys that account and saves the link in one transaction, and checks
  `isNeverUsed()` again there. If the link is not saved, the account is kept.
- A wrong password changes nothing.
- A login of any other account is still refused with `already_linked`.
- `test/integration/identities.test.ts` covers the three steps above for each provider.
