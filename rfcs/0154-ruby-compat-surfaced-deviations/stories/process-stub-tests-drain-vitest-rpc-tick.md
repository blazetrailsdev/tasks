---
title: "ruby-compat tests that stub process away drain Vitest's queued RPC tick first"
status: draft
updated: 2026-12-14
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11408 fixed a main-CI red whose cause was `vi.stubGlobal("process", undefined)`.
Vitest's worker RPC (`withSafeTimers`, vitest 3.2.4 `dist/chunks/rpc.*.js`) queues a
`nextTick` that assigns `globalThis.process.nextTick`. If that tick was queued before
the stub and runs while `process` is gone, it throws, `catchError` then throws on
`process.listeners`, and the whole vitest worker dies. trails#11408 drains it in
`packages/activerecord/test/cases/establish-connection.trails.test.ts` with
`await new Promise((resolve) => setImmediate(resolve))` before the stub.

Two ruby-compat tests stub `process` to `undefined` across an `await` without that drain:

- `packages/ruby-compat/test/process-adapter.test.ts` ("answers a single process, with
  console-backed stdio, when node is unavailable"), which awaits `stdin.gets()`.
- `packages/ruby-compat/test/worker-adapter.trails.test.ts`, the `getWorker` helper's
  `web` arm, which awaits `getWorkerAsync()`.

Neither has been seen to fail. The hazard was found by reading, not reproduced.

There is no Rails counterpart: this is trails-only test infrastructure.

## Acceptance criteria

- Both tests drain queued ticks (one macrotask) before stubbing `process`, or hold
  the stub only across synchronous code.
- `git grep -n 'stubGlobal("process", undefined)' -- packages` shows no site that
  awaits under the stub without a drain.
- No skips and no change to what either test asserts.
