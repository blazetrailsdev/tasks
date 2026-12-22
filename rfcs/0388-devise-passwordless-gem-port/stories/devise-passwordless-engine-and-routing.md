---
title: "devise-passwordless: port the Engine and Mapper#devise_magic_link"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-web
packages: ["devise-passwordless"]
deps: ["devise-passwordless-monkeypatch"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:13Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`lib/devise/passwordless/rails.rb` (20): the `devise_passwordless.routing`
initializer calling `Devise.add_module(:magic_link_authenticatable, …)`
(`:5-10`) and the log filter check (`:13-17`);
`lib/devise/passwordless/routing.rb` (10).

## Acceptance criteria

- [ ] `Devise::Passwordless::Engine` is a trailties `Engine` with both
      initializers; `devise_for` on a magic-link model draws `magic_link#show`
      and the session routes.
- [ ] `devise_magic_link` is a protected member installed on actionpack's
      `Mapper` by `include()`.
