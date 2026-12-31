---
title: "Release the fs-adapter flock on holder death, as flock(2) does"
status: in-progress
updated: 2026-12-31
rfc: "0479-running-an-app-in-production"
cluster: process-lifecycle
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12116
claim: "2026-12-31T13:29:58Z"
assignee: "at-exit-runs-on-every-default-handler-signal"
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

Take the real `flock(2)` lock through a program the system already has. trails opens the file and starts the program with that descriptor as fd 3. The program locks it and exits. The lock belongs to the open file, so trails keeps it, and the kernel frees it when trails closes the file or dies.

The programs, in the order they are tried:

1. `flock` (Linux: Debian and Alpine images have it), for exclusive and shared locks.
2. `perl`, with its own `flock` on fd 3, for exclusive and shared locks. macOS has no `flock`, so this is its main route.
3. `/usr/bin/lockf` on macOS, given the descriptor, if `perl` is missing. It only takes exclusive locks, so `LOCK_SH` takes an exclusive one there.

Where none exists (Windows, distroless images), today's lock file stays, with a warning printed once per process that says a killed process can leave the lock behind.

## Acceptance criteria

- [ ] A process killed with SIGKILL while it holds the lock does not block later lockers. The test uses real child processes.
- [ ] Two `LOCK_SH` holders share the lock, and `LOCK_EX` waits for both. This works for a read-only file in a read-only directory.
- [ ] `LOCK_NB` answers `false` when the lock is held. Any other failure of the program raises, and is not read as "held".
- [ ] `LOCK_UN` and closing the file each free the lock.
- [ ] `flockAsync` runs the program without blocking the event loop, also while it waits for the lock.
- [ ] No age or timeout breaks a live holder's lock.
- [ ] With a program, no `.lock` file is created, so `searchDir`, `cleanup` and `deleteMatched` cannot see one.
- [ ] Which program to use is worked out once per process. Each of the three routes and the fallback has a test, and a route whose program is missing on the test machine is skipped by name.
- [ ] The `perl` and `lockf` routes pass on macOS. The worker does this with a GitHub-hosted `macos-latest` job that runs only this story's test file, and the PR links the run. CI has no macOS job today; standard runners are free for a public repository, and trails is one. The PR keeps the job or removes it before merge.
- [ ] The concurrent-increment regression test in `file-store-atomic-write.trails.test.ts` stays green.

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

Still open. `withFlock` is at `packages/ruby-compat/lib/fs-adapter.ts:223` and still takes the lock with a `<path>.lock` file. `File#flock` reaches it from `packages/ruby-compat/lib/file.ts:1276-1308`.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran: a process took `LOCK_EX` and was killed with SIGKILL. The `.lock` file stayed, and `LOCK_EX | LOCK_NB` from a new process answered `false`.

## Ruling 2026-12-30

The operator chose the `flock` program where it exists, plus macOS support. FFI and SQLite were ruled out. A native addon is not part of this story.

Ran on Linux x64 with Node 26, on a read-only file: with `flock` and with `perl`, a second locker was refused while the holder lived, got the lock after SIGKILL, and shared readers worked. One lock took about 9 ms with `flock` and 3.4 ms with `perl`. `flock` also locked an inherited descriptor in plain `debian:bullseye-slim` and `alpine:3` images. Nothing was run on macOS: that its `lockf` accepts a descriptor comes from Apple's published source, and older versions may not.

Ruby calls `flock(2)` in C (`vendor/ruby/v3.3.11/file.c:5212`), so the milliseconds are a cost Ruby does not have.

The estimate went from 200 to 350: three routes, a fallback, shared locks and an async path, each with a test.
