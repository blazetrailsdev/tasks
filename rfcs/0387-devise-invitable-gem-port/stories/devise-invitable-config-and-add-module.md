---
title: "devise_invitable: port lib/devise_invitable.rb (Devise config accessors, add_module :invitable)"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-models
packages: ["devise-invitable"]
deps: ["devise-invitable-package-setup"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11727
claim: "2026-12-22T21:08:36Z"
assignee: "devise-invitable-config-and-add-module"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise_invitable/v3.1.0/lib/devise_invitable.rb` (164): the
`DeviseInvitable` autoloads, the `Devise` `mattr_accessor`s (`:42-146`, with
the `invited_by_class_name=` / `invited_by_foreign_key=` deprecation writers at
`:86`, `:96`), `DeviseInvitable.deprecator` / `warn_deprecated_invited_by_setting`
(`:150-162`) and `Devise.add_module :invitable` (`:164`). Also
`lib/devise_invitable/routes.rb` (14), which reopens
`ActionDispatch::Routing::Mapper` with `devise_invitation`.

## Acceptance criteria

- [ ] Every accessor is a `Devise` module attribute under its Rails name
      (camelCased), with Rails' defaults; the two deprecation writers warn
      through the gem's deprecator.
- [ ] `Devise.add_module("invitable", …)` registers the controller, model and
      route exactly as `:164`; `Devise.ALL` includes `invitable`.
- [ ] `devise_invitation` is installed on actionpack's `Mapper` by `include()`.
