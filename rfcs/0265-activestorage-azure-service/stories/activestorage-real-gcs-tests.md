---
title: "Prove the GCS suites against real GCS"
status: blocked
updated: 2026-12-03
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-backend-configurations]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 60
priority: null
pr: null
claim: "2026-12-03T01:26:45Z"
assignee: "activestorage-real-azure-tests"
blocked-by: "operator decision: needs real cloud credentials (Azure account+key / GCS service account with signBlob / S3 keys, private+public buckets) in the run environment; none present 2026-12-02"
---

## Context

RFC 0265 § "Real backends". The GCS suites run only on fake-gcs-server, which
serves no stored metadata on a GET, accepts no v2 signed PUT and has no IAM API
(0215 § "Emulator gaps"), so those paths have never run end to end.

Needs the operator's credentials for a private and a public real GCS bucket in
the environment of the run, and a service account allowed
`iam.serviceAccounts.signBlob` on itself for the IAM signing tests.

## Acceptance criteria

- [ ] `gcs-service.test.ts`, `gcs-service.trails.test.ts`,
      `gcs-public-service.test.ts` and the GCS arms of the three controller
      test files pass against real GCS
- [ ] The five direct-upload tests parked with a `PERMANENT-SKIP` naming
      fake-gcs PUT their v2 URLs
- [ ] The header assertions rewritten to read stored metadata through the JSON
      API assert on the GET response, as Rails does
- [ ] The two IAM signing tests run with `gsa_email` set
- [ ] The run is recorded in the RFC's § "Real backends" table: date, SDK
      version, tests passed, findings
- [ ] Any test that fails on the real backend and passes on the emulator is a
      bug in the port: fixed here or filed as a story, never skipped
- [ ] No workflow file changes, and no credential is committed
