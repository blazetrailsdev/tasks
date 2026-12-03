---
title: "Ringo-unreachable tests aim at fetch's bad port 1, not a refused connection"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#239
claim: "2026-12-03T21:41:35Z"
assignee: "audit-raw-500s-on-a-missing-file"
blocked-by: null
closed-reason: null
---

## Context

Found in trailmap#236. `fetch` refuses port 1 as a "bad port" before it connects, so `cause.message` is `bad port` with no `code`. Several trails tests aim `RINGO_BASE` at `http://127.0.0.1:1` and assert only `toContain("ringo is unreachable")`, so they get `ringo is unreachable: fetch failed`:

- `test/controllers/deploys-controller.test.ts:168,242`
- `test/controllers/fleet-controller.test.ts:286,427,536`

The Rails twin gets a real ECONNREFUSED, which reads `connection refused`. So these tests neither exercise a refused connection nor pin the shared wording.

## Acceptance criteria

- Each of those tests uses a real closed port: listen on 0, close, then fetch, as `test/lib/ringo-failure.test.ts` does. Share that as one helper in `test/support`.
- Each test asserts the full text `ringo is unreachable: connection refused`.
