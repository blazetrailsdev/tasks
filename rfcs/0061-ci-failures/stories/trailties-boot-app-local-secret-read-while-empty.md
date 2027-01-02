---
title: "trailties boot-app workers can read tmp/local_secret.txt before it is written"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Trailties Tests (6)` failed once on trails#12212 (run 53315496665, job
165112400422), a PR that touches neither the test, the fixture nor
`configuration.ts`. `packages/trailties/test/server/serve.trails.test.ts:34`
raised ``ArgumentError: `secret_key_base` for test environment must be a type
of String, got: ""`` from the setter at
`packages/trailties/lib/application/configuration.ts:562`. The other 1,037
tests in the job passed, and the file passes alone.

Likely cause, not reproduced: `generateLocalSecret`
(`packages/trailties/lib/application/configuration.ts:793-803`) checks that
`tmp/local_secret.txt` exists, writes it if not, then reads it, as Rails does
(`vendor/rails/v8.1.4.1/railties/lib/rails/application/configuration.rb:653-663`).
Many trailties test files boot `packages/trailties/test/fixtures/boot-app` from
parallel Vitest workers on one root. `tmp/` is ignored by git, so on a fresh CI
checkout one worker can see the file before its bytes land and read `""`.

`lexxy-system-test-secret-key-base-not-string` describes the same window in
other packages. They write the secret before the workers start, in a Vitest
`globalSetup`, as `packages/actiontext/test/support/local-secret.ts` does.
`boot-app` has no such step.

## Acceptance criteria

- [ ] The cause is confirmed by reading an empty `tmp/local_secret.txt` in
      `boot-app` and getting the same error.
- [ ] `boot-app/tmp/local_secret.txt` is complete before any trailties worker
      boots the app, on a checkout where it does not exist.
- [ ] `Configuration#generateLocalSecret` keeps the Rails body.
