---
title: "write-a-belongs-to-with-a-record-beside-a-hand-typed-reader"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

A `belongs_to` reader and writer have different types: reading loads the record, writing takes one (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/builder/association.rb:103-115`). `renderSingularAssoc` (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:755`) gives both, but `Room` in `examples/chat/app/models/room.ts` writes the reader by hand, `declare creator: Promise<User>`, which also types the writer.

`examples/chat/app/models/first-run.ts:19` therefore writes `room.creator = administrator as never`. Without the cast: TS2739 "Type 'User' is missing the following properties from type 'Promise<User>': then, catch, finally, [Symbol.toStringTag]".

## Acceptance criteria

- [ ] `room.creator = administrator` compiles in `first-run.ts` with no cast, and every read of `room.creator` keeps compiling.
- [ ] No hand-written accessor pair is added to `Room`: the type comes from the `belongsTo` call.
- [ ] `pnpm examples:typecheck` and the chat tests pass.
