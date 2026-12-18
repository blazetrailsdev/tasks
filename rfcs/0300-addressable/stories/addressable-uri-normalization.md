---
title: "addressable-uri-normalization"
status: in-progress
updated: 2026-12-18
rfc: "0300-addressable"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11553
claim: "2026-12-18T16:39:49Z"
assignee: "addressable-uri-normalization"
blocked-by: null
closed-reason: null
---

## Context

`Addressable::URI` normalization is unported: `normalized_user` / `_password` / `_userinfo` / `_host` / `_authority` / `_port` / `_site` / `_path` / `_query` / `_fragment` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:1047`-`:1986`), `normalize` / `normalize!` (`:2339`, `:2365`), `===` / `==` (`:2392`, `:2414`), `self.normalize_path` (`:2623`), `replace_self` (`:2786`) and the `NormalizeByPosition` helpers (`:83`-`:131`). trails: `packages/addressable/lib/uri.ts`. First slice of "get addressable to 100% parity" (operator, 2026-12-18).

## Acceptance criteria

- Those methods ported under their Rails names; `==` / `===` as `equals` / `caseEquals`, pinned in `OPERATOR_SPELLING_BY_FQN`.
- The uri_spec.rb examples that only need them are ported and removed from `packages/addressable/parity.config.ts`.
