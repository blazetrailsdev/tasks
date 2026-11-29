---
title: "Score the model macro surface: associations, validations, callbacks, scopes, enums"
status: draft
updated: 2026-11-29
rfc: "0000-app-parity-for-rails-apps"
cluster: parity-surfaces
packages: [app-parity, activerecord]
deps: [app-parity-package]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity:app` counts only `def`s and `scope :name`; "methods a macro generates (`attr_*`, `delegate`, associations, `enum`) are not counted on either side" (`app-compare.ts` header). For a real app the model surface _is_ the macros.

## Acceptance criteria

- [ ] The Ruby extractor records, per model class, each `has_many` / `has_one` / `belongs_to` / `has_and_belongs_to_many` (name + option keys/values that are literals), `validates*` / `validate`, `before_*`/`after_*`/`around_*` callbacks, `scope`, `enum`, `delegate`, `has_secure_password`, `has_one_attached`/`has_many_attached`, `has_rich_text`, `store`/`store_accessor`, `serialize`, and `include`d concerns.
- [ ] The TS side reads the same declarations from trails model classes (`this.hasMany("…", {…})`, `static { … }` blocks, `this.validates(…)`), reusing activerecord's own DSL names.
- [ ] A new `models` surface reports per model: missing, extra, and option-mismatched macros (e.g. `dependent: :destroy` vs none). Option keys are compared after camelCase mapping.
- [ ] A non-literal option (a lambda, a constant) is compared by presence only and flagged as such.
- [ ] Writebook's models score is recorded in the PR.
