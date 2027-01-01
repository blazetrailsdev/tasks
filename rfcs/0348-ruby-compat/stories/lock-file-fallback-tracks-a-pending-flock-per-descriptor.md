---
title: "lock-file-fallback-tracks-a-pending-flock-per-descriptor"
status: draft
updated: 2027-01-01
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

The `.lock` fallback of `File#flock`, used on Windows and where no `flock`, `perl` or `lockf` program exists, answers `false` for a lock the same handle is taking. In `flock` (`packages/ruby-compat/lib/fs-adapter.ts:426-437` on main at trails#12116) two overlapping calls both pass the `flockHeld.has(fd)` check before either `writeFile` settles, so the second gets `EEXIST` and returns `false`.

`Promise.all([f.flockAsync(LOCK_EX | LOCK_NB), f.flockAsync(LOCK_EX | LOCK_NB)])`, run by the reviewer of trails#12116:

- no program on PATH: `[0, false]`
- through `flock`: `[0, 0]`
- two threads in ruby 3.3.11: `[0, 0]`

Ruby's `rb_file_flock` (`vendor/ruby/v3.3.11/file.c:5301`) asks the kernel, and the lock belongs to the open file, so one handle never conflicts with itself. No caller in trails does this today. Checking `flockHeld` again in the `EEXIST` arm is not enough, because the first `writeFile` may not have settled; the pending lock has to be tracked per descriptor.

Estimated size: 30 lines.

## Acceptance criteria

- On the lock file route, overlapping `LOCK_EX | LOCK_NB` calls on one handle both answer `0`.
- A different handle on the same path still answers `false`.
- A test in `packages/ruby-compat/test/file-flock.trails.test.ts` covers it on every route and fails on the old source.
