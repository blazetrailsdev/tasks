---
title: "isolation-includes-without-spec-type-run-unisolated"
status: draft
updated: 2026-12-12
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails isolates a test class by `include ActiveSupport::Testing::Isolation`
alone. In trails the Vitest describe is tied to its class by
`registerSpecType` (`packages/activesupport/lib/testing/autorun.ts`, `describe`),
so a file that includes `Isolation` and never registers runs un-isolated in the
Vitest parent, with no error. 18 of the 70 files under `packages/trailties/test`
that include it do this:

- `test/application/`: `active-storage/engine-integration`,
  `active-storage/validating-service`, `credentials.trails`, `help`, `version`,
  `watcher`
- `test/command/help-integration`
- `test/commands/`: `boot`, `credentials`, `devcontainer`, `encrypted`,
  `initializers`, `middleware`, `rake`, `restart`, `routes`, `stats`,
  `unused-routes`

`test/application/action-controller-test-case-integration.test.ts:139` registers
`WithExecutorIntegrationTest` and `WithoutExecutorIntegrationTest`, but nests
both under an unregistered outer `describe`. `autorun.ts`'s `describe` takes the
parent's class over the registered one (`stackLast || specType(suite.name)`), so
both tests also run with `ISOLATION_TEST` unset.

`watcher.test.ts` fails once registered, because it then boots in development:
see `file-watcher-readers-cannot-build-evented-checker`, which must land before
that one file is registered. Found in review of trails#11386.

## Acceptance criteria

- Every trailties test class that includes `Isolation` is registered for its
  describe, and each of its tests runs in a child (`ISOLATION_TEST` is set).
- `watcher.test.ts` is registered after
  `file-watcher-readers-cannot-build-evented-checker`.
- A class that includes `Isolation` without being registered is reported by a
  test or lint rule.
