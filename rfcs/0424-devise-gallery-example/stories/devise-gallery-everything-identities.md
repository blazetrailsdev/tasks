---
title: "devise-gallery: one user signs in with any linked provider"
status: in-progress
updated: 2027-01-02
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise", "devise-security", "omniauth", "website"]
deps:
  - devise-gallery-everything-account
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12207
claim: "2027-01-02T02:52:30Z"
assignee: "devise-gallery-everything-identities"
blocked-by: null
closed-reason: null
---

## Context

The "everything" account type should let one user sign in with any provider they have linked: GitHub,
GitLab, Facebook and others. Devise allows `omniauthable` on one model only, but that model can have any
number of providers.

`User` keeps one `provider` and one `uid` column, and
`examples/devise-gallery/app/models/user.ts:21-25` builds a new user from them with a random password.
`examples/devise-gallery/app/controllers/users/omniauth-callbacks-controller.ts` matches on provider and ID
and links only for a signed-in user. Those rules are right, but one pair of columns remembers one
provider.

Two things were read in the code and not run. The random password (`Devise.friendlyToken()`) may fail
`secureValidatable`'s rules. Once it expires, devise-security's change page asks for a current password
that the user has never seen
(`vendor/devise-security/v0.18.0/app/controllers/devise/password_expired_controller.rb:79-93`).

Live sign-in needs an app registered with each provider. The gallery has setup pages for them and no
credentials.

## Acceptance criteria

- [ ] An `identities` table holds one row per linked login, unique on provider and ID. A user has many.
- [ ] A known login signs its user in, whatever email the provider sends now.
- [ ] A new login, while signed in, is linked only after the user confirms it is them. A login that belongs
      to another user is refused.
- [ ] A new login whose email already has an account is not linked or signed in. The page asks the user to
      sign in first and then link it.
- [ ] A new login with an unknown email creates an account. The email counts as confirmed only when the
      provider says that it verified it.
- [ ] A new login with no email asks for one, and confirms it by mail before the account can sign in.
- [ ] The account page lists the linked providers and unlinks them. It refuses to remove the last way in.
- [ ] A user who never set a password is not sent to the expired-password page, and can set a password.
      Signing up through a provider always passes `secureValidatable`.
- [ ] The callback passes `event: "authentication"`.
- [ ] GitHub, GitLab and Facebook are configured, and each button shows only when its keys are set. The
      `developer` provider works without keys.
- [ ] Sign-in through a provider works for this account type and for `User`, or `User`'s page moves here.
- [ ] Integration tests cover each rule above with `OmniAuth.config().testMode` and a mocked response for
      each of the three providers. The README says that live sign-in is not tested.
