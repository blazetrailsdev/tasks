---
title: "addressable-uri-idna-normalize-origin-and-equality"
status: ready
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Addressable::IDNA.to_ascii` is ported (`packages/addressable/lib/idna/pure.ts`, with the `to_ascii` examples in `packages/addressable/test/idna-spec.test.ts`). It did not fit in one PR with the URI half, so what is left is the URI half and the rest of `idna/pure.rb`.

A draft of the URI half (411 lines, no specs) is on the local branch `addressable-uri-normalize-wip` of the shared trails checkout. It ports `normalized_*`, `normalize`, `normalize!`, `==`, `===`, `origin`, `origin=`, `freeze`, `empty?`, `default_port`, `replace_self` and `normalize_path`. Over about 4,000 generated URIs it gave the gem's answer for every reader, except where the host decodes to bytes that are not UTF-8 (below).

- `uri.rb` paths are under `vendor/addressable/addressable-2.10.0/lib/addressable/`: `freeze` (`:976-979`), `origin` (`:1440-1453`), `origin=` (`:1465`), `normalize` (`:2339-2360`), `===` (`:2392-2404`), `==` (`:2414-2417`), `normalized_host` (`:1229`).
- A host such as `m%FCn` decodes to invalid UTF-8. The gem keeps `%FC`; `URI.normalizeComponent` answers `%EF%BF%BD`, because `unencode` decodes through `TextDecoder`.
- `equals` / `caseEquals` need an `Addressable::URI` entry in `packages/parity/lib/api-compare/operator-order-spelling.ts`.
- `tld` (`:1333-1335`) calls `PublicSuffix.parse`; public_suffix is neither vendored nor ported.
- Rows in `UNPORTED_URI_SPEC_EXAMPLES` (`packages/addressable/parity.config.ts`): `'HTTP://www.w3.org/pub/WWW/TheProject.html'` (`uri_spec.rb:2785-2787`), `'http://example.com/'` (`:3020-3135`), `'http://example.com?#'` (`:3160-3166`), `'http://@example.com/'` (`:3169-3199`), `'http://:@example.com/'` (`:3224-3254`), `'HTTP://EXAMPLE.COM/'` (`:3256-3290`), the two `"when frozen"` describes (`:784-1020`), and `'http://example.com'` `should have the same hash as http://EXAMPLE.com after assignment` (`:2083-2086`).
- `to_unicode`, `punycode_decode`, `punycode_decode_digit`, `punycode_delimiter?` and the nameprep constants they read (`idna/pure.rb`) are unported. `pnpm parity:api --package addressable` reports them missing, and `IDNA_TO_UNICODE_EXAMPLES` in `packages/addressable/parity.config.ts` parks their examples.

## Acceptance criteria

- The `normalized_*` readers, `normalize`, `==`, `===`, `origin`, `origin=` and `freeze` are ported; the examples above run with their spec names verbatim and their rows are deleted.
- A host that decodes to invalid UTF-8 keeps its pct-encoded bytes.
- `to_unicode` is ported and its `idna_spec.rb` row is deleted, or that part is split into its own story.
- `tld` is ported on a public_suffix port, or its row keeps a reason naming that gem.
