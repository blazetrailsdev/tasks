---
title: "Playground runs on an unsaved copy when the SQLite worker's script stays dropped"
status: done
updated: 2026-12-27
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 1
pr: trails#11909
claim: "2026-12-26T23:59:20Z"
assignee: "playground-dropped-worker-script-runs-on-a-copy"
blocked-by: null
closed-reason: null
---

## Context

When the browser keeps dropping the SQLite worker's own script, the playground tab runs on an
unsaved copy of the app's database and blames another tab for it. Found while working on
trails#11877, and read from the code at dacd7d29e9; it was not reproduced in a browser.

`openSqlite` (`packages/browser-runtime/lib/expo-sqlite-opfs.ts:162-180`) starts the worker up to
`WORKER_ATTEMPTS` (3) times. What happens after the last attempt depends on which request was lost:

- A module the worker imports: the error matches `FAILED_IMPORT` and is thrown, so the boot ends in
  "Boot failed" with the reason (trails#11877).
- The worker's own script, `sqlite-worker-entry.ts`: `worker.onerror` refuses the pending request
  with the event's message or `WORKER_NOT_LOADED` ("the SQLite worker did not load"). That does not
  match `FAILED_IMPORT`, so `openSqlite` returns `fallback()`, a database in memory whose storage is
  `holder` or `starter`.

For an owner tab the host then logs "Another tab holds this app's database and did not answer. This
tab runs on the starter database in memory."
(`packages/website/playground/src/host/main.ts`, `case "storage"`). No other tab is involved: the
saved database is intact in OPFS. The user sees the starter data in place of their own, and changes
made in that tab are not saved, because the host saves a database only when storage is `memory`.

trails#11877 left this arm as it was, since it predates that PR. `fallback()` is still right when
another tab really holds the database.

No Rails counterpart: this is the playground's boot.

## Acceptance criteria

- [ ] When the worker's own script is dropped on every attempt, the boot ends in "Boot failed" with
      a reason, as it does for a dropped import, and does not run on a copy.
- [ ] A tab whose database another tab holds still falls back to a copy with today's message.
- [ ] A test in `packages/website/playground/test/app-image.trails.test.ts` fails the worker's
      script on all three attempts and fails on the code before the fix.
