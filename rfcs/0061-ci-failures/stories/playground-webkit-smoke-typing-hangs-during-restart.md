---
title: "playground-webkit-smoke-typing-hangs-during-restart"
status: in-progress
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11535
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

"Playground smoke (webkit)" failed once on trails#11441 (commit b4cbc6d6eb, run 49402707403, job 152056664362, 2026-12-14). Chromium and Firefox passed in the same run, and the PR changes no playground code: its one file under `packages/website` is a docs page.

`packages/website/playground/scripts/smoke.mjs:489`, inside `typed(...)` called from `:498`, the second call (the `<div>…<header class="<%= 1 %>">…` template typed into `index.html.tse`):

`Error: keyboard.type did not settle in 35000ms` (raised by `bounded`, `:86`)

The last console line before it is "— starting trails (run 10) —" / "This browser has no OPFS…". Run 10 printed nothing after that, so the typing overlapped an app restart that had not finished. The runtime iframe is same-origin, and in WebKit a busy runtime boot blocks the host page (see `playground-webkit-smoke-reboot-flake`, done in trails#11169). That this is the same cause is a guess; the trace was not opened.

The trace and console are in the run's artifact `playground-smoke-failure-webkit` (ID 16815571800), which will expire.

## Acceptance criteria

- The trace names what blocked the page while the template was typed.
- The cause is fixed without a retry or a longer timeout; if typing races the restart, the script waits for the state it needs.
