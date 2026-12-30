---
title: "Assertion messages render values through a local inspect, not mu_pp"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/lib/testing/assertions.ts:1201-1210` defines a local `inspect` that answers `String(value)`
for anything but a string, RegExp or nil. Minitest's failure messages use `mu_pp`, which is `obj.inspect`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:127-137`). So `[]` renders as an empty string,
`["a"]` as `a`, and a `Hash` as `[object Map]`: `Expected  to include "README.rdoc".`

trails#11424 moved `assertIncludes` and `assertNotIncludes` to ruby-compat's `rbInspect`. About 30 other
messages in the file still call the local `inspect` (`assertEmpty`, `assertNil`, `assertOperator`, `diff`'s `mu_pp_for_diff`, ...).

## Acceptance criteria

- The local `inspect` is deleted, and every message in the file renders values as `mu_pp` does, through `rbInspect`.
- A test covers a message with an empty Array, a non-empty Array and a `Hash`, and fails on the code before the change.
- Tests that assert the old text are corrected against Minitest's message.
