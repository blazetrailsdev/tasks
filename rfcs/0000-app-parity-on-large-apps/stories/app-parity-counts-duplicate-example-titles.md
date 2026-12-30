---
title: "One port test no longer satisfies several examples of the same name"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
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
