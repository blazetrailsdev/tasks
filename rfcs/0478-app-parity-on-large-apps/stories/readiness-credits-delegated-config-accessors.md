---
title: "The readiness manifest credits accessors that trails defines with delegate"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: [parity, actionpack]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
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
runtime. The manifest of `0.1.0-alpha0.21` marks 14 names of this module unported, seven
readers and their writers.

`AbstractController::Base` has `config`, `config=` and `configure` marked too, and those
are right: trails still includes `ActiveSupport::Configurable` there, where Rails 8.1 has
a `class_attribute`. `abstract-controller-config-is-a-class-attribute` (RFC 0291) owns
that gap.

This is a wrong answer to the one question readiness exists for.

## Acceptance criteria

- [ ] The seven accessors and their writers read as ported in the manifest, on the class
      and on the instance.
- [ ] The status comes from reading the `delegate.call(...)` in the trails source, not
      from a hand list. An accessor that trails does not delegate still reads as unported.
- [ ] The `config`, `config=` and `configure` rows of `AbstractController::Base` stay
      unported until `abstract-controller-config-is-a-class-attribute` (RFC 0291) ships.
      The one other `unported` row under `AbstractController` and `ActionController`,
      `DeprecatedEscapeJsonResponses#escape_json_responses=`, is checked against the
      source, and is fixed or gets a story.
- [ ] No `parity:api` percentage goes down.
- [ ] A test in `packages/parity/test/api-compare/readiness-manifest.test.ts` covers a
      delegated accessor and one that is missing.
