---
title: "Addressable::URI: origin, origin= and freeze"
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

The branch `addressable-uri-normalize-wip` on the trails remote holds a draft with no specs: one commit on top of trails#11378 that changes only `packages/addressable/lib/uri.ts` (411 lines). Take that file's hunks and nothing else. Over about 4,000 generated URIs it gave the gem's answer for every reader, except for a host that decodes to bytes that are not UTF-8.

Paths are under `vendor/addressable/addressable-2.10.0/`. In `lib/addressable/uri.rb`: `freeze` (`:976-979`), `origin` (`:1440-1453`), which reads `normalized_host`, and `origin=` (`:1465`).

The parked examples in `UNPORTED_URI_SPEC_EXAMPLES` in `packages/addressable/parity.config.ts`, counted by title, are about 120 on freezing and 70 on origin. The freezing describes in `spec/addressable/uri_spec.rb` are the two `"when frozen"` ones (`:784` and `:909`, the second running to `:1047`), `"when normalized and then deeply frozen"` (`:1049`), `"when frozen with components it holds"` (`:2259`), `"when initialized from frozen individual components"` and `"when parsed from a frozen string"`.

## Acceptance criteria

- `origin`, `origin=` and `freeze` are ported line for line.
- Each freezing describe above runs with its spec names verbatim, and its rows are deleted.
- Every "should have an origin of …" row, every `"when assigned an origin"` row, and `'http://example.com'` `should have the same hash as http://EXAMPLE.com after assignment` (`:2083-2086`) are deleted. A row stays only if its example calls a method that is still unported.
- If that passes 700 lines, the PR ships whole describes up to the ceiling and a new story names the describes left.
