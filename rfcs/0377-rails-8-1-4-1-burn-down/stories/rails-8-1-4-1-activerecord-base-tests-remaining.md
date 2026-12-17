---
title: "BasicsTest no anonymous modules: every mixin module gets a Ruby name"
status: done
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - activerecord-base-no-anonymous-modules-remaining
deps-rfc: []
est-loc: null
priority: null
pr: trails#11524
claim: "2026-12-17T19:18:30Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-only-columns-and-base-tests` (trails#11497).
The other two tests that story left are filed as
`rails-8-1-4-1-activerecord-sqlite-column-types-on-queries` and
`rails-8-1-4-1-activerecord-define-attribute-methods-schema-cache-test`.

`BasicsTest > no anonymous modules` (`vendor/rails/v8.1.4.1/activerecord/test/cases/base_test.rb:119-121`):
`rbModAncestors(Photo)` yields plain-object modules with no Ruby name (`rbModName` is null),
e.g. the persistence error helpers. Each mixin module needs a class path.

## Acceptance criteria

- [ ] Every module in `rbModAncestors(Photo)` answers a Ruby name through `rbModName`.
- [ ] `no anonymous modules` ported into `base.test.ts` with its Rails name.
