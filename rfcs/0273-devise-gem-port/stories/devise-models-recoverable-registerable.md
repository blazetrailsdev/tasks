---
title: "devise: port Recoverable and Registerable with recoverable_test"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11285
claim: "2026-12-09T02:47:46Z"
assignee: "devise-models-recoverable-registerable"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/recoverable.rb` (156), `registerable.rb` (29);
`test/models/recoverable_test.rb` (263).

## Acceptance criteria

- Both modules ported; test passes.
