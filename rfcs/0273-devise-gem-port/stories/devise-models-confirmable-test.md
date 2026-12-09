---
title: "devise: port test/models/confirmable_test.rb"
status: blocked
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps:
  - devise-models-confirmable
  - devise-model-tests-on-the-real-mailer
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11285
claim: "2026-12-09T02:47:52Z"
assignee: "devise-models-confirmable-test"
blocked-by: "modules and tests landed in trails#11285; two tests each are parked until devise-model-tests-on-the-real-mailer"
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/models/confirmable_test.rb` (577 lines).

## Acceptance criteria

- Every test ported under its Rails name and passing.
