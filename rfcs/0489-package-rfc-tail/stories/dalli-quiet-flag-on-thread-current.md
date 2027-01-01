---
title: "dalli: keep the quiet flag in Thread.current, not fiber storage"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

`Client#quiet` keeps its flag in `Thread.current[::Dalli::QUIET]` (`vendor/dalli/v5.5.0/lib/dalli/client.rb:469-477`), and `Protocol::Base#quiet?` returns that value (`vendor/dalli/v5.5.0/lib/dalli/protocol/base.rb:265-267`). `Thread#[]` is fiber-local in MRI, so a thread or fiber started in the block is not quiet.

trails' `Thread#get` is per thread, not per fiber (`thread-aref-is-fiber-local`, RFC 0348). trails#11742 therefore stored the flag in fiber storage instead: `packages/dalli/lib/client.ts:261-280` sets `QUIET` to `Fiber.current()` through `Fiber.get` / `Fiber.set`, and `packages/dalli/lib/protocol/base.ts:296-298` compares the stored fiber with `Fiber.current()`, because fiber storage is inherited by a fiber or thread started in the block. dalli does neither.

The method also runs its body in `Fiber.fork(QUIET, ...)`, which keeps a request made concurrently outside the block unquiet.

Converged shape: `quiet` saves `Thread.current().get(QUIET)`, sets it to `true` and restores it; `isQuiet()` returns `Thread.current().get(QUIET)`. Keep the `fork` only if two async flows on one fiber still need it once `Thread#get` is fiber-local.

## Acceptance criteria

- [ ] `Client#quiet` and `Base#isQuiet` read and write `Thread.current()` under `QUIET`, with the value `true`, and the `Fiber.current()` comparison is gone.
- [ ] The `assertOperator` helper in `packages/dalli/test/integration/test-quiet.test.ts` takes `Thread.current()`, as `vendor/dalli/v5.5.0/test/integration/test_quiet.rb:17` does.
- [ ] "leaves requests made outside the block, or in a thread it starts, unquiet" in `packages/dalli/test/client.trails.test.ts` still passes.
