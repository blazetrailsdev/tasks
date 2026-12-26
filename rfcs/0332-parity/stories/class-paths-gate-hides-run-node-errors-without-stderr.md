---
title: "class-paths-gate-hides-run-node-errors-without-stderr"
status: draft
updated: 2026-12-26
rfc: "0332-parity"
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
closed-reason: null
---

## Context

`pnpm parity:changed --full` crashed once in the class-paths gate, on the branch of trails#11879, with `Cannot read properties of undefined (reading 'trim')`. The same gate passed on a rerun with no code change. The error that started it is unknown, because the crash replaced it.

`checkSeatedPaths` in `packages/parity/lib/api-compare/class-paths.ts` has two `.catch` arms that run `e.stderr.trim()` (lines 1096 and 1109 on main at 372b6e24b5). They assume every rejection of `runNode` (line 179) is a failed child. `runNode` attaches `stderr` only on that path (lines 201-205). Its other steps can reject with a plain error that has no `stderr`:

- `nodeRunKey` / `distKey` (lines 84-132), which list and then fingerprint the files of `dist`; a file removed in between is one candidate cause
- `readShared` and `JSON.parse` of the cached body (lines 186-188)
- `fs.mkdir` and `writeShared` after a successful child (lines 208-211)

Two more callers read `e.stderr` the same way, as `({ stdout: e.stderr })`, and then call `stdout.trim()`. Search the file for `stdout: e.stderr`.

Which step failed in the observed run was not determined.

This is parity tooling, so there is no Rails counterpart.

## Acceptance criteria

- [ ] A `runNode` rejection without `stderr` surfaces its own message and stack, or fails the gate with them, at all four callers. None of them raises a `TypeError` on `undefined`.
- [ ] A failed child still reports its stderr as it does now.
- [ ] A test in `packages/parity/test/api-compare/class-paths.test.ts` makes a cache step reject and asserts that the original error is reported. It fails on the current code.
