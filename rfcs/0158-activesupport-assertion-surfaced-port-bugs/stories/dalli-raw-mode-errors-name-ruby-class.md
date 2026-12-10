---
title: "dalli: raw-mode errors name the Ruby class"
status: draft
updated: 2026-12-10
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Raw-mode error messages print `constructor.name` (`Number`, `Boolean`, `Object`) where Ruby prints `value.class` (`Integer`, `TrueClass`, `Hash`): `packages/dalli/lib/protocol/value-serializer.ts` (`value_serializer.rb:72`) and `string-marshaller.ts` (`string_marshaller.rb:29`).

## Acceptance criteria

- Both messages use `rbObjClassname` from ruby-compat; a test asserts the Ruby class names.
