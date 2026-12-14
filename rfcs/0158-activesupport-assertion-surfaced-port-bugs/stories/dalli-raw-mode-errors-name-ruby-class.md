---
title: "dalli: raw-mode errors name the Ruby class"
status: done
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: 80
pr: trails#11417
claim: "2026-12-13T23:26:08Z"
assignee: "activesupport-time-to-datetime-start-and-to-time"
blocked-by: null
closed-reason: null
---

## Context

Raw-mode error messages print `constructor.name` (`Number`, `Boolean`, `Object`) where Ruby prints `value.class` (`Integer`, `TrueClass`, `Hash`): `packages/dalli/lib/protocol/value-serializer.ts` (`value_serializer.rb:72`) and `string-marshaller.ts` (`string_marshaller.rb:29`).

## Acceptance criteria

- Both messages use `rbObjClassname` from ruby-compat; a test asserts the Ruby class names.
