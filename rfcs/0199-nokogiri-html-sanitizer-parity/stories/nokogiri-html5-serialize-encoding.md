---
title: "nokogiri-html5-serialize-encoding"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 7
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: null
closed-reason: null
---

## Context

`HTML5::Node#write_to`'s HTML arm encodes the serialized string into `encoding` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/node.rb`, `encoding ||= ...; html.encode(encoding, fallback: ...)` emitting `&#x..;` for unmappable characters). trails' `HTML5::Node#writeTo` (`packages/nokogiri/lib/html5/node.ts`) drops `encoding`, and `innerHtml` drops it too. Blocks `test_fragment_serialization_encoding` and `test_serialization_encoding` (`test/html5/test_api.rb:96-127`).

## Acceptance criteria

- [ ] `serialize({ encoding: "US-ASCII" })` and `innerHtml({ encoding })` emit character references for characters the encoding cannot hold, as the gem does.
- [ ] The two skipped tests run.
