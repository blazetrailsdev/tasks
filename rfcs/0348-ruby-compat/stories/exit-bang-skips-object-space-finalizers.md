---
title: "exit-bang-skips-object-space-finalizers"
status: draft
updated: 2026-12-31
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

`exitBang` (`packages/ruby-compat/lib/process-adapter.ts`) empties `endProcs` so that `exit!` skips `atExit` blocks (trails#12128), but `ObjectSpace` finalizers still run. `packages/ruby-compat/lib/object-space.ts:117` registers them on the same process `exit` event, separately from `endProcs`, and `exitBang` ends in the adapter's `exit`, which fires that event.

In Ruby, `rb_f_exit_bang` (`vendor/ruby/v3.3.11/process.c:4438`) calls `_exit`, so neither `at_exit` blocks nor finalizers run.

Found by reading the code in the review of trails#12128; not reproduced.

## Acceptance criteria

- [ ] `exitBang` does not run finalizers registered with `ObjectSpace.defineFinalizer`; `exit` still does.
- [ ] A test in `packages/ruby-compat/test/kernel-at-exit.trails.test.ts` covers it and fails without the fix.
