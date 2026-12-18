---
title: "ruby-compat: Enumerable.find takes ifnone and the block in separate slots"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: edge case with no caller"
---

## Context

`packages/ruby-compat/lib/array.ts` `ARRAY_METHOD_TABLE.detect` (trails#8854)
decides whether a block was given with `rbObjIsProc(argv.at(-1))`, then hands
`argv` to `Enumerable.find` (`packages/ruby-compat/lib/enumerable.ts`), which
pops its last argument as the block.

`enum_find` (`vendor/ruby/v3.3.11/enum.c:361`) takes an optional `ifnone`
callable and a block, and `RETURN_ENUMERATOR`s when no block is given. So
`ary.detect(-> { 0 })` with no block answers an enumerator in Ruby. Here the
lambda is the last argument, is read as the block, and is called with each
element. JS cannot tell a trailing lambda from a block by position; the
convention that a trailing function is the block is `blockArg`
(`packages/ruby-compat/lib/string/support.ts:19-33`).

The only trails caller is `Relation#detect`
(`packages/activerecord/lib/relation.ts`, `ENUMERABLE_DELEGATES.detect`), which
always passes the block alone.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `ARRAY_METHOD_TABLE.detect` takes `(self, ifNone, block)`, `Relation#detect` passes `undefined` for `ifNone`, and `rbFSend([1, 2], "detect", lambda)` answers the elements.
- `Enumerable.find` is still variadic and pops its block off the argument list (`packages/ruby-compat/lib/enumerable.ts:373`).

## Acceptance criteria

- [ ] `find` takes `ifNone` and the block in separate slots, with the caller passing `undefined` for a skipped `ifNone` (CLAUDE.md, "An optional positional before trailing options or a block").
- [ ] Its callers, `ARRAY_METHOD_TABLE.detect` included, use the new slots.
