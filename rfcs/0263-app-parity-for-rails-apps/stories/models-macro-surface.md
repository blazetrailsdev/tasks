---
title: "Read model macros from trails models and diff them against the Ruby side"
status: in-progress
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: parity-surfaces
packages: [app-parity, activerecord]
deps: [app-parity-package, models-ruby-macro-extract]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11891
claim: "2026-12-26T17:33:06Z"
assignee: "app-parity-first-npm-release"
blocked-by: null
closed-reason: null
---

## Context

`parity:app` counts only `def`s and `scope :name`; "methods a macro generates (`attr_*`, `delegate`, associations, `enum`) are not counted on either side" (`app-compare.ts` header). For a real app the model surface _is_ the macros.

## Acceptance criteria

- [ ] The TS side reads the same declarations **statically** with the TypeScript compiler API (as `tsDeclaredMembers` in `app-compare.ts` already does): `this.hasMany("…", {…})` and friends inside `static { … }` blocks and static initializers, matched by activerecord's own DSL names. Models are never imported or run, mirroring the never-booted Rails side.
- [ ] A new `models` surface reports per model: missing, extra, and option-mismatched macros (e.g. `dependent: :destroy` vs none). Option keys are compared after camelCase mapping.
- [ ] A non-literal option (a lambda, a constant) is compared by presence only and flagged as such.
- [ ] Writebook's models score is recorded in the PR.
