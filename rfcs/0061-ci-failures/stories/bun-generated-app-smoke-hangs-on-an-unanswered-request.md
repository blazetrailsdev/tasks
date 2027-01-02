---
title: "bun-generated-app-smoke-hangs-on-an-unanswered-request"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Bun Tests (1) ran out of its 30 minutes in trails run 53286562962 (job 165021602586, 2027-01-02), in
the step `scripts/bun-generated-app-smoke.sh`, before vitest started.

The log ends with the generated app's server saying `Listening on http://127.0.0.1:3918` and
`http://[::1]:3918` at 10:49:44. Nothing follows until the job is cancelled at 11:17:44, when the runner
kills an orphan `bun` and an orphan `curl`. So a request connected and was never answered.

The script's requests, the loop on `/up` and the one on `/posts`, are `curl` calls without
`--max-time`, so one unanswered request holds the step for the rest of the job. Which of the two
it was is not known: neither the script nor the server logs the request. The same step passed in the nightlies
of 12-26, 12-29, 12-30 and 01-01, so the hang is intermittent. The PR of that run (trails#12209)
changes no package code.

Why a server under Bun accepts a request and does not answer it is not traced. A request that arrives
while the server still boots is one candidate.

## Acceptance criteria

- Each `curl` in `scripts/bun-generated-app-smoke.sh` has a time limit, and a request that stays
  unanswered fails the step with the URL and the server's log.
- Why the server left the request unanswered is traced and recorded here; if a trails package is at
  fault it is fixed, with a test.
