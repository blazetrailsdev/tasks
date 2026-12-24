---
title: "playwright-firefox-worker-console-race-reproduced-or-retired"
status: draft
updated: 2026-12-24
rfc: "0284-npm-dependency-upgrades"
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

trails#11794 removed the WebKit and Chromium workarounds from the playground smoke and kept the Firefox one, `isPlaywright160FirefoxWorkerConsoleRace`, in `packages/website/playground/scripts/smoke.mjs` and `examples/browser-sqlite/scripts/smoke.mjs`. It swallows Playwright's `TypeError: Cannot read properties of null (reading 'attribution')`, last seen on 1.60 (trails#11268, CI run 48141595620).

It is not known whether 1.66.1 still has the fault. `playwright-core` 1.66.1 still builds console handles on `worker.existingExecutionContext` with no null check, in `FFPage`'s worker `Runtime.console` handler. Without the guard, two smoke runs, 26 playground boots and about 2,000 workers logging at startup did not trigger it. The same probes did not trigger it on 1.60.0 either.

A possible cause, read from Juggler's `SimpleChannel.js`, `PageAgent.js` and `PageHandler.js` and not observed: messages from a worker that are buffered before its `WorkerData` exists reach the browser side ahead of `pageWorkerCreated`. `WorkerHandler`'s constructor then delivers `executionContextCreated` before `Page.workerCreated` is emitted, the client drops it as an unknown worker's, and the worker's next console call reads a null context. In 1.66.1 `WorkerMain.js` still emits the context before `ready` when the worker's script is already loaded.

## Acceptance criteria

- Either a minimal reproduction exists and is reported to microsoft/playwright, linked from the PR, with the guard renamed to the version it was reproduced on; or a Playwright change that fixes the fault is cited and the guard is deleted from both smoke scripts.
- With the operator's OK, the report may be filed from the code reading alone.
