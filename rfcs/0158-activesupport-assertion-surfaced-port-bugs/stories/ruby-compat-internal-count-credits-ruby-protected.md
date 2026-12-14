---
title: "Internal-count gate credits ruby-compat ports of Ruby protected methods; restore setUser"
status: in-progress
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 130
pr: trails#11433
claim: "2026-12-14T15:56:05Z"
assignee: "redis-distributed-constructor-calls-add-node"
blocked-by: null
closed-reason: null
---

## Context

`countTsInternalNames` (`packages/parity/lib/api-compare/extra-surface.ts`) skips a member named in its mirrored `.rb`'s private / protected set, but ruby-compat's stdlib ports (e.g. `packages/ruby-compat/lib/uri/generic.ts` ↔ `vendor/ruby/v3.3.11/lib/uri/generic.rb`) get no such set, so a faithful protected port is counted as unbacked internal. trails#11329 ported `set_user` (protected, `generic.rb:524-528`) and had to spell it `_setUser` to keep ruby-compat's internal mark at 823; its siblings `setUserinfo`, `setHost`, `setScheme` are counted in that mark the same way.

## Acceptance criteria

- The internal count credits ruby-compat members against the private / protected names of the vendored Ruby file they mirror.
- `_setUser` is renamed `setUser`, and ruby-compat's `extra-surface-internal` mark is tightened to the new lower count.
