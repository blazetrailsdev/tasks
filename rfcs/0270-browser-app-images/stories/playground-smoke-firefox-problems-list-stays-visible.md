---
title: "playground-smoke-firefox-problems-list-stays-visible"
status: done
updated: 2026-12-24
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11796
claim: "2026-12-24T11:44:28Z"
assignee: "playground-smoke-firefox-problems-list-stays-visible"
blocked-by: null
closed-reason: null
---

## Context

The playground smoke run in Firefox (`BROWSER=firefox`, against a `DIST` build) times out at
`packages/website/playground/scripts/smoke.mjs`, the step that restores `post.ts` and
`index.html.tse` after the type-error checks:
`page.locator("#problems").waitFor({ state: "hidden", timeout: 30_000 })`. The list stays visible
for the whole 30 s (`data-checked-session="6"`).

It is intermittent and predates the chat image work: on `origin/main` at f821eed59d it failed
1 of 2 runs, and on the branch that found it 3 of 4 full runs. Chromium failed it once on a loaded
machine and otherwise passed. The type check runs in
`packages/website/playground/src/host/type-check.ts` and the list is drawn by `renderProblems` in
`packages/website/playground/src/host/main.ts`.

It hides the rest of the smoke, chat's section included, in a full Firefox run.

## Acceptance criteria

- The cause of the problem list staying visible in Firefox is found, and fixed in the playground if it is the playground's.
- The full smoke passes that step in five consecutive runs in Firefox and in Chromium.
