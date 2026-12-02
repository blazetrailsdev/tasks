---
title: "addressable: port URI parse, query_values and to_s"
status: in-progress
updated: 2026-12-02
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: [addressable]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11023
claim: "2026-11-28T23:55:07Z"
assignee: "campfire-port-mega"
blocked-by: null
---

## Context

RFC § Design. geared_pagination's `Headers#uri`
(`geared_pagination/headers.rb:36-40`) is the only caller:
`Addressable::URI.parse(request.url)`, `query_values`, `query_values=` and
`to_s`. `query_values=` (`addressable/uri.rb:1870-1913`) sorts a Hash's
pairs, writes a bare key for `nil`, repeats the key for an Array, and encodes
with `encode_component(..., UNRESERVED)`, so `URLSearchParams` gives a
different string (`+` for space, insertion order).

## Acceptance criteria

- [ ] addressable 2.10.0 vendored and `packages/addressable` created
- [ ] the new package registered as a new package needs (`ci.yml` lanes, the workspace guard fixture, `vendor/sources.ts`)
- [ ] `URI.parse`, `queryValues`, `setQueryValues`, `toString` (`to_s`), `encodeComponent`, `unencodeComponent` ported at their Rails names, each body following `uri.rb` line for line. `parse` is the gem's `URIREGEX` body (`uri.rb:192-237`), not Node's `URL`: `URL` rejects relative references and normalizes what the gem keeps verbatim.
- [ ] the methods those bodies call are ported with them, since a faithful body needs them: the component setters and `userinfo=` / `authority=`, `validate`, `defer_validation`, `remove_composite_values`, `reset_ivs`, `save_components` / `restore_components` and the `RestoreOnFailure` wrap, `dup`, `normalize_component`, `normalized_scheme`, `ip_based?`, `ip_literal?`, `ipv6_address?`, `ip_based_schemes`, `port_mapping`, the constant tables, and `Addressable::UnicodeNormalization.normalize`
- [ ] the gem's spec examples for those methods ported and passing
- [ ] nothing else of the gem ported: templates, IDNA, URI normalization (`normalize`, `normalized_*` beyond scheme), `join` / `route_*`, `heuristic_parse`, `form_encode` and the rest are entered in the unported register so parity measures the ported surface
