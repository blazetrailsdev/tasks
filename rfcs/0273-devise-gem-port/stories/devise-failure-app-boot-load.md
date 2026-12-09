---
title: "devise-failure-app-boot-load"
status: closed
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: the awaited load step shipped in trails#11303 (devise.failure_app initializer), so this follow-up has no work left"
---

## Context

`Devise::FailureApp` is ported (`packages/devise/lib/failure-app.ts`,
`vendor/devise/v5.0.4/lib/devise/failure_app.rb`). Its class body includes
`Rails.application.routes.url_helpers` (`failure_app.rb:14-15`), so it can only
evaluate once the application exists. `Devise.autoload("FailureApp", ...)`
(`packages/devise/lib/devise.ts:132`) now seats `Devise.loadPath["devise/failure_app"]`,
but nothing awaits it at boot, so `Delegator#failureApp`
(`packages/devise/lib/delegator.ts`, `vendor/devise/v5.0.4/lib/devise/delegator.rb`)
and `Mapping#defaultFailureApp` (`packages/devise/lib/mapping.ts:149`) read
`undefined` in an application; only the test imports the file. Ruby resolves the
constant on first reference through `autoload`.

## Acceptance criteria

- A booted application has `Devise.FailureApp` seated before the first request,
  by an awaited load step following the ratified "An adapter file is loaded by an
  awaited step" shape (CLAUDE.md), not by an import in `index.ts`.
- A `.trails.test.ts` boots the test app and asserts `Devise.FailureApp` is the
  class without the test importing `failure-app.js`.
