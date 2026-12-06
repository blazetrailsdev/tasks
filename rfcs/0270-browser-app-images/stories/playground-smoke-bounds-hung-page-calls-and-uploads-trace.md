---
title: "The playground smoke fails fast on a hung page and uploads a trace"
status: in-progress
updated: 2026-12-06
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 1
pr: trails#11198
claim: "2026-12-06T20:52:04Z"
assignee: "playground-smoke-bounds-hung-page-calls-and-uploads-trace"
blocked-by: null
closed-reason: null
---

## Context

The playground smoke (`packages/website/playground/scripts/smoke.mjs`) calls `page.evaluate` with no timeout: `session()`, `source()`, `type()`, and the `finally` block's console dump. When WebKit's runtime iframe spins, it blocks the same-origin host page, so those calls never return. Seen on trails#11151 (run 47524071686): the Action Cable step sat for 25 minutes until GitHub cancelled the job at its 30-minute limit. No step timeout fired, and the `finally` never ran, so no diagnostics were saved. On trails#11151, a Playwright trace (`context.tracing.start`, uploaded with `actions/upload-artifact` on `failure()`) was tried but never written, because `tracing.stop` lives in that `finally`.

This blocks `playground-webkit-hangs-restarting-action-cable-app`: its acceptance criteria need a trace or a console capture from the runtime iframe in CI.

## Acceptance criteria

- [ ] Every `page.evaluate` in `smoke.mjs` that can block on a hung page is bounded, e.g. by racing it against a timer, so a hung page fails the step within that step's own timeout
- [ ] On failure, the smoke writes a Playwright trace, and the console messages from every frame, to a file that `playground.yml` uploads as an artifact (`if: failure()`)
- [ ] A WebKit run that hangs in the Action Cable step fails in under 5 minutes and leaves the artifact behind
