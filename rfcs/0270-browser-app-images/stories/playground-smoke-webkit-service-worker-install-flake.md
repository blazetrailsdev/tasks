---
title: "Playground smoke (webkit) intermittently fails: service worker did not install"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11078
claim: "2026-12-04T01:01:11Z"
assignee: "playground-smoke-webkit-service-worker-install-flake"
blocked-by: null
closed-reason: null
---

## Context

On trails#11062, `Playground smoke (webkit)` failed before boot with "the playground's service worker did not install; close this tab and open the playground in a new one" (`packages/website/playground/scripts/smoke.mjs:110`, run 47221194590 job 144663666648). The same failure reproduced locally on 1 of 2 webkit runs, and a re-run of the job passed. Nothing in the diff touched `public/sw.js` or registration.

## Acceptance criteria

- Find why SW install intermittently fails under Playwright webkit (registration timing, the scope, or webkit's SW lifecycle) and fix it in the playground or the smoke harness.
- 10 consecutive local `BROWSER=webkit` smoke runs boot.
