---
title: "devise: port Rememberable, Timeoutable and Trackable with their model tests"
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
claim: "2026-12-09T02:47:49Z"
assignee: "devise-models-rememberable-timeoutable-trackable"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/rememberable.rb` (158), `timeoutable.rb` (45),
`trackable.rb` (51); tests `rememberable_test.rb` (184),
`timeoutable_test.rb` (53), `trackable_test.rb` (80).

## Acceptance criteria

- Three modules ported; three tests pass.
