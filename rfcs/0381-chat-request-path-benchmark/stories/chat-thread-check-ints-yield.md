---
title: "chat-thread-check-ints-yield"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11587
claim: "2026-12-19T22:09:08Z"
assignee: "chat-thread-check-ints-yield"
blocked-by: null
closed-reason: null
---

## Context

Synchronous node:sqlite makes every await resolve at once, so a Solid Queue worker starves its own event loop: the busy-handler deadline and the heartbeat are missed, and the supervisor prunes a live worker. packages/ruby-compat/lib/thread.ts needs Thread.checkInts, a port of MRI rb_thread_check_ints with its 100 ms TIME_QUANTUM (vendor/ruby thread.c:1419, thread_pthread.c:322). Call it after each block in packages/activerecord/lib/connection-adapters/abstract-adapter.ts withRawConnection.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- A 2x100-user chat AWS run shows no event-loop lag over 1 s and no pruned workers.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
