---
title: "devise: port Recoverable and Registerable with recoverable_test"
status: draft
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/recoverable.rb` (156), `registerable.rb` (29);
`test/models/recoverable_test.rb` (263).

## Acceptance criteria

- Both modules ported; test passes.
