---
title: "paper-trail: Widget specs, part 1 (recording)"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-where-object-queries"]
deps-rfc: []
est-loc: 590
priority: null
pr: trails#11779
claim: "2026-12-24T01:10:05Z"
assignee: "paper-trail-widget-specs-recording"
blocked-by: null
---

## Context

`widget_spec.rb` is 1,003 lines and 94 examples, more than one story. This part is lines
1-460 and 743-775: changesets, events, turning PaperTrail off, `whodunnit`, and the
matchers.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/widget_spec.rb:1-460`, `:743-775`

## Acceptance criteria

- [ ] Every example in those lines is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] The two parts share one test file, so `parity:test` matches it to `widget_spec.rb`.
