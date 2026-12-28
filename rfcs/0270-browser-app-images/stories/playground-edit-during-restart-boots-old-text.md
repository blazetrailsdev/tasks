---
title: "Playground: a file created and edited during a restart leaves the app failing to boot on its old text"
status: in-progress
updated: 2026-12-28
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11992
claim: "2026-12-28T19:08:15Z"
assignee: "playground-delete-file-undo-toast"
blocked-by: null
closed-reason: null
---

## Context

`Playground smoke (firefox)` failed on trails#11811 (run 51653345790, job 159664645630) in the step
after "editing a watched file without a restart reloads it on the next request"
(`packages/website/playground/scripts/smoke.mjs:759`, waiting 30 s for `.greeting`
"first greeting"). Chromium and WebKit passed. The playground console showed:

```text
— starting trails (run 9) —
The edit was not saved yet: Error: the app restarted
The edit was not saved yet: Error: the app restarted
— waiting for the current start to finish before restarting —
Boot failed: SyntaxError: The requested module '…/9/vfs/app/controllers/smoke-helper.ts' doesn't provide an export named: 'SmokeHelper'
— starting trails (run 10) —
Boot failed: SyntaxError: The requested module '…/10/vfs/app/controllers/smoke-helper.ts' doesn't provide an export named: 'SmokeHelper'
```

Run 10 started after the edits and still read `smoke-helper.ts` without its export. A refused
batch goes back into `pending` (`flushWrites`, `packages/website/playground/src/host/main.ts`), so
the edit should be sent again. One possibility, not confirmed, is that a boot reads the new, still
empty file before the queued text is written, and that nothing boots the app again afterwards.

`playground-smoke-greeting-wait-covers-two-boots` lengthens the same wait for slow
boots; a longer wait would not fix this run, because the app had already failed to boot twice.

## Acceptance criteria

- The cause is confirmed and written in the PR.
- An app that failed to boot on a file's old text boots again once the queued text is written, and a
  test that edits a new file during a restart fails before the change.
- The full smoke passes in Firefox, Chromium and WebKit.
