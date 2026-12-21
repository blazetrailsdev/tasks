---
title: "GCS content-type signed-GET tests run un-skipped against an endpoint that answers the stored type"
status: blocked
updated: 2026-11-24
rfc: "0396-package-parity-true-up"
cluster: null
packages:
  - "activestorage"
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: "2026-11-23T23:39:45Z"
assignee: "gcs-signed-get-content-type-tests-run-against-real-gcs"
blocked-by: "operator decision: fake-gcs-server (latest v1.56.1, fakestorage/object.go:1209-1219) applies response-content-type unconditionally with no config switch, so the only endpoint meeting the AC is real GCS; needs GCS credentials provisioned as a CI secret (or an upstream fake-gcs-server change)"
closed-reason: null
---

## Context

`packages/activestorage/test/service/gcs-service.test.ts` "upload with content_type and content_disposition", "upload with content_type" and "update custom_metadata" GET a signed `service.url(..., contentType: "text/html")` and assert the stored `text/plain`, as Rails does (`vendor/rails/v8.0.5.2/activestorage/test/service/gcs_service_test.rb`). `GCSService#private_url` puts `response-content-type` into the signed URL's query (`vendor/rails/v8.0.5.2/activestorage/lib/active_storage/service/gcs_service.rb:137-151`); real GCS answers the stored metadata type, but fake-gcs-server 1.56.1 (CI, `.github/workflows/ci.yml:1850-1852`) applies the override and answers `text/html`. Until trails#10673 these tests passed only on a text/plain 404; that PR made the GETs reach the object and parked the three tests.

### Operator decision (2026-12-21): change fake-gcs-server upstream

No real GCS credentials in CI. Contribute the fix to fake-gcs-server: a way
(config flag or behaviour fix) for a signed GET to honour, or not apply,
`response-content-type` the way real GCS does (`fakestorage/object.go:1209-1219`
applies it unconditionally today). Once a release carries it, bump the
emulator pin used by activestorage CI and run the 3 content-type tests against
it. Until the upstream release lands, the tests stay skipped pointing at the
upstream PR.

## Acceptance criteria

- [ ] An upstream fake-gcs-server PR that lets the signed GET match real GCS's content-type behaviour is opened (linked here) and, once released, the activestorage CI emulator pin is bumped to that release.
- [ ] The 3 content-type tests run against the emulator and pass.
- [ ] The three tests run un-skipped in CI and pass against an endpoint that answers the stored content type (real GCS, or a fake-gcs-server release / config that ignores `response-content-type` on a signed GET)
- [ ] Their assertions stay as Rails' (`assert_equal "text/plain", response.content_type`)
