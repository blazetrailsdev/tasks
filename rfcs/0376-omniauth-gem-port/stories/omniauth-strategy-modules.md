---
title: "omniauth: port the Strategy submodules (class_methods, fetchers, hosts, paths, sign_ins, test_mode)"
status: in-progress
updated: 2026-12-18
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-auth-hash"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11559
claim: "2026-12-18T19:00:43Z"
assignee: "omniauth-strategy-modules"
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth/strategy/class_methods.rb` (118), `fetchers.rb` (57),
`hosts.rb` (48), `paths.rb` (140), `sign_ins.rb` (129), `test_mode.rb` (53).
RFC § Design 6: path methods stay sync; session reads are awaited; the
class-level DSL is written out. Adds the two `SignIns` config defaults
(`omniauth.rb:51-52`). Lands no specs: every
example for these modules includes `Strategy`.

## Acceptance criteria

- [ ] All six modules ported at their Ruby names; `omniauth.rb:51-52`'s two
      settings added.
- [ ] `pnpm parity:api --package omniauth` credits every method in the six files.
