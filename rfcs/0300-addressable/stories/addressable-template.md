---
title: "addressable-template"
status: draft
updated: 2026-12-18
rfc: "0300-addressable"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Addressable::Template` (`vendor/addressable/addressable-2.10.0/lib/addressable/template.rb`, 3374 lines) is unported: `packages/addressable/parity.config.ts` lists `/template.rb` in `unportedFiles`, and the spec files `template_spec.rb`, `template_match_spec.rb`, `template_match_forms_spec.rb`, `template_named_values_spec.rb`, `template_conformance_spec.rb` as NOT_CALLED. Large: split it as you go (expand/extract/match first, then partial_expand and the conformance suite).

## Acceptance criteria

- `packages/addressable/lib/template.ts` ports `Addressable::Template` and `Template::MatchData` method by method.
- The five template spec files are ported and their rows removed from `parity.config.ts`.
