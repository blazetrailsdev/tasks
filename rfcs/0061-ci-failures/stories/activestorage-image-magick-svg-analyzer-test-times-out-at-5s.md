---
title: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
status: claimed
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

trails#11431, run 49331168943 attempt 1, job 151802067851 ("Active Record PostgreSQL Tests (2)",
2026-12-14) failed on one test and nothing else:

```text
Error: Test timed out in 5000ms.
 ❯ packages/activestorage/test/analyzer/image-analyzer/image-magick.test.ts:57:3
```

The test is "analyzing an SVG image without an XML declaration"
(`packages/activestorage/test/analyzer/image-analyzer/image-magick.test.ts:57-63`). It analyzes
the 1.5 KB `packages/activestorage/test/fixtures/files/icon.svg` with
`ActiveStorage.variantProcessor = "mini_magick"`, so the measurement goes through an ImageMagick
subprocess. It runs under vitest's default 5s timeout. No assertion failed.

The PR changes ruby-compat's Psych seam and tests, and no file in activestorage or mini-magick;
neither package's `lib` names Psych or YAML. The job was re-run; the cause is not established.
A slow runner is the likely one, but SVG is the one format here that ImageMagick can hand to a
separate delegate or font setup, so a first-call cost or a hang has not been ruled out.

## Acceptance criteria

- [ ] The time this test spends in the ImageMagick subprocess is measured on a CI runner, cold and
      warm, and the cause of the timeout is named: slow first call, hang, or runner contention.
- [ ] The cause is fixed. If the subprocess is only slow, the timeout is raised where the suite
      sets it, not by skipping or rewording the test.
- [ ] "analyzing an SVG image without an XML declaration" keeps its Rails name and both assertions.
