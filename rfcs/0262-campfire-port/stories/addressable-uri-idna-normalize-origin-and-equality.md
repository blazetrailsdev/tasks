---
title: "Addressable::URI: normalize, the normalized_* readers, == and ==="
status: ready
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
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

`Addressable::IDNA.to_ascii` (`packages/addressable/lib/idna/pure.ts`) lands with trails#11378. Do not start this story before that PR has merged.

The branch `addressable-uri-normalize-wip` on the trails remote holds a draft with no specs: one commit on top of trails#11378 that changes only `packages/addressable/lib/uri.ts` (411 lines). Take that file's hunks and nothing else. Over about 4,000 generated URIs it gave the gem's answer for every reader, except for a host that decodes to bytes that are not UTF-8.

Paths are under `vendor/addressable/addressable-2.10.0/`.

- `lib/addressable/uri.rb`: `normalize` (`:2339-2360`), `===` (`:2392-2404`), `==` (`:2414-2417`), `normalized_host` (`:1229`) and the other `normalized_*` readers, with `default_port`, `replace_self` and `normalize_path`, which they call.
- A host such as `m%FCn` decodes to invalid UTF-8. The gem keeps `%FC`; `URI.normalizeComponent` answers `%EF%BF%BD`, because `unencode` decodes through `TextDecoder`. The examples are in `"when parsed with a host whose pct-encoded bytes aren't valid UTF-8"` (`spec/addressable/uri_spec.rb:1313`).
- `equals` / `caseEquals` need an `Addressable::URI` entry in `packages/parity/lib/api-compare/operator-order-spelling.ts`.

About 370 of the 857 examples in `UNPORTED_URI_SPEC_EXAMPLES` in `packages/addressable/parity.config.ts` name normalization, equality, origin or freezing, counted by title. They do not fit in one PR under the RFC's 700-line ceiling for gem stories, so this story takes the methods and the describes below. `addressable-uri-normalize-spec-rows` takes the other normalization and equality rows, and `addressable-uri-origin-and-freeze` takes origin and freezing.

## Acceptance criteria

- `normalize`, `normalize!`, the `normalized_*` readers, `==` and `===` are ported line for line.
- A host that decodes to invalid UTF-8 keeps its pct-encoded bytes.
- These describes run with their spec names verbatim, and every row of theirs that the methods above unblock is deleted: the invalid UTF-8 one, `'HTTP://www.w3.org/pub/WWW/TheProject.html'` (`:2722`), `'http://example.com?#'` (`:3137`), `'http://@example.com/'` (`:3169`), `'http://:@example.com/'` (`:3224`) and `'HTTP://EXAMPLE.COM/'` (`:3256`).
