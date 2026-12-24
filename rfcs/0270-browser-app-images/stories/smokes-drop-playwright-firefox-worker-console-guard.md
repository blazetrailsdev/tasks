---
title: "Drop the smokes' Playwright 1.60 Firefox worker-console guard once Playwright fixes the race"
status: ready
updated: 2026-12-09
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps:
  - website-playground-webkit-smoke-on-playwright-1-65
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11268 added an `uncaughtException` guard, `isPlaywright160FirefoxWorkerConsoleRace`, to both browser smokes (`packages/website/playground/scripts/smoke.mjs` and `examples/browser-sqlite/scripts/smoke.mjs`, just above `playwright[...].launch()`). It ignores one Playwright bug: in `playwright-core@1.60.0` `lib/coreBundle.js`, `FFPage._onWorkerCreated`'s `workerSession.on("Runtime.console", …)` handler builds handles on `worker.existingExecutionContext`, which is still null when a worker logs before its `Runtime.executionContextCreated` arrives, so `new JSHandle(null, …)` throws `TypeError: Cannot read properties of null (reading 'attribution')` and kills the Node process. It killed the Firefox smoke before boot on run 48141595620 and about once in nine local Firefox launches. `FFSession.dispatchMessage` emits each event in its own microtask, so ignoring the throw loses only that one worker console message.

The guard matches on the error message and on `FFSession` in the stack, so it goes stale silently when Playwright changes either.

Checked on Playwright 1.66.1 by trails#11794, which kept the guard. The handler still has no null check. Without the guard, two smoke runs, 26 playground boots and about 2,000 workers logging at startup did not trigger the race, but the same probes did not trigger it on 1.60.0 either.

A possible cause, read from Juggler's `SimpleChannel.js`, `PageAgent.js` and `PageHandler.js` and not observed: worker messages buffered before the worker's `WorkerData` exists reach the browser side ahead of `pageWorkerCreated`. `WorkerHandler`'s constructor then delivers `executionContextCreated` before `Page.workerCreated` is emitted, and the client drops it as an unknown worker's. In 1.66.1 `WorkerMain.js` still emits the context before `ready` when the worker's script is already loaded.

## Acceptance criteria

- [ ] On the next Playwright bump, check whether the worker `Runtime.console` handler guards a null execution context. If it does, delete `isPlaywright160FirefoxWorkerConsoleRace` and its `uncaughtException` handler from both smokes.
- [ ] If it does not, rename the predicate to the new version and, with the operator's OK, file the race upstream on microsoft/playwright.
- [ ] The Firefox Playground smoke job stays green over several runs without the guard.
