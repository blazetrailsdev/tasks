---
title: "Measure what GeneratedRelationMethods saves, so the live-include ruling has a number"
status: done
updated: 2026-12-02
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: no-ruling
packages: [activerecord, scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11000
claim: "2026-12-02T02:56:39Z"
assignee: "generated-relation-methods-proxy-miss-cost-is-measured"
blocked-by: null
closed-reason: null
---

## Context

`ActiveRecord::Delegation::GeneratedRelationMethods` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation/delegation.rb:71-91`; `packages/activerecord/lib/relation/delegation.ts:118`) is filled one method at a time from `method_missing`. `include_relation_methods` includes one model's module into the four relation delegate classes of that model and of every descendant model (`delegation.ts`, `DelegateCache.includeRelationMethods`), so it has many includers.

Rails describes it as a cache: "This module creates compiled delegation methods dynamically at runtime, which makes subsequent calls to that method faster by avoiding method_missing." `methodMissing` (`delegation.ts`, below the class) gives the same answer without it.

It is one of the sites `live-include-module-sites-after-module-super-conversion` (RFC 0123, blocked) lists. This RFC's open question 2 asks the operator to choose between an includer-list exception and not generating. The second option's cost is unknown.

## Acceptance criteria

- [ ] A script under `scripts/bench/` measures, against built `dist` and outside vitest, a delegated relation call (`Post.where(...).someScopeOrClassMethod()`) served by a generated method and the same call served by the Relation Proxy's miss path, in ns per call.
- [ ] The two figures, and the share of delegated calls in one `/feed` request of `examples/twelve-dollar-server` (counted locally), are added to this RFC's README under open question 2.
- [ ] No behaviour changes in `packages/`.
