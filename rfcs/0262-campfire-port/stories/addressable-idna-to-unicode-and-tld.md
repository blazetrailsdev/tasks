---
title: "Addressable: IDNA.to_unicode, display_uri and tld"
status: ready
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - addressable-uri-idna-normalize-origin-and-equality
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Addressable::IDNA.to_ascii` (`packages/addressable/lib/idna/pure.ts`) lands with trails#11378. Do not start this story before that PR has merged.

Paths are under `vendor/addressable/addressable-2.10.0/`.

- `lib/addressable/idna/pure.rb`: `to_unicode`, `punycode_decode`, `punycode_decode_digit`, `punycode_delimiter?` and the nameprep constants they read are unported. `pnpm parity:api --package addressable` reports them missing, and `IDNA_TO_UNICODE_EXAMPLES` in `packages/addressable/parity.config.ts` parks their `spec/addressable/idna_spec.rb` examples.
- Four of the parked examples need only code that trails#11378 ports: bidi tables D.1 and D.2 (`idna_spec.rb:806`, `:822`), and `punycode_encode` of an empty string and up to its 256-character cap (`:873-889`). They wait on `RAND_AL_CAT` and `L_CAT`, public constants in the gem (`pure.rb:107`, `:118`), and `punycode_encode` being reachable on `IDNA`.
- `display_uri` (`lib/addressable/uri.rb:2376-2380`) normalizes the URI and converts its host with `to_unicode`.
- `tld` (`uri.rb:1333-1335`) and `tld=` (`:1341-1344`) call the public_suffix gem, which is neither vendored nor ported.

## Acceptance criteria

- `to_unicode` and `display_uri` are ported, their examples run with their spec names verbatim, and their rows are deleted.
- `RAND_AL_CAT`, `L_CAT` and `punycodeEncode` (`@internal`) are on `IDNA`, and the four examples above run.
- The `tld` rows keep a reason naming public_suffix, unless an operator ruling asks for a port of that gem.
