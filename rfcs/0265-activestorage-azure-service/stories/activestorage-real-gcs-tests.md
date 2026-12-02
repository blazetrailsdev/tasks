---
title: "Run the GCS suites against real GCS"
status: ready
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-backend-lane]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC 0265 § "Real backends". The GCS suites run only on fake-gcs-server, which
serves no stored metadata on a GET, accepts no v2 signed PUT and has no IAM API
(0215 § "Emulator gaps"), so those paths have never run end to end.

Needs infrastructure in `blazetrailsdev/platform` first: a private and a public
bucket, and a service account the trails repository reaches through Workload
Identity Federation, with `iam.serviceAccounts.signBlob` on itself for IAM
signing. Identifiers go in repository variables.

## Acceptance criteria

- [ ] `gcs-service.test.ts`, `gcs-service.trails.test.ts`,
      `gcs-public-service.test.ts` and the GCS arms of the three controller
      test files run against real GCS in the lane
- [ ] The five direct-upload tests parked with a `PERMANENT-SKIP` naming
      fake-gcs PUT their v2 URLs
- [ ] The header assertions rewritten to read stored metadata through the JSON
      API assert on the GET response, as Rails does
- [ ] The two IAM signing tests run with `gsa_email` set
- [ ] Any test that fails on real GCS and passes on fake-gcs is a bug in the
      port: fixed here or filed as a story, never skipped
