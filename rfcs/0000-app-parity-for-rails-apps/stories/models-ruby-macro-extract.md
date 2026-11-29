---
title: "Extract model macros from the Rails app with Prism"
status: draft
updated: 2026-11-29
rfc: "0000-app-parity-for-rails-apps"
cluster: parity-surfaces
packages: [app-parity]
deps: [app-parity-package]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The Ruby half of the models surface, split from `models-macro-surface` so each extractor is its own reviewable story.

## Acceptance criteria

- [ ] The Ruby extractor records, per model class, each `has_many` / `has_one` / `belongs_to` / `has_and_belongs_to_many` (name + option keys/values that are literals), `validates*` / `validate`, `before_*`/`after_*`/`around_*` callbacks, `scope`, `enum`, `delegate`, `has_secure_password`, `has_one_attached`/`has_many_attached`, `has_rich_text`, `store`/`store_accessor`, `serialize`, and `include`d concerns.
- [ ] Output is a per-model JSON list `{ macro, name, options: { key: literal | "<non-literal>" }, line }`, with fixture tests over writebook's `app/models`.
