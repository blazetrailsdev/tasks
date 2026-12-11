---
title: "Release perf rig assumes an OIDC role instead of static AWS keys"
status: blocked
updated: 2026-12-09
rfc: "0375-request-path-tail-latency-and-gc-promotion"
cluster: harness
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-12-09T20:50:32Z"
assignee: "query-cache-store-clear-spells-map-clear"
blocked-by: "operator: create IAM role trusting perf-rig OIDC subject and set vars.PERF_RIG_ROLE_ARN"
closed-reason: null
---

## Context

`.github/workflows/release-perf.yml`'s `rig` job authenticates to AWS with static keys `PERF_RIG_AWS_ACCESS_KEY_ID` / `PERF_RIG_AWS_SECRET_ACCESS_KEY` (step-scoped since trails#11296, job behind `environment: perf-rig`). `ci.yml`'s `activestorage-s3-public-tests` job already uses OIDC: `aws-actions/configure-aws-credentials` with `role-to-assume: ${{ vars.AWS_S3_PUBLIC_ROLE_ARN }}` and `id-token: write`. No perf-rig role or variable exists yet (operator-side).

## Acceptance criteria

- Once the operator creates an IAM role trusting this repo's OIDC subject for environment `perf-rig` and sets `vars.PERF_RIG_ROLE_ARN`, the `rig` job gains `id-token: write`, assumes the role via the pinned `configure-aws-credentials` step, and the two `PERF_RIG_AWS_*` env entries are removed.
- `rig.sh` / `rig-teardown.sh` run unchanged on the assumed-role credentials.
