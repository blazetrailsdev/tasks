---
title: "skipped-superclass-statics-count-as-written"
status: closed
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Fixed in trails#12124, in walker.ts readSkippedMember, with tests in virtualize.trails.test.ts."
---

## Context

A registered macro's scope or static member is left out of a model when a superclass writes a static member or `scope` of that name (`writtenStatics`, `packages/activerecord-cli/lib/type-virtualization/state-machines.ts`, trails#12124). A superclass marked `@trails-typegen skip` is missed: `buildClassInfo` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` sends its members to `readSkippedMember`, which reads only `stateMachine` and macro calls, and never reaches `recordExistingMember`. So `existingStaticMembers` and its `scope` calls are empty.

With a hand-written `static on(id: number)` on a skipped `Parent`, an `aasm` state `on` in `Child` still declares `static on`. The gem creates no scope there, because `respond_to?` sees inherited methods (`vendor/aasm/v6.0.0/lib/aasm/persistence/base.rb:72`).

## Acceptance criteria

- A static member and a `scope` call written by a skipped superclass count as written, in one file and across files.
- A skipped class still gets no declarations of its own.
- A test in `packages/activerecord-cli/test/type-virtualization/virtualize.trails.test.ts` covers both, and fails without the change.
