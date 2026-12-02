---
title: "Run the S3 suites against real S3"
status: ready
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-backend-lane]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC 0265 § "Real backends". Today only `s3-public-service.test.ts` runs against
real S3. `s3-service.test.ts`, `s3-service.trails.test.ts` and the S3 controller
arms run only on SeaweedFS.

Needs infrastructure in `blazetrailsdev/platform` (`ci-storage`) first: a
private bucket and an OIDC role for `repo:blazetrailsdev/trails` that can list
it and get, put and delete objects, with its ARN, bucket and region as
repository variables.

## Acceptance criteria

- [ ] `s3-service.test.ts`, `s3-service.trails.test.ts`,
      `s3-public-service.test.ts` and the S3 arms of the three controller test
      files run against real S3 in the lane
- [ ] Every test skipped or changed for a SeaweedFS gap (0215 § "Emulator
      gaps": SSE, stored disposition, real hostnames) runs unchanged here
- [ ] Multipart upload and `compose` run with sources over 5 MB
- [ ] Any test that fails on real S3 and passes on SeaweedFS is a bug in the
      port: fixed here or filed as a story, never skipped
