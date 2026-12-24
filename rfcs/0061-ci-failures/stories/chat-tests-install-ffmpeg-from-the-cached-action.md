---
title: "Chat Tests: install ffmpeg through the cached, bounded media-binaries action"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

The Chat Tests job installs ffmpeg with a bare, uncached `sudo apt-get update && sudo apt-get install -y --no-install-recommends ffmpeg` (`.github/workflows/ci.yml:693`) inside a 20 minute job limit (`:688`). It has no timeout, no retry and no `.deb` cache.

On trails#11765, run 51393028742, job 158793141003, the mirror served 62.8 MB at 72 kB/s: the step took 14m48s, `pnpm test` started 16 minutes in and was cancelled at the limit with no test failure logged. The PR was reported red for it.

Every other lane that needs ffmpeg uses `./.github/actions/activestorage-media-binaries`, which caches the `.deb`s, bounds each apt attempt, retries, and drops the Azure mirror on a retry. It also installs mupdf, poppler, imagemagick, librsvg and ghostscript, which this job does not install today.

## Acceptance criteria

- [ ] Chat Tests gets ffmpeg through `activestorage-media-binaries`, or through the same cached, bounded and retried install limited to ffmpeg
- [ ] A slow or hung mirror cannot use up the job's time limit during the install step
- [ ] The job still runs every `examples/chat` test it runs today
