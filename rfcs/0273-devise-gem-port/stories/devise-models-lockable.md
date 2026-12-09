---
title: "devise: port Devise::Models::Lockable and its test"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11285
claim: "2026-12-09T02:47:43Z"
assignee: "devise-models-lockable"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/lockable.rb` (214), `test/models/lockable_test.rb` (389).

## Acceptance criteria

- Ported; test passes.
