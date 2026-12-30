---
title: "One port test no longer satisfies several examples of the same name"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

Two examples in one spec file can have the same full name. `matchTests`
(`packages/app-parity/lib/rspec.ts:117`) looks a name up in a set, so one `it` in the port
matches both, and the level reads 2/2.

## Acceptance criteria

- [ ] The port's tests are counted: each one matches one example, active ones before
      pending ones.
- [ ] A name that the port has fewer times is missing for the rest.
- [ ] Examples with an interpolated title still match as they do today.
- [ ] A Minitest file with a method defined twice counts one test, since Ruby keeps the
      last.
