---
title: "Trailties application test hooks time out at 10s while booting"
status: in-progress
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11535
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

`beforeEach` / `beforeAll` of two trailties application tests fails with "Hook timed out in 10000ms" and takes the whole file with it. It was found while tracing failed CI runs on trails#11411; the branches are unrelated:

- `packages/trailties/test/application/query-logs.test.ts`: run 46293486852 (2026-11-29)
- `packages/trailties/test/application/multiple-applications.test.ts`: runs 47465324112 (2026-12-05) and 48596579284 (2026-12-10)

Each hook builds and boots an application. The cause of the slow boots was not found.

Other flakes in the same sample already have closed stories: the lexxy gallery navigation timeout (48144852359 48336242578 48563798924 48883602243), `secret_key_base` not a String (46730846126 48237336110 48565671872), the chat mention (49018124514 49018130571) and the shard 2 fork crash with `ERR_IPC_CHANNEL_CLOSED` (47365988775). Run 48159427892 failed once in lexxy `attachments.system.test.ts`, "upload image", with `TypeError: Failed to fetch`.

## Acceptance criteria

- [ ] The step of the hook that takes the time is named from a timed run under CPU load.
- [ ] It is made cheaper or moved out of the hook. Raising the timeout alone does not close this.
- [ ] Say whether the closed stories above cover the run ids listed, and reopen or file any that still fail after the fix.
