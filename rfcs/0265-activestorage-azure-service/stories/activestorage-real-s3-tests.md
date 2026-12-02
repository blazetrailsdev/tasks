---
title: "Prove the S3 suites against real S3"
status: ready
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-backend-configurations]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC 0265 § "Real backends". `s3-service.test.ts`, `s3-service.trails.test.ts`
and the S3 controller arms have only ever run on SeaweedFS.

Needs the operator's credentials for a private and a public real S3 bucket in
the environment of the run.

## Acceptance criteria

- [ ] `s3-service.test.ts`, `s3-service.trails.test.ts`,
      `s3-public-service.test.ts` and the S3 arms of the three controller test
      files pass against real S3
- [ ] Every test skipped or changed for a SeaweedFS gap (0215 § "Emulator
      gaps": SSE, stored disposition, real hostnames) runs unchanged
- [ ] Multipart upload and `compose` run with sources over 5 MB
- [ ] The run is recorded in the RFC's § "Real backends" table: date, SDK
      version, tests passed, findings
- [ ] Any test that fails on the real backend and passes on the emulator is a
      bug in the port: fixed here or filed as a story, never skipped
- [ ] No workflow file changes, and no credential is committed
