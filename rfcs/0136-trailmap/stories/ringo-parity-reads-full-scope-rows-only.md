---
title: "ringo's parity page reads scope = 'full' compare rows only"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo: ringo (btwebooks).** The change lands there; trailmap then re-vendors `vendor/ringo/db/parity.go`.

## Context

trailmap#299 gave the five compare tables a `scope` column (`full`, `scoped`, `changed`), so one commit can have several rows per package. Every trailmap reader now reads `scope = 'full'` only. ringo reads the same tables without a filter in `webhook/parity.go`:

- `:198` `SELECT DISTINCT package FROM <table> WHERE repository = ?`
- `:312` the daily series, `GROUP BY day, s.package` with `MAX(p.merged_at)` and bare columns. With two rows for one commit, SQLite takes the figures from either.

Nothing is wrong today: trails uploads `parity-outputs-<sha>` only from the full job, so only `full` rows are stored. It must be fixed before anything stores scoped rows. `scripts/gate-ringo-parity.ts` compares the two endpoints and would then differ.

## Acceptance criteria

- [ ] Both queries read `scope = 'full'` rows only, and still work on a stats database from before the column existed.
- [ ] A Go test with a full and a scoped row for one commit and package gets the full row's figures.
- [ ] trailmap's vendored copy is updated, and `pnpm gate:parity` passes with a scoped row seeded.
