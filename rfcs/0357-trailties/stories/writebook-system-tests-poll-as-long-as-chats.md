---
title: "Writebook's system tests poll as long as chat's"
status: draft
updated: 2026-12-31
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 3
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/electron-writebook`'s three system tests time out now and then on a busy
machine: `expect.element(...).toBeInTheDocument()` gives up after Vitest's default
one-second poll ("Matcher did not succeed in time.", raised from
`packages/actionpack/lib/action-dispatch/system-test-case.ts:91`). Seen while working on
trails#12089 at a load average above 30 on 24 cores: two of three failed in
`book-cover`, `edit-page` or `publish-book.system.test.ts`, both with and without that
PR's example-app changes, and all three passed in a run on their own.

`examples/chat/vitest.config.ts` already raises the limit for browser runs:
`expect: browser ? { poll: { timeout: 10_000 } } : undefined`.
`examples/electron-writebook/vitest.config.ts` sets only the hook limit. No CI job runs
these tests yet (`electron-writebook-tests-run-in-ci`), so this should land with or
before that story.

## Acceptance criteria

- With `TRAILS_SYSTEM_TESTS`, `examples/electron-writebook/vitest.config.ts` sets the same `expect.poll.timeout` as chat's.
- The three system tests pass while another example suite runs beside them.
