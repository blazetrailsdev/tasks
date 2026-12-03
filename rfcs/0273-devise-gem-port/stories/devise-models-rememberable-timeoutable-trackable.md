---
title: "devise: port Rememberable, Timeoutable and Trackable with their model tests"
status: draft
updated: 2026-12-02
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

`vendor/devise/v5.0.4/lib/devise/models/rememberable.rb` (158), `timeoutable.rb` (45),
`trackable.rb` (51); tests `rememberable_test.rb` (184),
`timeoutable_test.rb` (53), `trackable_test.rb` (80).

## Acceptance criteria

- Three modules ported; three tests pass.
