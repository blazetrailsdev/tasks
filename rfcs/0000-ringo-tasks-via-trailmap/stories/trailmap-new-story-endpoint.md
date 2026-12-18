---
title: "trailmap: POST /stories ports tasks new as a markdown act"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ringo's CI-fixer (`webhook/ci_fixer.go:321`) and stats-fixer
(`webhook/statsfixer.go:148`) file stories in RFC 0061 with `tasks new <rfc>
<id> --title … --status ready --priority 0 [--body-file …] [--allow-empty]`.
trailmap's API has no creation verb. `app/models/rfc-status.ts` is the pattern
to copy for a markdown act: write the file, commit and push under
`withCheckoutLock`, then write the row.

## Acceptance criteria

- [ ] `POST /stories` takes `rfc`, `id`, `title`, `status`, `priority`, `body`,
      `allow_empty`. It writes the same file `tasks new` writes (byte-compared
      in a test against the CLI's output), then commits, pushes and inserts the row.
- [ ] An existing id → the CLI's "already exists" refusal as JSON with a
      non-200 status. `statsfixer.go` matches on that text.
- [ ] Unknown RFC and empty body without `allow_empty` → the CLI's refusals.
