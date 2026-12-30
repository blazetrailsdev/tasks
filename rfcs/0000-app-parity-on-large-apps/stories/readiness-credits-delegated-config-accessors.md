---
title: "The readiness manifest credits accessors that trails defines with delegate"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: readiness
packages: [parity, actionpack]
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

A controller that reads `request_forgery_protection_token` is told that
`ActionController::RequestForgeryProtection#request_forgery_protection_token` is unported.
trails has it:
`packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts:269` calls
`delegate.call(base, "requestForgeryProtectionToken=", "requestForgeryProtectionToken", { to: "config" })`,
as Rails does
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/request_forgery_protection.rb:74`).

`buildRailsManifest` (`packages/parity/lib/api-compare/readiness-manifest.ts:62`) takes
the status from the missing rows of `parity:api`, which has no row for a name defined at
runtime. The manifest of `0.1.0-alpha0.21` marks 18 names of this module unported, nine
readers and their writers. `AbstractController::Base.config`, `config=` and `configure`
are marked too; whether for the same reason is not checked.

This is a wrong answer to the one question readiness exists for.

## Acceptance criteria

- [ ] The nine accessors read as ported in the manifest, on the class and on the instance.
- [ ] The status comes from reading the `delegate.call(...)` in the trails source, not
      from a hand list. An accessor that trails does not delegate still reads as unported.
- [ ] Each of the other `unported` rows of `AbstractController` and `ActionController` in
      the manifest is checked against the source, and a wrong one is fixed or gets a
      story.
- [ ] No `parity:api` percentage goes down.
- [ ] A test in `packages/parity/test/api-compare/readiness-manifest.test.ts` covers a
      delegated accessor and one that is missing.
