---
title: "Re-read every recited Rails citation against the v8.1.4.1 tree"
status: in-progress
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: post-flip
packages: [parity]
deps: [flip-the-rails-ref-to-v8-1-4-1]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11372
claim: "2026-12-12T00:29:11Z"
assignee: "converge-8-1-test-fixtures-and-models"
blocked-by: null
closed-reason: null
---

## Context

RFC 0191's `reread-the-recited-rails-citations-against-v8-0-5-1`.
`vendor:recite` rewrites a citation's version mechanically; the saved
`--check` list is the worklist of citations whose text must be re-read.
`vendor:recite` does not scan `vendor/` (RFC 0191 Changelog, 2026-12-01).

## Acceptance criteria

- [ ] Each citation in `rails-v8.0.5.2-v8.1.4.1.recite-check.txt` is re-read
      against `vendor/rails/v8.1.4.1/`; a moved line range is corrected and a
      changed body is a ledger row or a fix.
- [ ] The citations in `vendor/sources.ts` and `vendor/README.md` are re-read
      by hand.
