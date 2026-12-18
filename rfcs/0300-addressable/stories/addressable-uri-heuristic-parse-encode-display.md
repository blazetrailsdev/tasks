---
title: "addressable-uri-heuristic-parse-encode-display"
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

Unported `Addressable::URI` methods: `self.heuristic_parse` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:269`), `self.encode` / `self.normalized_encode` (`:715`, `:770`), `self.form_encode` / `self.form_unencode` (`:844`, `:897`), `hostname` / `hostname=` (`:1304`, `:1316`), `tld` / `tld=` / `domain` (`:1333`-`:1351`), `inferred_port` / `default_port` (`:1589`, `:1603`), `basename` / `extname` (`:1736`, `:1746`), `display_uri` (`:2376`), `empty?` (`:2511`), `force_utf8_encoding_if_needed` (`:2863`). `tld`/`domain` use the public_suffix gem. trails: `packages/addressable/lib/uri.ts`.

Their uri_spec.rb examples are the remaining NOT_CALLED rows in `packages/addressable/parity.config.ts` (e.g. "when heuristically parsed from …", "when displaying a URI without a host", "returns 80 for #default_port", "returns 'com' for #tld").

## Acceptance criteria

- Each method ported under its Rails name; a public_suffix dependency is ported or filed as its own story first.
- The examples that only need them are ported and removed from `parity.config.ts`.
