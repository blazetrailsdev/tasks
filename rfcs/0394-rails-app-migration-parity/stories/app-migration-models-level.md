---
title: "Models level: per-model macro drilldown incl. concerns and store_accessor"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report, models-macro-surface]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11904
claim: "2026-12-26T21:58:27Z"
assignee: "app-migration-config-level"
blocked-by: null
closed-reason: null
---

## Context

`app-compare.ts:12-14` leaves macro-generated surface uncounted. RFC 0263
`models-ruby-macro-extract` / `models-macro-surface` extract and diff
associations, validations, callbacks, `scope`, `enum` and `delegate` with
option keys. This story turns that into the `models` level and covers what the
macro list leaves out.

## Acceptance criteria

- [ ] The `models` level counts `def`s, `scope`s and every macro, so a model
      with no associations ported cannot reach 100%.
- [ ] `store_accessor`, `store`, `has_secure_password`, `has_one_attached` /
      `has_many_attached`, and `include <Concern>` are items; a concern's own
      macros are reported under `app/models/concerns/<file>`, not each includer.
- [ ] Option keys are compared after camelCase mapping; a mismatched key is its
      own item.
- [ ] Verified against writebook's `app/models`.
- [ ] Config: `levels.models.macros` adds app-specific macro names (a gem's
      `acts_as_*`) to count, each with the option keys to compare.
