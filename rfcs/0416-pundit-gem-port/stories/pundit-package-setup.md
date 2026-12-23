---
title: "Vendor pundit 2.5.2 and create @blazetrails/pundit with its errors and cache stores"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-core
packages: ["pundit"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:26Z"
assignee: "pundit-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1 and 8. Nearest precedent: `packages/responders` (package, generators
and templates build) and the `dotenv` entry in `vendor/sources.ts`.

Upstream files, in `vendor/pundit/v2.5.2/`:

- `lib/pundit/version.rb`
- `lib/pundit/error.rb`: `Error`, `NotAuthorizedError`, `InvalidConstructorError`,
  `AuthorizationNotPerformedError`, `PolicyScopingNotPerformedError`,
  `NotDefinedError`
- `lib/pundit/cache_store.rb`, `cache_store/null_store.rb`,
  `cache_store/legacy_store.rb`

## Acceptance criteria

- [ ] `pundit` is in `vendor/sources.ts` and `sources.lock.json` at `v2.5.2`, with
      `compareApi` and `compareTests` on.
- [ ] `packages/pundit` exists and is enrolled in CI, the parity gates and the
      release. Trailties and vitest are optional peers, and a test imports the
      root entry without them.
- [ ] Every file above is ported. `NotAuthorizedError` takes a string or
      `{ query, record, policy, message }`, and its default message names a class
      record as `Post` and an instance as `this Post`.
- [ ] `rbModName(NotAuthorizedError)` is `Pundit::NotAuthorizedError`, so
      `rescueResponses["Pundit::NotAuthorizedError"]` works.
- [ ] `LegacyStore#fetch` stores on `||=` semantics through `get` and `set`, for a
      ruby-compat `Hash` and for a custom cache object.
- [ ] Files not ported yet are recorded against the story that ports them.
