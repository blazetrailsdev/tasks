---
title: "Move activestorage's GCS service to @google-cloud/storage 9"
status: in-progress
updated: 2026-12-21
rfc: "0284-npm-dependency-upgrades"
cluster: runtime-libs
packages: ["activestorage"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11656
claim: "2026-12-21T11:20:49Z"
assignee: "activestorage-gcs-service-on-google-cloud-storage-9"
blocked-by: null
closed-reason: null
---

## Context

`packages/activestorage/package.json:73` pins `@google-cloud/storage 8.4.0` for
development and `:81` publishes the peer range `^8.4.0`. 9.0.0 is out. The
2026-12-08 dependency sweep moved the AWS SDK trio to 3.1186.0 and left GCS alone,
because a major changes the published peer contract and the GCS service
(`packages/activestorage/lib/service/gcs-service.ts`) is exercised only against the
client's types and the mocked tests in
`packages/activestorage/test/service/gcs-service.test.ts` and
`gcs-service.trails.test.ts`.

## Acceptance criteria

- [ ] The 9.0.0 release notes are read against every client call the GCS service
      makes (signed URLs, resumable upload, `compose`, IAM `signBlob`).
- [ ] The dev pin is 9.x and the peer range is either `^9.0.0` or `^8.4.0 || ^9.0.0`,
      whichever the service code actually supports; the choice is stated in the PR.
- [ ] The GCS service tests pass, and `pnpm papers --write` is run.
