---
title: "Campfire: CSP script-src without 'self', as InlineScriptHashes has it"
status: in-progress
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11378
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: null
closed-reason: null
---

## Context

`examples/campfire/config/initializers/content-security-policy.ts` keeps `'self'` in `script-src` and adds `scriptOrigins` for Vite, so uploads served from this origin are not barred from loading as scripts as they are upstream (`vendor/campfire/v1.5.13/config/initializers/content_security_policy.rb`, `InlineScriptHashes`).

## Acceptance criteria

- `script-src` matches upstream's hash-based policy, with the Vite bundle admitted by hash or by an asset-host source and not by `'self'`.
- Upstream's CSP tests are ported and pass.
