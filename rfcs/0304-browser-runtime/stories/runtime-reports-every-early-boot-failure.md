---
title: "The browser runtime reports boot-failed for every startup step that rejects"
status: draft
updated: 2027-01-01
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12180. `packages/browser-runtime/lib/main.ts:151` has `load()`, which posts `boot-failed` when a startup step rejects, but not every step before the app's files are posted goes through it. `const imageDb = await sqlite.openDatabaseAsync("browser.db")` (`packages/browser-runtime/lib/main.ts:185` at `673dbb88d8`) does not, so a rejection there posts only a `console` error. The host never learns that the boot failed: the status stays "Loading SQLite…", and the automatic retry and the "The app did not boot" panel never run.

trails#12180 only softened this in the host: a console error, or 30 seconds without files, uncovers the console behind the loading screen (`shrinkLoading` in `packages/website/playground/src/host/main.ts`).

## Acceptance criteria

- [ ] Every awaited step between "Loading SQLite…" and the `files` message posts `boot-failed` when it rejects
- [ ] A test makes `openDatabaseAsync` reject and sees `boot-failed`; it fails on the current code
- [ ] The playground then shows "Boot failed" with the error, and the loading screen ends
