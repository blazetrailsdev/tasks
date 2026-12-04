---
title: "core-classes-seat-themselves-on-top-level"
status: in-progress
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11080
claim: "2026-12-04T01:46:35Z"
assignee: "core-classes-seat-themselves-on-top-level"
blocked-by: null
closed-reason: null
---

## Context

trails#11071 (`top-level-seat-in-a-leaf-module`) moved `TopLevel` into `packages/ruby-compat/lib/classpath.ts`, beside `classpaths` in a module with no runtime imports, and had `argument-error.ts` / `runtime-error.ts` seat `TopLevel.ArgumentError` / `TopLevel.RuntimeError` beside their classes. `packages/ruby-compat/lib/variable.ts:377-422` (`_coreConstants`) still seats every core class (`BasicObject`, `Exception`, `StandardError`, `TypeError`, `ArgumentError`, `IndexError`, `KeyError`, `RangeError`, `LoadError`, `NotImplementedError`, …) from one table, so `ArgumentError` and `RuntimeError` now have two seats with the same value. MRI defines each class's constant where `Init_*` calls `rb_define_class` (`vendor/ruby/v3.3.11/error.c:3323` for `rb_eArgError`). CLAUDE.md § "Call-time constant resolution" says each constant is seated by its defining module.

`_coreConstants` is also the reset source for `resetConstants` (`variable.ts:117-129`), which restores the core classes after a test removes top-level constants.

## Acceptance criteria

- Every class in `_coreConstants` is seated on `TopLevel` by the module that defines it (`TopLevel.X = X` beside the class), typed through `TopLevelConstants`.
- `resetConstants` restores those seats without a second hand-written table, for example by snapshotting `TopLevel`'s core seats at `variable.ts` load.
- A plain-node import of each built `ruby-compat/dist/*.js` file as the entry module hits no TDZ, and `pnpm tsx scripts/boot-graph/measure.mts` raises no mark.
