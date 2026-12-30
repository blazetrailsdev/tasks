---
title: "flipper: keep the cause of errors raised from a rescue in Typecast and Groups"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12051
claim: "2026-12-30T01:10:29Z"
assignee: "flipper-expression-binary-function-name"
blocked-by: null
closed-reason: null
---

## Context

Ruby's `raise` inside a `rescue` sets `cause` on the new error. Four `catch` blocks in `packages/flipper/lib` build the new error without it, so `error.cause` is `undefined` where the gem has the original error. trails PR 12039 fixed the same gap in `packages/flipper/lib/exporters/json/export.ts:34-35`; these four predate it and were outside its diff.

| trails                                                 | gem (`vendor/flipper/v1.5.1/lib/`) | gem's `cause`                     |
| ------------------------------------------------------ | ---------------------------------- | --------------------------------- |
| `packages/flipper/lib/typecast.ts:46-48` (`toInteger`) | `flipper/typecast.rb:27-28`        | `NoMethodError`                   |
| `packages/flipper/lib/typecast.ts:55-57` (`toFloat`)   | `flipper/typecast.rb:37-38`        | `NoMethodError`                   |
| `packages/flipper/lib/typecast.ts:72-74` (`toNumber`)  | `flipper/typecast.rb:56-57`        | `NoMethodError`                   |
| `packages/flipper/lib/groups.ts:16-18` (`register`)    | `flipper/groups.rb:23-24`          | `Flipper::Registry::DuplicateKey` |

Converged shape: pass the caught error, `throw new ArgumentError(message, { cause: e })` and `throw new DuplicateGroup(message, { cause: e })`. Messages and classes do not change.

`typecast.ts:112` (`toUtf8`) returns a value and raises nothing, so it is not affected.

## Acceptance criteria

- Each of the four errors carries the caught error as `cause`, of the class in the table.
- A trails test covers all four and fails on the code before the change.
