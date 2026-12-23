---
title: "paper-trail: entry point, Config, Request, ModelConfig and serializer specs"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-specs
packages: []
deps: ["paper-trail-dummy-models"]
deps-rfc: []
est-loc: 690
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

These test code from the core stories but need the dummy models.

`request_spec.rb` starts a `Thread` inside a block and expects the default store there. A
new `Thread` does not see the fork, so the port keeps that example
(`packages/activesupport/lib/isolated-execution-state.ts`).

If the PR goes over the ceiling, ship `config_spec.rb` last and file the rest.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/paper_trail/request_spec.rb` (165 lines, 14 examples)
- `spec/paper_trail/config_spec.rb` (278 lines, 22 examples)
- `spec/paper_trail_spec.rb` (107 lines, 15 examples)
- `spec/paper_trail/model_config_spec.rb` (106 lines, 9 examples)
- `spec/paper_trail/serializer_spec.rb` (94 lines, 5 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] No example is changed because the store is not `RequestStore`.
