---
title: "rbObjClone/rbObjDup read the copy hooks directly, and rbObjDup takes the plainIvars fast path"
status: done
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11070
claim: "2026-12-04T00:48:43Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

In the twelve-dollar-server alloc pass (4,000 users, 3 minutes, trails#11041 harness), 308 KB is allocated per request. After `_plainDataClone` (18.6 KB), the next-largest sites are `getOwnPropertyDescriptor` (13.6 KB) and iterator `next` (15.1 KB). Two open findings in the perf db point at the copy protocol in `packages/ruby-compat/lib/include.ts`:

- `clone-init-copy-hook-walk` (~0.4% CPU). `initCopyHook` (`include.ts:2237-2251`) runs once per `rbObjClone` / `rbObjDup`. It walks the copy's prototype chain with `Object.getOwnPropertyDescriptor` for `initializeClone` / `initializeDup`, then again for `initializeCopy`, allocating a descriptor object at every level.
- `rb-obj-dup-descriptor-copy` (~0.4% CPU). `rbObjDup` (`include.ts:1963-1984`) always goes through `copiedDescriptors` (`:2216`). It has no `_plainIvarsClone` fast path, unlike `rbObjClone` (`:1929`). One dup per request comes from a relation microtask.

MRI dispatches `initialize_clone` / `initialize_dup` / `initialize_copy` as ordinary method calls (`rb_obj_init_clone` / `rb_obj_init_dup_clone`, `vendor/ruby/v3.3.11/object.c`). That is one method-cache lookup, not a walk.

This story does not cover `_plainDataClone` itself (story `plain-data-clone-recover-cpu`). Gap 3 of trailmap audit `twelve-dollar-server-perf` is this work.

## Acceptance criteria

- [ ] `initCopyHook` resolves the hook with a normal property read (`copy[hook]`, then `copy.initializeCopy`), as MRI's dispatch does. It does not walk descriptors. The behaviour is unchanged where a prototype defines the name as a non-function, which today stops the walk.
- [ ] `rbObjDup` takes the same `_plainIvarsClone`-style fast path `rbObjClone` takes for a class marked `plainIvars`. Dup semantics stay as they are: the copy is not frozen and singleton members are not carried.
- [ ] The existing ruby-compat clone and dup tests pass. Add a `.trails.test.ts` case for each fast path if none covers it.
- [ ] `@perf` tags carry the measured numbers.

## Verification

Run `examples/twelve-dollar-server/bench/run.sh` with `PASS=plain` (3 runs each) and `PASS=alloc`, on one boot, before and after the change. Record CPU per request, p95, p99 and bytes per request in the PR body, and ingest the runs into the perf db.
