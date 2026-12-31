---
title: "flipper: port the Cloud telemetry"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-http-adapter"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12119
claim: "2026-12-31T14:29:44Z"
assignee: "flipper-cloud-telemetry"
blocked-by: null
closed-reason: null
---

## Context

RFC Open question 2. Counts of `enabled?` results are posted once a minute
from a `FixedThreadPool` fed by a `TimerTask`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/cloud/telemetry.rb` (219 lines)
- `lib/flipper/cloud/telemetry/backoff_policy.rb` (96 lines)
- `lib/flipper/cloud/telemetry/instrumenter.rb` (22 lines)
- `lib/flipper/cloud/telemetry/metric.rb` (39 lines)
- `lib/flipper/cloud/telemetry/metric_storage.rb` (30 lines)
- `lib/flipper/cloud/telemetry/submitter.rb` (100 lines)
- `spec/flipper/cloud/telemetry/backoff_policy_spec.rb` (107 lines, 9 examples)
- `spec/flipper/cloud/telemetry/metric_spec.rb` (87 lines, 12 examples)
- `spec/flipper/cloud/telemetry/metric_storage_spec.rb` (58 lines, 4 examples)
- `spec/support/fake_backoff_policy.rb` (15 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] The pool and timer Threads do not keep the process alive, and `at_exit`
      still posts what is left.
- [ ] `spec_helper.rb` stubs the telemetry endpoint and calls
      `Telemetry.reset` before and after each example.
