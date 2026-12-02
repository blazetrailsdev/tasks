---
title: "Add an opt-in CI lane for ActiveStorage against real backends"
status: ready
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: []
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC 0265 decision 6 and § "Real backends". CI proves the cloud services only
against emulators (`activestorage-cloud-tests`, `.github/workflows/ci.yml`),
except `activestorage-s3-public-tests`, which runs one test file against a real
bucket by GitHub OIDC (0215 § "S3 virtual host: a real bucket"). This story
turns that one job into the lane the three backend stories fill.

## Acceptance criteria

- [ ] One workflow, `activestorage-real-backends`, with a job per backend. It
      runs on push to `main`, nightly, and on `workflow_dispatch`
- [ ] Each job is gated on its repository variable being set, authenticates by
      GitHub OIDC only, and is not in the `ci` aggregator. No stored secret
- [ ] `activestorage-s3-public-tests` moves into it unchanged in behaviour
- [ ] Test configurations for a real backend are read from the environment, as
      Rails' `SERVICE_CONFIGURATIONS` are; a suite whose configuration is
      absent falls back to its emulator configuration, or skips
- [ ] A helper tells a test whether it is on a real backend, so a
      `PERMANENT-SKIP` naming an emulator skips only on that emulator
- [ ] Every object a run writes is under a per-run key prefix and is deleted at
      the end; the buckets also expire objects after 1 day
