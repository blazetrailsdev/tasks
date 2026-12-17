---
title: "omniauth: port the form, failure_endpoint and authenticity_token_protection specs"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-specs
packages: ["omniauth"]
deps: ["omniauth-configuration"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/spec/omniauth/form_spec.rb` (302), `failure_endpoint_spec.rb` (140),
`authenticity_token_protection_spec.rb` (82): 44 examples. The seven at
`failure_endpoint_spec.rb:90-94` and `:103-137` build an `ExampleStrategy`, so they land with
`omniauth-spec-configuration`. The token examples
run through rack-protection's `AuthenticityToken`; see
`rack-protection-awaits-async-session`.

## Acceptance criteria

- [ ] All 44 examples ported by name and passing.
