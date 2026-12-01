---
title: "S3Service failed part upload test hangs to the 60s timeout in Active Storage Cloud Tests"
status: done
updated: 2026-12-01
rfc: "0061-ci-failures"
cluster: null
packages: ["activestorage"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#10961
claim: "2026-12-01T14:33:30Z"
assignee: "activestorage-s3-failed-part-upload-test-hangs"
blocked-by: null
closed-reason: null
---

## Context

`packages/activestorage/test/service/s3-service.trails.test.ts` > "S3Service (trails) > a failed part upload rejects compose and aborts the upload" timed out at 60000ms in the Active Storage Cloud Tests job on trails#10927 (run 46338267856, job 141583740362, 2026-11-30). The same job passed on that PR's previous head, and the commit in between touches no activestorage code. It reads as a hang against the real S3 endpoint, not an assertion failure.

## Acceptance criteria

- Find why the failed-part path can hang: an abort or compose request that never settles, or a retry loop with no deadline.
- The test fails fast with a named error instead of hitting vitest's 60s timeout, or the hang is removed.
