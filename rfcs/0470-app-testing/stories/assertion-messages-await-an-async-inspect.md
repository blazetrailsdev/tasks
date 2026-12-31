---
title: "Assertion messages await an async inspect"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12111
claim: "2026-12-31T10:59:50Z"
assignee: "assertion-messages-await-an-async-inspect"
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/lib/testing/assertions.ts` renders values in failure
messages with `rbInspect`, for Minitest's `mu_pp`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:127`). `rbInspect` applies
`String()` to the result of an own `inspect`
(`packages/ruby-compat/lib/object.ts:2429`), but `Relation#inspect` returns a
promise when the relation is unloaded (`packages/activerecord/lib/relation.ts:449`)
and `CollectionProxy#inspect` always does
(`packages/activerecord/lib/associations/collection-proxy.ts:391`).

A failing assertion on such a value therefore reads
"Expected [object Promise] to be empty.", and the query that `inspect` starts has
no owner, so it can still be running at fixture teardown. The passing path is not
affected: messages are built only on failure. `assertIncludes` / `assertNotIncludes`
rendered this way before trails#12089; that PR extended it to the other assertions.

In Rails the message shows the records
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:1318-1325`).

Converged shape: the arms that already return a promise (`assertEmpty`,
`assertNotEmpty`, `assertIncludes`, `assertNotIncludes`) await the rendering before
they raise. An assertion that is synchronous cannot await; it must at least start no
unowned query.

## Acceptance criteria

- `await assertEmpty(relation)` on an unloaded, non-empty relation fails with the message Rails gives, `Expected #<...Relation [...]> to be empty.`, and the same holds for the other three async-capable assertions.
- A failing synchronous assertion (`assertNil`, `assertPredicate`, `assertSame`) on an unloaded relation starts no query that nobody awaits, and its message has no `[object Promise]`.
- A test on a canonical model covers each case and fails on the current code.
