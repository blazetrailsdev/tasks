---
title: "devise: port Devise::Models::Confirmable"
status: done
updated: 2026-12-14
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11285
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/confirmable.rb` (371): confirmation tokens,
reconfirmable `unconfirmed_email`, `confirm`, callbacks
(`after_create :skip_reconfirmation_in_callback!`, `after_commit`
notifications).

## Acceptance criteria

- Ported; `parity:api` row at 100%. Tests in `devise-models-confirmable-test`.
