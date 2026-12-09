---
title: "devise: port Devise::Strategies and the Warden hooks"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise", "warden"]
deps: [devise-mapping-and-models-dsl, port-warden-strategies, port-warden-hooks]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11287
claim: "2026-12-09T04:44:30Z"
assignee: "devise-model-module-initialize-bodies"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/strategies/{base,authenticatable,database_authenticatable,rememberable}.rb`
(22 + 178 + 31 + 67) subclass `Warden::Strategies::Base`.
`lib/devise/hooks/*.rb` (activatable, csrf*cleaner, forgetable, lockable,
proxy, rememberable, timeoutable, trackable) register `Warden::Manager.after*\*`callbacks;`lib/devise/rails/warden_compat.rb`reopens`Warden::SessionSerializer`.

## Acceptance criteria

- All files ported; strategies registered with `Warden::Strategies.add`.
- Covered by the integration stories; `parity:api` rows at 100%.
