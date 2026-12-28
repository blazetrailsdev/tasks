---
title: 'Company sets inheritance_column = "type", which Rails'' company.rb does not'
status: draft
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps:
  - converge-new-sti-gate-drop-stienabled-disjunct
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

# Company and Membership set `inheritance_column`, which Rails' models do not

## Context

Two canonical test models assign the inheritance column where Rails relies on the default, `"type"`:

- `packages/activerecord/test/models/company.ts:748`: `Company.inheritanceColumn = "type";`
- `packages/activerecord/test/models/membership.ts:54`: `this.inheritanceColumn = "type";`

`company.rb` and `membership.rb` in `vendor/rails/v8.1.4.1/activerecord/test/models/` have no such line. The assignment used to be load-bearing through `stiEnabled`. That ended with `converge-new-sti-gate-drop-stienabled-disjunct`, which is done. With the Company line deleted, `inheritance.test.ts` passed on SQLite on 2026-12-14 (69 passed, 4 skipped).

The other assignments under `packages/activerecord/test/models/` are real: `parrot.rb:4`, `post.rb:247` and the later `:disabled` ones, and the three `dats/` models.

## Acceptance criteria

- [ ] Both lines are deleted.
- [ ] The Rails-mirrored inheritance and membership suites pass on SQLite, PostgreSQL and MariaDB.
