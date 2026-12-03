---
title: "devise: port Devise::Models::Lockable and its test"
status: ready
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/lockable.rb` (214), `test/models/lockable_test.rb` (389).

## Acceptance criteria

- Ported; test passes.
