---
title: "Measure basicObjRespondTo on /feed after the per-class virtual-attribute cache"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 80
priority: 1
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On the `/feed` benchmark of `examples/twelve-dollar-server` (profile taken 2026-10-30, after trails#9482), `basicObjRespondTo` (`packages/ruby-compat/src/object.ts:694`) is the largest single JS function: 3.8% of self time, and 1.9% on `/posts/250000`. Rails has no comparable cost. 73% of those samples come from one caller, `instantiateInstanceOf` (`packages/activerecord/src/persistence.ts:968`, the check at `:980`), so it runs per loaded record. Rails' `instantiate_instance_of` (`vendor/rails/v8.0.2/activerecord/lib/active_record/persistence.rb:311`) is `klass.allocate.init_with_attributes(...)` with no such check. The loop is not removable: it defines a singleton reader for a selected column that is not a real attribute (an alias, for example), which Rails answers through a record's `method_missing` (`activerecord/lib/active_record/attribute_methods.rb`). Records are not Proxies (CLAUDE.md § "Records are not Proxies"), so that behaviour has to stay. On a record every name misses the `core` classification in `basicObjRespondTo`, after a chain of `instanceof` tests.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- The per-record loop is gone: `_virtualAttributeNames` (`packages/activerecord/lib/persistence.ts:1010`) caches the answer per class and column-name set.
- The `/feed` profile was not taken again.

## Acceptance criteria

- [ ] `basicObjRespondTo` is at most 1% of `/feed` self time on the same profile. If it is, this story closes with the figure.
- [ ] `/feed` CPU per request has not regressed against the profile above, and the cache carries a `@perf` tag with its measurement.
- [ ] A test covers a selected alias reading as a property on every record.
