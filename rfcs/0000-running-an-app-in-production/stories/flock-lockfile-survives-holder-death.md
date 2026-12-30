---
title: "Release the fs-adapter flock on holder death, as flock(2) does"
status: draft
updated: 2026-12-07
rfc: "0000-running-an-app-in-production"
cluster: process-lifecycle
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Refinement (2026-10-22)

Re-verified against trails `origin/main` when 0023 was retired. fs adapter moved to ruby-compat (fs-adapter.ts:166-200); still an O_EXCL 'wx' lockfile. Where this note and the original text below disagree, the note is current; the acceptance criteria apply to what remains.

## Context

`FileStore#lock_file` takes `File::LOCK_EX` and releases it in an `ensure`
(`vendor/rails/v8.0.2/activesupport/lib/active_support/cache/file_store.rb:140-153`).
The kernel releases an `flock(2)` when the holding process dies, so a crash mid
block cannot wedge later lockers.

trails' Node fs adapter (`packages/activesupport/src/fs-adapter.ts`,
`withFlock`) implements `flockSync` with an `O_EXCL` lockfile at
`<entry>.lock` plus a blocking retry loop, because Node exposes no `flock(2)`.
PR #6448 removed the age-based staleness sweep (it broke a legitimate long
hold, which Rails never does), so exclusion is now faithful — but a process
killed while holding the lock leaves the lockfile behind and every later
`increment`/`decrement` on that key blocks forever. Rails has no such failure
mode.

A secondary artifact: the `<entry>.lock` file is transiently visible to
`searchDir`, so `cleanup` / `deleteMatched` can observe a path that decodes to a
bogus key.

A third failure mode: taking the lock creates `<path>.lock`, so it needs a writable directory, which
`flock(2)` does not. `PStore#transaction(true)` (`packages/ruby-compat/lib/pstore.ts`,
`vendor/ruby/v3.3.11/lib/pstore.rb:628`) takes `File::LOCK_SH`, so reading a store in a read-only
directory raises EACCES (reproduced 2026-12-24), and a leftover lock file blocks every later reader.
Any fix must also give `LOCK_SH` a lock that readers share and that needs no write access.

## Converged shape

Release the lock on holder death the way the kernel does — e.g. hold the
lockfile's descriptor open and detect a dead holder via an OS-backed signal
rather than a timeout, or move the lock off a plain file onto a primitive with
owner-death semantics — without reintroducing a time-based break. Keep the
lockfile out of `searchDir`'s key space (or out of the cache tree).

## Acceptance criteria

- [ ] A process (or worker) killed while holding the lock does not wedge later
      lockers.
- [ ] No age/timeout heuristic breaks a live holder's exclusion.
- [ ] The lock artifact is invisible to `searchDir` / `cleanup` /
      `deleteMatched`.
- [ ] The concurrent-increment regression test in
      `file-store-atomic-write.trails.test.ts` stays green.

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

Still open. `withFlock` is at `packages/ruby-compat/lib/fs-adapter.ts:223` and still takes the lock with a `<path>.lock` file. `File#flock` reaches it from `packages/ruby-compat/lib/file.ts:1276-1308`.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran: a process took `LOCK_EX` and was killed with SIGKILL. The `.lock` file stayed, and `LOCK_EX | LOCK_NB` from a new process answered `false`.

The open question of this RFC decides the mechanism.
