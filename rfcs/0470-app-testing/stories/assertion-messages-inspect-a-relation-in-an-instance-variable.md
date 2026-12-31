---
title: "assertion-messages-inspect-a-relation-in-an-instance-variable"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12135
claim: "2026-12-31T22:10:14Z"
assignee: "assertion-messages-inspect-a-relation-in-an-instance-variable"
blocked-by: null
closed-reason: null
---

## Context

`rbObjInspect` (`packages/ruby-compat/lib/object.ts:2285-2303`), Ruby's
`rb_obj_inspect`, renders each instance variable with `rbInspect`, which calls
`String(relation.inspect())` for a relation. So a failing `assertNil(obj)`, where
`obj` is a plain object that holds an unloaded relation in a field and has no
`inspect` of its own, prints `@posts=[object Promise]` and starts a query that
nothing awaits. trails#12122 fixed the Array, Hash and Set arms by
`withInspects` in `packages/activesupport/lib/testing/assertions.ts`, which does
not descend into an object's fields. Minitest's `mu_pp`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:127`) is `obj.inspect`, so
Rails shows the records there.

## Acceptance criteria

- A failing synchronous assertion on an object that holds an unloaded relation in
  a field has no `[object Promise]` in its message and starts no unowned query.
- An awaited assertion shows the records of that relation.
- A test on a canonical model covers both and fails on the old code.
