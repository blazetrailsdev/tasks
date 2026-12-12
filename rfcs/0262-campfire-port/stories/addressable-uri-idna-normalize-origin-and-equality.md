---
title: "addressable-uri-idna-normalize-origin-and-equality"
status: closed
updated: 2026-12-12
rfc: "0262-campfire-port"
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
closed-reason: "Operator ruling 2026-12-12: not wanted. Nothing in Campfire calls Addressable::URI normalization, equality, origin or freeze; RFC 0262 lists them as a non-goal. IDNA.to_ascii landed through trails#11378."
---

## Context

Split from `addressable-uri-request-uri-origin-normalize-and-equality`, whose `request_uri` / `hash` examples landed without a new method. What is left needs `Addressable::IDNA.to_ascii`:

- `origin` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:1440-1453`), `normalize` (`:2339-2360`), `===` (`:2392-2404`), `==` (`:2414-2417`) all read `normalized_host` (`:1229-1250`), which calls `Addressable::IDNA.to_ascii`. `idna.rb` and `idna/` are unported-files rows in `packages/addressable/parity.config.ts`.
- `tld` (`:1333-1335`) calls `PublicSuffix.parse`; public_suffix is neither vendored nor ported.
- Their rows in `UNPORTED_URI_SPEC_EXAMPLES`: `'HTTP://www.w3.org/pub/WWW/TheProject.html'` (`uri_spec.rb:2785-2787`), `'http://example.com/'` (`:3020-3135`), `'http://example.com?#'` (`:3160-3166`), `'http://@example.com/'` (`:3169-3199`), `'http://:@example.com/'` (`:3224-3254`), `'HTTP://EXAMPLE.COM/'` (`:3256-3290`).
- Also still rows: the `#hash` and `#request_uri` examples of the `"when frozen"` describes (`uri_spec.rb:784-1020`), which have no TS describe yet. Port that describe here, on a ported `URI#freeze` (`uri.rb:976-979`).
- `origin=` (`uri.rb:1465`) is unported; it needs no IDNA. Its example `'http://example.com'` `should have the same hash as http://EXAMPLE.com after assignment` (`uri_spec.rb:2083-2086`) is still a row.

## Acceptance criteria

- `Addressable::IDNA.to_ascii` is ported (pure-Ruby `idna/pure.rb` path) and `normalized_host` and the other `normalized_*` readers `normalize` needs are ported line for line.
- `normalize`, `==`, `===`, `origin`, `origin=` and `freeze` are ported; the examples above run with their spec names verbatim and their rows are deleted.
- `tld` is ported on a public_suffix port, or its row keeps a reason naming that gem.
