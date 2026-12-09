---
title: "addressable-uri-request-uri-origin-normalize-and-equality"
status: draft
updated: 2026-12-09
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
closed-reason: null
---

## Context

`addressable-uri-spec-unported-describes` ported the "should correctly convert to a hash" example of six `uri_spec.rb` describes and the Marshal round trip. The other examples of those describes call `Addressable::URI` methods trails has not ported, so their rows stay in `packages/addressable/parity.config.ts` (`UNPORTED_URI_SPEC_EXAMPLES`):

- `'HTTP://www.w3.org/pub/WWW/TheProject.html'` (`vendor/addressable/addressable-2.10.0/spec/addressable/uri_spec.rb:2728-2787`): `request_uri`, `request_uri=`, `site=`, `origin`.
- `'http://example.com/'` (`:3020-3135`): `===`, `==`, `eql?`, `hash`, `request_uri`, `origin`.
- `'http://example.com?#'` (`:3137-3167`): `request_uri`, `normalize`, `origin`.
- `'http://@example.com/'` (`:3169-3199`), `'http://:@example.com/'` (`:3224-3254`): `==`, `origin`.
- `'HTTP://EXAMPLE.COM/'` (`:3256-3290`): `==`, `origin`, `tld`.

The Ruby bodies, in `vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb`: `request_uri` `:1939-1950` (reads `absolute?` and the private `REQUEST_TARGET_UNSAFE`, and works on `target.b`), `request_uri=` `:1956-1974`, `site=` `:1655-1672`, `origin` `:1440-1453`, `normalize` `:2339-2360`, `===` / `==` / `eql?` / `hash` `:2380-2446`, `tld` `:1333-1335`.

Two of them reach code that is unported:

- `origin`, `normalize`, `==` and `===` read `normalized_host` (`:1229-1250`), which calls `Addressable::IDNA.to_ascii`. `idna.rb` and `idna/` are unported-files rows in the same config.
- `tld` calls `PublicSuffix.parse` (`:1334`). The public_suffix gem is not vendored or ported.

## Acceptance criteria

- `request_uri`, `request_uri=`, `site=`, `eql?` and `hash` are ported line for line, and every example of the six describes that needs only those runs with its spec name verbatim; its row is deleted from `packages/addressable/parity.config.ts`.
- `normalize`, `==`, `===` and `origin` are ported with the `normalized_*` readers they call, on a ported `Addressable::IDNA.to_ascii`, or this story is split so that part waits on an IDNA story.
- `tld` is ported on a public_suffix port, or its one row is left with a reason naming that gem.
