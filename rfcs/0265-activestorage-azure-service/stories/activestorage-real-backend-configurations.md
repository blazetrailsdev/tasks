---
title: "Let the cloud suites take real-backend configurations from the environment"
status: in-progress
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: []
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 100
priority: null
pr: trails#11020
claim: "2026-12-02T17:26:38Z"
assignee: "activestorage-azure-token-credential"
blocked-by: null
---

## Context

RFC 0265 decision 6 and § "Real backends". The cloud suites run only against
emulators, with configurations fixed in the test support. This story lets a
person point them at a real backend from the environment, for the one-time
proof runs. It adds no CI.

## Acceptance criteria

- [ ] `SERVICE_CONFIGURATIONS` for `s3`, `s3_public`, `gcs`, `gcs_public`,
      `azure` and `azure_public` can each be overridden from the environment;
      with nothing set, the suites use the emulators as today
- [ ] A helper tells a test whether it is on a real backend, so a
      `PERMANENT-SKIP` naming an emulator skips only on that emulator
- [ ] Every object a real run writes is under a per-run key prefix
      (`ACTIVE_STORAGE_KEY_PREFIX`), followed by a random part per test file,
      and each file deletes what is under its own part when it finishes
- [ ] The package README documents the variables and the command for a real run
- [ ] No workflow job is added, and the emulator lane's results are unchanged.
      (`activestorage-azure-token-credential`, bundled in the same PR, adds its
      `@azure/identity` check to the existing missing-SDK step.)
