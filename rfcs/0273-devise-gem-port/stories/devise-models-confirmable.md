---
title: "devise: port Devise::Models::Confirmable"
status: blocked
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: "module ported in the PR for devise-encryptor-token-generator-and-sanitizers; parity:api row is 29/30 until devise-model-module-initialize-bodies settles Confirmable#initialize"
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/confirmable.rb` (371): confirmation tokens,
reconfirmable `unconfirmed_email`, `confirm`, callbacks
(`after_create :skip_reconfirmation_in_callback!`, `after_commit`
notifications).

## Acceptance criteria

- Ported; `parity:api` row at 100%. Tests in `devise-models-confirmable-test`.
