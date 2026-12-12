---
title: "Addressable::URI: retire the parked normalization and equality examples"
status: ready
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - addressable-uri-idna-normalize-origin-and-equality
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`addressable-uri-idna-normalize-origin-and-equality` ports `normalize`, the `normalized_*` readers, `==` and `===` with a handful of describes. Most of the examples they unblock stay listed in `UNPORTED_URI_SPEC_EXAMPLES` in `packages/addressable/parity.config.ts`: roughly 180 by title, such as "should normalize to …", "should be equal to …" and "should be considered to be in normal form", spread over the describes of `vendor/addressable/addressable-2.10.0/spec/addressable/uri_spec.rb`.

Some parked examples in the same describes call methods that are not ported (`join`, `route_to`, `heuristic_parse`, `site=`). Those rows stay.

## Acceptance criteria

- Every row whose example needs only ported methods is deleted, and the example runs with its spec name verbatim. `origin` and freezing examples belong to `addressable-uri-origin-and-freeze`.
- If that passes 700 lines, the PR ships whole describes up to the ceiling and a new story names the describes left.
- A failure an example exposes in `normalize` or equality is fixed in `packages/addressable/lib/uri.ts`, not parked.
