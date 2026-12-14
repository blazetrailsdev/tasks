---
title: "model-test-extenders-include-model"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages:
  ["activemodel", "activesupport", "actionpack", "trailties", "responders", "turbo", "globalid"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails test classes write `include ActiveModel::Model`; ~60 trails test files write `class X extends Model` instead (`grep -rln "extends Model\b" packages/*/test`). `Model` is to become a Concern object (`model-is-an-includable-concern`), which a class cannot extend.

## Size

Counted on trails `5cb66df290` with `grep -rnE "class \w* ?extends Model\b" packages/*/test --include=*.ts`: about 460 classes, 362 of them in activemodel and 78 in activesupport (`callbacks.trails.test.ts`). The matches in `parity` and `activerecord-cli` are fixture source for the comparer and stay as they are. This is several PRs, so it is spawned by hand, one package at a time. `model-is-an-includable-concern` waits for all of them.

## Acceptance criteria

- [ ] Every test class that extends `Model` takes it by `include(this, Model)` in a static block, with `API#initialize` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/api.rb:80-84`) inlined in its constructor where the class has none of its own.
- [ ] One PR per package, and activemodel split further to stay under the LOC ceiling.
- [ ] The grep above finds only the fixture sources.
