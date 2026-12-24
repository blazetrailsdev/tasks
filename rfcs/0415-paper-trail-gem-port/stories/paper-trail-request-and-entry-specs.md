---
title: "paper-trail: entry point, Request and ModelConfig specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-rest"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:36Z"
assignee: "paper-trail-request-and-entry-specs"
blocked-by: null
---

## Context

These test code from the core stories but need the dummy models.

`request_spec.rb` starts a `Thread` inside a block and expects the default store there. A
new `Thread` does not see the fork, so the port keeps that example
(`packages/activesupport/lib/isolated-execution-state.ts`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/paper_trail/request_spec.rb` (165 lines, 14 examples)
- `spec/paper_trail_spec.rb` (107 lines, 15 examples)
- `spec/paper_trail/model_config_spec.rb` (106 lines, 9 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] No example is changed because the store is not `RequestStore`.
