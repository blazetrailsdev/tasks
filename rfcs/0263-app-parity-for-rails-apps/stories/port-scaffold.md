---
title: "Scaffold a trails port from a Rails app's models and schema"
status: in-progress
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: scaffold
packages: [app-parity, trailties]
deps: [models-macro-surface, schema-compare, app-parity-init]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11903
claim: "2026-12-26T20:39:39Z"
assignee: "port-scaffold"
blocked-by: null
closed-reason: null
---

## Context

The "port from scratch" half of this RFC: use the same extraction to generate a starting point instead of only scoring one.

## Acceptance criteria

- [ ] `trails parity scaffold` writes, for every Ruby file the report lists as missing, a TS file at the `rubyFileToTs` path: models with their associations/validations/scopes/enums declared and method bodies as `throw new NotImplementedError("<ruby file>:<line>")` stubs.
- [ ] `db/schema.ts` (the same `Schema.define` format `ar db:schema:dump` writes) is generated from `db/schema.rb`, so the schema surface starts at 100%.
- [ ] Existing files are never overwritten; the command is re-runnable and only fills gaps.
- [ ] After scaffolding into an empty port directory pointed at `vendor/writebook/v1.2.9`, `trails-parity` models and schema surfaces report 100% present (bodies are not scored), and the app typechecks.
