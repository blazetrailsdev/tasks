---
title: "paper-trail: Widget specs, part 2 (navigation, callbacks, touch)"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-widget-specs-recording"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11779
claim: "2026-12-24T01:10:07Z"
assignee: "paper-trail-widget-specs-reify-and-navigation"
blocked-by: null
---

## Context

Lines 463-741 and 779-1003: `versionAt`, `versionsBetween`, next and previous, callbacks,
rollback, touch and `updateColumns`.

The two examples at `:701` and `:734` measure allocated memory. Node reports no such
count, so they are skipped for good (RFC § Design 8).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/widget_spec.rb:463-741`, `:779-1003`

## Acceptance criteria

- [ ] Every other example in those lines is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] The two memory examples are `it.skip` under a `PERMANENT-SKIP:` line that cites trails `docs/porting/runtime-facts.md`. `spec/support/performance_helpers.rb` is not ported.
