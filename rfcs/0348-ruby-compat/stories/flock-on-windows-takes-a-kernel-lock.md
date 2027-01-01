---
title: "flock-on-windows-takes-a-kernel-lock"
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

On Windows `File#flock` still creates `<path>.lock`: `flockPrograms` in `packages/ruby-compat/lib/fs-adapter.ts:353` (main at trails#12116) answers no program for `win32`. A process killed while it holds the lock leaves the file behind, and later lockers wait for it forever. trails#12116 fixed this for Linux and macOS only, and warns once per process elsewhere.

Ruby takes a kernel lock on Windows too: `flock` (`vendor/ruby/v3.3.11/win32/win32.c:395`) calls `flock_winnt` (`win32.c:356`), which uses `LockFileEx` on the file's handle, so the system frees the lock when the holder dies.

Converged shape: the Windows arm takes a `LockFileEx` lock on the open file, as `flock_winnt` does, with no `.lock` file. Whether a child process can do that through a descriptor inherited from Node has not been tested. On Linux the child only works because `flock(2)` locks the open file description; `LockFileEx` ties a lock to the process that took it, so a child that stays alive while the lock is held may be needed. Find that out first. No new third-party runtime dependency and no native build.

Estimated size: 200 lines.

## Acceptance criteria

- On Windows, a lock is free after its holder is killed, and no `.lock` file is left behind.
- `LOCK_SH`, `LOCK_EX`, `LOCK_NB` and `LOCK_UN` answer as `flock_winnt` does.
- The `File#flock` tests run for this route on a Windows runner.
