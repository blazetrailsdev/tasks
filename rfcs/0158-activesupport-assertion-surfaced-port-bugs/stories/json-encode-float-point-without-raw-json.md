---
title: "JSON.encode drops a whole Float's point on engines without JSON.rawJSON"
status: in-progress
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 140
pr: trails#11433
claim: "2026-12-14T15:56:05Z"
assignee: "redis-distributed-constructor-calls-add-node"
blocked-by: null
closed-reason: null
---

## Context

`JSONGemEncoder#_jsonifyFloat` (`packages/activesupport/lib/json/encoding.ts:67-72`) keeps the
point of a whole-valued Float through `JSON.rawJSON`. On an engine without `JSON.rawJSON` it
returns the boxed Number, so `ActiveSupport::JSON.encode({ a: 1.0 })` is still `{"a":1}` there.
Node, the only engine the tests run on, has it.

Rails' `stringify` calls `::JSON.generate`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb`), whose
`generate_json_float` (`vendor/ruby/v3.3.11/ext/json/generator/generator.c:1014`) writes the
Float's `to_s`, so Ruby answers `{"a":1.0}` on every host. Landed partly in trails#11395.

## Acceptance criteria

- `ActiveSupportJSON.encode({ a: new Number(1) })` is `{"a":1.0}` with `JSON.rawJSON` stubbed to
  `undefined`, and a string value that looks like any placeholder used is left alone.
- No cost is added to the path on engines that have `JSON.rawJSON`.
