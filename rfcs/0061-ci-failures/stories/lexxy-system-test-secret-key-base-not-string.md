---
title: "lexxy system test fails at load: secret_key_base must be a type of String"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11320
claim: "2026-12-11T15:30:12Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

`System Tests (chromium)` failed once on trails#11286 (run 48237336110, job
148075729489): `packages/lexxy/test/system/attachments.system.test.ts` failed
at collection with
``ArgumentError: `secret_key_base` for test environment must be a type of String``,
raised from the `secretKeyBase=` setter in
`packages/trailties/lib/application/configuration.ts:515`
(`vendor/rails/v8.0.5.2/railties/lib/rails/application/configuration.rb:516-528`).
The other 26 system test files (96 tests) passed. The same commit (5bd369fac2)
passed the same job one run earlier (48234675125), and the PR's diff was
dependency manifests only, so the failure is intermittent.

This is the third package to show it: turbo (trails#10550,
`turbo-system-test-secret-key-base-not-string`) and activestorage
(trails#11146, `activestorage-proxy-controller-secret-key-base-flake`) were
each fixed in their own test setup.

Unverified hypothesis: the setter's raising arm is reached by any non-nil value
that is not a present String, a blank String included. `generateLocalSecret`
(`configuration.ts:732-742`; `configuration.rb:634-644`) writes
`tmp/local_secret.txt` when it is absent and then reads it back. Two Vitest
workers booting apps on one root can interleave: one creates the file, the
other sees it exist and reads it before the bytes land, and gets `""`. Rails
has the same window, but runs one process per test run.

## Acceptance criteria

- [ ] The cause is named with evidence (a reproduction, or a log of the value
      the setter received), not assumed from the hypothesis above.
- [ ] The fix covers every system-test app that can hit it, not lexxy's setup
      alone: if it is the shared `tmp/local_secret.txt`, each worker's app has
      its own root or a seeded `secret_key_base`, and
      `Configuration#generateLocalSecret` stays as Rails has it.
- [ ] `System Tests (chromium)` passes on repeated runs.
