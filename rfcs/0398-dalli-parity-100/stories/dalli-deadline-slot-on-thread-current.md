---
title: "dalli: keep the with_deadline slot in Thread.current, not fiber storage"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11862
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

`Client#with_deadline` keeps the `Deadline` itself in `Thread.current[@deadline_key]` (`vendor/dalli/v5.5.0/lib/dalli/client.rb:498-509`), and the connection reads it back the same way in `check_deadline!` and `within_connect_deadline` (`vendor/dalli/v5.5.0/lib/dalli/protocol/connection_manager.rb:253-280`). `Thread#[]` is fiber-local in MRI, so a thread or fiber started in the block has no deadline.

trails' `Thread#get` is per thread, not per fiber (`thread-aref-is-fiber-local`, RFC 0348). trails#11788 therefore stored the deadline in fiber storage: `withDeadline` (`packages/dalli/lib/client.ts:320-337`) sets a `Map<Fiber, Deadline>` keyed by `Fiber.current()`, and `checkDeadlineBang` and `withinConnectDeadline` (`packages/dalli/lib/protocol/connection-manager.ts:225-237`) look up `Fiber.current()` in it, because fiber storage is inherited by a fiber or thread started in the block. dalli has no such map.

`withDeadline` also runs its body in `Fiber.fork(this._deadlineKey, ...)`. Without a fork, two overlapping `withDeadline` calls on one fiber restore each other's deadline, and a finished block's deadline then fails every later call. That fork is the settled async mechanism (`docs/porting/promises.md`, "forks per async block"), and it reads through `Fiber.get` / `Fiber.set`, not `Thread#get`. So this story needs a fork that `Thread#get` reads through as well.

`dalli-quiet-flag-on-thread-current` is the same change for the `QUIET` flag. Do both the same way.

Converged shape: `withDeadline` saves `Thread.current().get(this._deadlineKey)`, sets the `Deadline` when there is no outer one or it expires sooner, and restores the outer one; the two connection-manager methods read `Thread.current().get(this._deadlineKey)`.

trails#11788 already un-skipped "applies only to the calling thread or fiber and to other clients not at all" in `packages/dalli/test/test-deadline.test.ts`, so the last acceptance criterion of `thread-aref-is-fiber-local` is met without that story's change.

## Acceptance criteria

- [ ] `withDeadline`, `checkDeadlineBang` and `withinConnectDeadline` read and write a `Deadline` through `Thread.current()`, and the `Map<Fiber, Deadline>` is gone.
- [ ] `currentDeadline` in `packages/dalli/test/test-deadline.test.ts` reads `Thread.current()`, as `vendor/dalli/v5.5.0/test/test_deadline.rb` does, and "applies only to the calling thread or fiber and to other clients not at all" still passes.
- [ ] "keeps overlapping blocks, and calls outside them, apart" in `packages/dalli/test/client.trails.test.ts` still passes.
