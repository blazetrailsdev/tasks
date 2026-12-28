---
title: "ObjectSerializer includes ruby-compat's Singleton instead of a hand-written instance()"
status: draft
updated: 2026-12-07
rfc: "0294-activejob"
cluster: null
packages: ["activejob"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/activejob/lib/active_job/serializers/object_serializer.rb:24-34` is
`include Singleton` plus a `class << self` that delegates to `:instance`.
ruby-compat now ports `Singleton` as an includable module
(`packages/ruby-compat/lib/singleton.ts:39`, trails#11313), but
`packages/activejob/lib/serializers/object-serializer.ts` still hand-writes a
static `instance()` memo and three static delegators (`isSerialize`,
`serialize`, `deserialize`). Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `ObjectSerializer` includes ruby-compat's `Singleton`, and the hand-written
      `instance()` is gone.
- [ ] Its class-level `isSerialize` / `serialize` / `deserialize` come from
      `delegate(..., { to: "instance" })`, not hand-written statics.
