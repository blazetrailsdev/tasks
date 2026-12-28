---
title: "Playground keeps the newest edit when two in-flight writes to one file fail"
status: in-progress
updated: 2026-12-28
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11992
claim: "2026-12-28T19:08:15Z"
assignee: "playground-delete-file-undo-toast"
blocked-by: null
closed-reason: null
---

## Context

Found by reading while working on trails#11796; not reproduced in a browser.

`flushWrites` in `packages/website/playground/src/host/main.ts` (line 521 on main) can hold several
`host:write` requests in flight at once. When a request fails, its rejection handler (line 535) runs
`pending = { ...batch, ...pending }`, so anything already in `pending` wins over the failed batch.

`boot()` fails every unanswered request at once ("the app restarted"), and the handlers run in the
order the writes were sent. With two unanswered writes to one path, first A then B:

- A's handler sets `pending` to `{ path: A }`.
- B's handler computes `{ path: B, ...{ path: A } }`, which is `{ path: A }`.

The next flush writes A, so the newer text B is lost. `restart()` waits for the latest `writes`
before `boot()`, so this needs two writes sent between that wait and the boot, or some other failure
of both.

`inflight` is cleared only where it still holds that batch's text, so A's handler can tell that a
newer write to the path is in flight: `inflight[path] !== batch[path]`.

## Acceptance criteria

- When two in-flight writes to one path both fail, the newer text is the one kept and sent again.
- An edit made after both writes still wins over either.
- A test covers it and fails on the current code.
