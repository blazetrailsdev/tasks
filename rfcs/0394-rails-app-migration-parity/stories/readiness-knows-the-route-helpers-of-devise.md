---
title: "Readiness knows the route helpers devise_for draws"
status: in-progress
updated: 2027-01-02
rfc: "0394-rails-app-migration-parity"
cluster: app-readiness
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12230
claim: "2027-01-02T19:39:38Z"
assignee: "gem-map-covers-timeout-and-cgi"
blocked-by: null
closed-reason: null
---

## Context

With `devise_for :users` in the routes, readiness credits `current_user` and
`authenticate_user!` to devise, but reports `redirect_to new_user_session_path` as an unknown
method. Every app with Devise calls such helpers.

`#addDeviseHelpers` (`packages/app-parity/lib/readiness.ts:340`) builds the helpers of each
mapping, but not its routes. Devise draws them in `devise_session`, `devise_password`,
`devise_confirmation`, `devise_unlock` and `devise_registration`
(`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:376-418`).

## Acceptance criteria

- [ ] The `_path` and `_url` helpers of the sessions, passwords, confirmations, unlocks and
      registrations routes of a literal `devise_for` are known in controllers, views and
      mailers, such as `new_user_session_path` and `edit_user_password_url`.
- [ ] `as:`, `singular:`, `only:`, `skip:` and the `as` of an outer scope change the names as
      Devise does.
- [ ] `plan gems` counts none of them as a site of another gem.
- [ ] A helper that no `devise_for` draws stays an unknown method.
