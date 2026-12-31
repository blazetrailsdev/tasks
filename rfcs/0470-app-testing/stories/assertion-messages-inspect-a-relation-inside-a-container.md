---
title: "assertion-messages-inspect-a-relation-inside-a-container"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12122
claim: "2026-12-31T15:59:48Z"
assignee: "actionview-active-record-unit-registers-its-after-fork-hook"
blocked-by: null
closed-reason: null
---

## Context

`muPp` (`packages/activesupport/lib/testing/assertions.ts`), Minitest's `mu_pp`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:127`), checks only the value
it is given for an async `inspect`. A relation inside an Array, a Hash or a Set
goes through `inspectAry` / `inspectHash` / `setInspect` to
`String(relation.inspect())` (`inspectValue`,
`packages/ruby-compat/lib/object.ts:2429`). So `assertNil([Post.all()])` prints
`[[object Promise]]` and starts a query that nothing awaits. Found in the review
of trails#12111, which fixed the top-level value.

## Acceptance criteria

- A failing `assertNil([Post.all()])` and
  `assertEqual({ posts: Post.all() }, {})` have no `[object Promise]` in their
  message and start no unowned query.
- `await assertIncludes(relation, [Post.all()])` shows the nested records.
- A test on a canonical model covers each and fails on the old code.
