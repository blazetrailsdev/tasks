---
title: "lexxy-attachments-system-secret-key-base-argument-error"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11320
claim: "2026-12-11T15:30:12Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

System Tests (chromium) failed on trails#11309, a CI-YAML-only change that cannot affect it (run 48408653119, job 148678294518). The suite `packages/lexxy/test/system/attachments.system.test.ts` failed to load with:

    ArgumentError: `secret_key_base` for test environment must be a type of String`

This is raised by the trailties application's `secret_key_base` validation, which mirrors `Rails::Application#validate_secret_key_base` (`vendor/rails/v8.1.4.1/railties/lib/rails/application.rb`). The other 26 system files passed. The same run also logged a vite `Internal server error: Cannot expire connection, it is owned by a different thread`. That may be a separate problem.

## Acceptance criteria

- Find out why the lexxy test app's test-env `secret_key_base` is not a String (unset, a promise, or a race) and fix the cause.
- `attachments.system.test.ts` passes reliably in System Tests (chromium).
