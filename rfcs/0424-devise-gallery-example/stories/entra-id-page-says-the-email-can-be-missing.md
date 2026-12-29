---
title: "devise-gallery: say on the Entra ID page that the email can be missing"
status: in-progress
updated: 2026-12-29
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#12043
claim: "2026-12-29T22:46:04Z"
assignee: "entra-id-page-says-the-email-can-be-missing"
blocked-by: null
closed-reason: null
---

## Context

Finding 9 of the last review of trails#11979, which merged before the fix was pushed.

`examples/devise-gallery/app/views/provider-setups/_entra-id.html.tse`, the last step of the list, says never to
match an existing account by `auth.info.email`. It does not say that the email can be missing. The strategy passes on the
token's `email` claim as sent, `nil` if there is none
(`omniauth-entra-id/lib/omniauth/strategies/entra_id.rb:127`), and the gallery's `User` needs an email. The GitHub,
Google, Facebook and Discord pages all say to refuse a new account without one.

The sentence to add, after "so that Devise sends one.": "The email can also be missing: refuse a new account
without it."

## Acceptance criteria

- [ ] The Entra ID setup page says that the email can be missing, and to refuse a new account without one.
- [ ] `test/integration/gallery.test.ts` still passes.
