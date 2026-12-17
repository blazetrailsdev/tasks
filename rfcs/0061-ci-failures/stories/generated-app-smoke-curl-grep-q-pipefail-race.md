---
title: "generated-app-smoke-curl-grep-q-pipefail-race"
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

The `Generated App Tests` job failed on trails#11518 with exit code 23 (<https://github.com/blazetrailsdev/trails/actions/runs/49952194915/job/153967019356>), in a PR that does not touch the generated app. The server log shows `GET /pages/home` answered 200 just before the exit.

`scripts/generated-app-smoke.sh` sets `set -euo pipefail` (line 3) and pipes curl into `grep -q` at lines 84, 85 and 143. `grep -q` exits at its first match and closes the pipe. If curl is still writing, it fails with exit 23 (write error), and `pipefail` fails the script although the match succeeded. This cause is inferred from the exit code and the script; the log does not print which of the piped lines failed.

## Acceptance criteria

- [ ] The three `curl ... | grep -q` checks read the whole response before matching (for example, capture it in a variable as line 78 does), so an early match cannot fail the script.
- [ ] A failed HTTP request and a missing match both still fail the script.
