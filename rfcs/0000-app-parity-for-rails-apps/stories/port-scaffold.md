---
title: "Scaffold a trails port from a Rails app's models and schema"
status: draft
updated: 2026-11-29
rfc: "0000-app-parity-for-rails-apps"
cluster: scaffold
packages: [app-parity, trailties]
deps: [models-macro-surface, schema-compare, app-parity-init]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The "port from scratch" half of this RFC: use the same extraction to generate a starting point instead of only scoring one.

## Acceptance criteria

- [ ] `trails parity scaffold` writes, for every Ruby file the report lists as missing, a TS file at the `rubyFileToTs` path: models with their associations/validations/scopes/enums declared and method bodies as `throw new NotImplementedError("<ruby file>:<line>")` stubs.
- [ ] The trails schema file is generated from `db/schema.rb`, so the schema surface starts at 100%.
- [ ] Existing files are never overwritten; the command is re-runnable and only fills gaps.
- [ ] After scaffolding a fresh copy of writebook, `trails-parity` models and schema surfaces report 100% present (bodies are not scored), and the app typechecks.
