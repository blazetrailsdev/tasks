---
title: "vendor/README.md describes the omniauth-saml and ruby-saml anchors"
status: done
updated: 2026-12-29
rfc: "0453-omniauth-saml-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 12
priority: null
pr: trails#12021
claim: "2026-12-29T16:02:37Z"
assignee: "vendor-readme-omniauth-saml-anchor"
blocked-by: null
closed-reason: null
---

## Context

`vendor/README.md` has a section for each OmniAuth anchor, including the OpenID
Connect sources (`vendor/README.md:374`), but none for `vendor/omniauth-saml/`
and `vendor/ruby-saml/`, which trails#11975 vendors
(`vendor/sources.ts:2137`, `vendor/sources.ts:2152`).

- `omniauth-saml` 2.2.5 is ported to `packages/omniauth-saml`
  (`vendor/omniauth-saml/v2.2.5/lib/omniauth/strategies/saml.rb`).
- `ruby-saml` 1.18.1 is a reference only. npm `@node-saml/node-saml` and the
  adapter in `packages/omniauth-saml/lib/ruby-saml/` do its work, as the
  `ruby-saml` row in `vendor/sources.ts` says.

## Acceptance criteria

- [ ] `vendor/README.md` has one section covering both directories, beside the
      other OmniAuth anchors. It names both versions, the RFC that sets the pins,
      and that ruby-saml is vendored for reference and not ported.
