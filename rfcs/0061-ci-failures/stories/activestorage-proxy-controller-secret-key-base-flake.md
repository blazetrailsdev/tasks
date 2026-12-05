---
title: "activestorage-proxy-controller-secret-key-base-flake"
status: done
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11146
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

Active Storage Cloud Tests failed on trails#10980 (run 46730846126, job 142942301147) with
`packages/activestorage/test/controllers/blobs/proxy-controller.test.ts` failing at file load:
`ArgumentError: secret_key_base for test environment must be a type of String`, raised from
`packages/trailties/lib/application/configuration.ts:516` (`secret_key_base` validation,
`vendor/rails/v8.0.5.2/railties/lib/rails/application/configuration.rb`'s `secret_key_base=`).
The PR's diff touches only `azure-storage-service.ts`; the same job passes on main
(runs 46751060747, 46724076108, 46722459815), so the failure is intermittent. Likely an
ordering/shared-state race in how the controller test's app config seeds `secret_key_base`
when run alongside `test/service/` files in the same invocation.

## Acceptance criteria

- Identify why `secret_key_base` reads as a non-String during proxy-controller.test.ts setup in the cloud lane.
- Fix the setup so the file boots deterministically; the Cloud Tests job passes repeatedly.
