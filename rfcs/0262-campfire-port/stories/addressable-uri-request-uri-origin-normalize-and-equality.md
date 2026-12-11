---
title: "addressable-uri-request-uri-origin-normalize-and-equality"
status: in-progress
updated: 2026-12-11
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11347
claim: "2026-12-11T13:12:32Z"
assignee: "action-text-content-load-hook-fires-at-first-reference"
blocked-by: null
closed-reason: null
---

## Context

`addressable-uri-spec-unported-describes` (trails#11290) ported `Addressable::URI#site`, `site=`, `request_uri`, `request_uri=`, `relative?`, `absolute?`, `eql?` and `hash`, and every example of six `uri_spec.rb` describes that needs only those. The examples left in those describes call methods trails has not ported, so their rows stay in `packages/addressable/parity.config.ts` (`UNPORTED_URI_SPEC_EXAMPLES`):

- `'HTTP://www.w3.org/pub/WWW/TheProject.html'` (`vendor/addressable/addressable-2.10.0/spec/addressable/uri_spec.rb:2785-2787`): `origin`.
- `'http://example.com/'` (`:3020-3135`): `===`, `==`, `origin`.
- `'http://example.com?#'` (`:3160-3166`): `normalize`, `origin`.
- `'http://@example.com/'` (`:3169-3199`), `'http://:@example.com/'` (`:3224-3254`): `==`, `origin`.
- `'HTTP://EXAMPLE.COM/'` (`:3256-3290`): `==`, `origin`, `tld`.

The Ruby bodies, in `vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb`: `origin` `:1440-1453`, `normalize` `:2339-2360`, `===` `:2392-2404`, `==` `:2414-2417`, `tld` `:1333-1335`.

They reach code that is unported:

- `origin`, `normalize`, `==` and `===` read `normalized_host` (`:1229-1250`), which calls `Addressable::IDNA.to_ascii`. `idna.rb` and `idna/` are unported-files rows in the same config.
- `tld` calls `PublicSuffix.parse` (`:1334`). The public_suffix gem is not vendored or ported.

The `request_uri` and `hash` examples of the other `uri_spec.rb` describes (`'ftp://ftp.is.co.za/rfc/rfc1808.txt'`, `'mailto:…'`, `'http://example.com'` and the rest) are still rows too, and need no new method.

## Acceptance criteria

- `normalize`, `==`, `===` and `origin` are ported line for line with the `normalized_*` readers they call, on a ported `Addressable::IDNA.to_ascii`, or this story is split so that part waits on an IDNA story.
- `tld` is ported on a public_suffix port, or its one row is left with a reason naming that gem.
- Every remaining example of the six describes runs with its spec name verbatim, and its row is deleted from `packages/addressable/parity.config.ts`.
- The `request_uri` and `hash` examples of the other describes are ported and their rows deleted.
