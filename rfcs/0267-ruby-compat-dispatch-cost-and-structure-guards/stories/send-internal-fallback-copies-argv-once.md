---
title: "ruby-compat: a fallback send copies its arguments once, as send_internal's argv++ does"
status: in-progress
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11100
claim: "2026-12-04T17:26:34Z"
assignee: "ruby-compat-native-form-tag-backfill"
blocked-by: null
closed-reason: null
---

## Context

trails#11071 restored `sendInternal(argc, argv, recv)` in `packages/ruby-compat/lib/object.ts`, which is MRI's `send_internal(int argc, const VALUE *argv, VALUE recv, …)` (`vendor/ruby/v3.3.11/vm_eval.c:1227`). The body reads `vid = argv[0]`, then does `argv++; argc--` (`:1247`, `:1277`). `rbFSend`, `rbProcCall` and `rbCheckFuncall` build `[mid, ...args]`, and the body then takes `argv.slice(1)`, so a send that falls through to `sendInternal` copies its arguments twice. MRI advances a pointer and copies nothing.

On `scripts/bench/ruby-compat-dispatch.mts` (Node 26.13.0, alternating builds on a busy host), `rbFSend(str, "size")` read 209–247 ns after trails#11071, against 194–202 ns before `5ac84da14a`. The method, getter, writer and array rows were at or under their earlier figures.

## Acceptance criteria

- A send that falls through to `sendInternal` makes at most one argument copy, and `sendInternal` keeps its `(argc, argv, recv)` signature with `argc` counting the name. One option is to read the arguments from `argv` by index offset (`argv[1]`, `argv[2]`) at the arms that read them, and spread `argv.slice(1)` only where a callee takes the arguments spread.
- `rbFSend(str, "size")` is at or under 202 ns. The method row stays at or under about 50 ns, the getter row under 80 ns. Measure with alternating builds against `origin/main` and put the figures in the PR body.
- No existing test changes.
