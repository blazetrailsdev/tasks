---
title: "devise: port the lockable, rememberable, timeoutable, trackable, http and database auth integration tests"
status: draft
updated: 2026-12-02
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps:
  [
    devise-integration-authenticatable-test,
    devise-models-lockable,
    devise-models-rememberable-timeoutable-trackable,
  ]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/integration/{lockable (233), rememberable (213), timeoutable (219),
trackable (100), http_authenticatable (113), database_authenticatable (110),
mounted_engine (68)}_test.rb`.

## Acceptance criteria

- All files ported and passing; file a follow-up story for any that do not fit.
