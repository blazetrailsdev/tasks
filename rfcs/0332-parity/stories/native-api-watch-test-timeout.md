---
title: "native-api-watch builds a TypeScript program inside a 5 s timeout"
status: draft
updated: 2026-12-23
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/test/native-api-watch.test.ts:60` ("reds when a shadowed native API becomes available unacknowledged") builds a TypeScript program inside the test, with the default 5 s timeout. Run alone on a busy machine (load about 140) it took 3.0 s and 3.3 s, and timed out in one of three runs; it also timed out beside four other checks. In CI it is part of the Preflight step `ruby-compat-native-tables` (`.github/workflows/ci.yml:537`), whose failure cancels the whole run.

It has no Rails counterpart; this is repo tooling. Found while working on trails#11752.

## Acceptance criteria

- [ ] The test has a timeout sized for building a TypeScript program, or builds it in a `beforeAll` with one
- [ ] What it asserts is unchanged
