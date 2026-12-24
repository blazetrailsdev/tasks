---
title: "Playground smoke (webkit): a second tab's broadcast is lost when the cable reconnects"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

"Playground smoke (webkit)" failed once on trails#11728 (commit f00039c52c, run 51202015171 attempt 1, job 158147294203, 2026-12-22). Chromium and Firefox passed in the same run, and attempt 2 passed with no code change.

`packages/website/playground/scripts/smoke.mjs:1009` timed out after 30s in `await see("#notes", "Sent from a second tab")`. The step waits for `turbo-cable-stream-source[connected]`, opens a second tab, creates a note there, waits for "Note was successfully created." and closes that tab.

The job log shows, in this order:

- 00:01:39: the note is created, the broadcast job runs, and `Turbo::StreamsChannel` transmits the `append` stream.
- 00:01:40: the cable socket is reported finished and the channel stops streaming from `notes`.
- 00:01:40: a new cable socket connects and subscribes to `notes` again. Nothing is transmitted on it.

So the message was probably transmitted on a socket that was already closing. The log does not say why the socket closed. The trace was not opened. It is in the run's artifact `playground-smoke-failure-webkit` (ID 17607293802), which expires 2027-03-22.

`playground-webkit-smoke-file-tree-click-hangs` is another WebKit timeout in the same script, at a different step.

## Acceptance criteria

- [ ] The trace or a local WebKit run names what closed the first tab's cable socket.
- [ ] If the playground closes a live socket when a second tab opens or closes, that is fixed in the playground.
- [ ] The step no longer fails this way, without a retry or a longer timeout.
