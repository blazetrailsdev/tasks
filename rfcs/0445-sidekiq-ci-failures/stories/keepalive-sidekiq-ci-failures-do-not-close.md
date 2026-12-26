---
title: "Keep-alive: standing Sidekiq CI-failures intake — do not close"
status: draft
updated: 2026-12-26
rfc: "0445-sidekiq-ci-failures"
cluster: null
packages: [sidekiq]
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

RFC 0445 must stay `active` so that ringo can file a fixer story whenever Sidekiq's `main` goes red. `closeRfcIfComplete` (`src/rfc-close.ts`, and its copy in trailmap) closes an `active` RFC when its last open story lands. Its `NEVER_AUTO_CLOSE` list names only `0061-ci-failures`.

This story keeps one story open. It stays `draft`, so it never enters the ready queue. Do NOT promote, claim or implement it. `keepalive-standing-intake-do-not-close` does the same for RFC 0061.

## Acceptance criteria

- [ ] Never. Close this only if RFC 0445 is retired, or if `NEVER_AUTO_CLOSE` covers it in both tasks and trailmap.
