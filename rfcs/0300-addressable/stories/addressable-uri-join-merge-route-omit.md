---
title: "addressable-uri-join-merge-route-omit"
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

Unported `Addressable::URI` methods: `self.join` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:422`), `join` / `join!` (`:2060`, `:2163`), `merge` / `merge!` (`:2178`, `:2243`), `route_from` / `route_to` (`:2256`, `:2325`), `relative_path_from` (`:2811`), `omit` / `omit!` (`:2475`, `:2502`), `self.convert_path` (`:371`). trails: `packages/addressable/lib/uri.ts`.

uri_spec.rb describes listed in `packages/addressable/parity.config.ts` that need them: `with a base uri of 'http://a/b/c/d;p?q'`, "when routing between URIs", "when routing to a segment containing a colon", and the join/route/merge/omit examples in the "when parsed from …" describes.

## Acceptance criteria

- Each method ported under its Rails name (`joinBang`, `mergeBang`, `omitBang`) in Rails order.
- The examples that only need these methods are ported and removed from `parity.config.ts`.
