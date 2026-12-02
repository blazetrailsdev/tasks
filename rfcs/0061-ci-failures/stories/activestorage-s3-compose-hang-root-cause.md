---
title: "Find the root cause of the S3 compose hang after a failed part upload"
status: done
updated: 2026-12-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#10992
claim: "2026-12-01T23:26:57Z"
assignee: "activestorage-s3-compose-hang-root-cause"
blocked-by: null
closed-reason: null
---

## Context

trails#10961 made `uploadStream` (`packages/activestorage/lib/service/s3-service.ts`) call `upload.abort()` when the writing block fails, and gave the "a failed part upload rejects compose and aborts the upload" test (`packages/activestorage/test/service/s3-service.trails.test.ts`) a named 15s deadline. The hang seen on trails#10927 (run 46338267856) was never reproduced. That test makes `UploadPart` fail, which starts on the Upload side, and that side already aborted the writer before #10961. Two awaits were ruled out: `WritableStreamDefaultWriter#abort` with a pending write on backpressure, and lib-storage's `Upload#abort`, which only calls `abortController.abort()`. Still unverified: lib-storage's `__doMultipartUpload` `Promise.all` over its concurrent uploaders while they keep draining the shared `getChunk` feeder, and `markUploadAsAborted`'s `AbortMultipartUpload` request against the real endpoint. Rails' `upload_stream` (`vendor/rails/v8.0.5.2/activestorage/lib/active_storage/service/s3_service.rb:121-127`) hands this off to aws-sdk-ruby.

## Acceptance criteria

- When Cloud Tests next red with "compose did not settle within 15s after a failed part upload", find the await that is stuck, using the job log and added instrumentation if needed.
- Remove that hang in `uploadStream`, or report it upstream to lib-storage. Do not raise the deadline.
- If 30 days of Cloud Tests runs pass without that red, close this story as FALSIFIED.
