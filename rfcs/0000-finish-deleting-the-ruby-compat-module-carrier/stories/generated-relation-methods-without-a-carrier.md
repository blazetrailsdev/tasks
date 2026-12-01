---
title: "GeneratedRelationMethods needs no carrier"
status: draft
updated: 2026-12-01
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActiveRecord::Delegation::GeneratedRelationMethods` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation/delegation.rb:71-91`; `packages/activerecord/lib/relation/delegation.ts:118`) is filled one method at a time from `method_missing` (`generate_relation_method`, `:50`). `include_relation_methods` (`:55-58`) includes one model's module into the four relation delegate classes of that model and of every descendant model, so it has many includers and no single owner.

It is a cache: "This module creates compiled delegation methods dynamically at runtime, which makes subsequent calls to that method faster by avoiding method_missing" (`delegation.rb:96-99`). `method_missing` gives the same answer without it.

## Acceptance criteria

- [ ] Blocked until this RFC's open question 2 is ruled on.
- [ ] As ruled: an includer-list exception recorded in CLAUDE.md beside `RoutesHelpers.with`, or `generateMethod` answers through the Proxy miss with the cost measured and receipted.
- [ ] Before the ruling is asked for, the cost of a delegated call through the Proxy miss against a generated method is measured outside vitest and put in the RFC.
- [ ] `GeneratedRelationMethods` does not extend `Module`.
