---
title: "kernel-integer-raises-ruby-compat-error-classes"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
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

`packages/ruby-compat/lib/kernel-integer.ts` raises JS's own `TypeError` and `RangeError` (lines 75-206: `kernelInteger`, `rbNum2Int`, `checkIntRange`, `rbCheckStringType`, `rbToInteger`), because the file does not import ruby-compat's classes. A caller that ports `rescue TypeError` with ruby-compat's `TypeError` therefore misses them, and neither error is a `StandardError`. MRI raises `rb_eTypeError` and `rb_eRangeError` (`vendor/ruby/v3.3.11/object.c:3233`, `numeric.c:3241`). `rbToInt` in the same file already raises ruby-compat's class.

## Acceptance criteria

- Every raise in `kernel-integer.ts` uses ruby-compat's `TypeError` / `RangeError`, and the `exception: false` arm rescues those.
- Callers and tests that catch the JS classes from these functions are moved to the ruby-compat ones.
