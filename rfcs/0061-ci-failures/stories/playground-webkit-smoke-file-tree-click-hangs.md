---
title: "Playground WebKit smoke: file-tree click after switching to bookshelf hangs"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

"Playground smoke (webkit)" failed once on trails#11727 (commit eb596fbbdc, run 51183577633 attempt 1, job 158084254208, 2026-12-22). Chromium and Firefox passed in the same run. The same WebKit job passed on the previous commit 835987f198, and the only change between them is one line of `scripts/ci/plan.test.mjs`. Attempt 2 of the same run passed.

`Error: locator.click did not settle in 35000ms` (raised by `bounded`), at `packages/website/playground/scripts/smoke.mjs:1013`:

    await page.locator('#tree .file[title="/app/views/books/_book.html.tse"]').click();

It runs just after `chooseApp("bookshelf")`. `#status` had read "Running" and the preview had shown "Pride and Prejudice", so the app had started. The last line printed was "the blog loads no other starter's sources".

`playground-webkit-smoke-typing-hangs-during-restart` (done, trails#11535) is a similar WebKit hang at another step, in `keyboard.type`. Whether the cause is the same is not known: the trace was not opened.

The trace is in the run's artifact `playground-smoke-failure-webkit` (ID 17598954134), which expires 2027-03-22.

## Acceptance criteria

- [ ] The trace names what kept the click from settling.
- [ ] The cause is fixed without a retry or a longer timeout. If the click races a tree or preview reload, the script waits for the state it needs.
