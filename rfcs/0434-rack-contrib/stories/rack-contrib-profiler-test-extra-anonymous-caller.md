---
title: "rack-contrib: profiler lists an anonymous caller that never made the call"
status: draft
updated: 2027-01-02
rfc: "0434-rack-contrib"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/rack-contrib/test/profiler.trails.test.ts:98`, "divides a function's calls among its
callers", failed once in CI (Leaf Tests, run 53315490044, trails#12216, which did not touch
rack-contrib). Line 109 expects the callers of `shared` to be `["often", "once"]` and got
`["(anonymous)", "often", "once"]`. The file passed 3 of 3 local runs on the same code.

`(anonymous)` is the name `_calledFunctions` gives an unnamed function
(`packages/rack-contrib/lib/ruby-prof/profile.ts:353-356`). In this test that is most likely the
arrow passed to `profile`, `() => often() + once()`. `_buildThread` makes the parent of a V8
sample's frame its caller (`profile.ts:374`), so one sample whose stack lacks the `often` or `once`
frame adds the arrow as a direct caller of `shared`.

Not confirmed: why V8 leaves the frame out. The likely cause is a sample taken while the optimizing
compiler has inlined `often` or `once` into the arrow. Reproduce it first, for example by running
the test body in a loop.

ruby-prof 2.0.5 traces each call, so a caller that never called the method cannot appear there.
Its callers come from `vendor/ruby-prof/2.0.5/ext/ruby_prof/rp_call_trees.c`.

## Acceptance criteria

- The cause is confirmed by a reproduction, and the PR says what it was.
- `shared` lists only functions that call it: fixed in `profile.ts` if the samples allow it, or
  otherwise by a test workload V8 cannot inline. The assertion is not loosened.
- The test passes 50 runs in a row.
