---
title: "addressable: port the remaining pure-Ruby idna_spec examples now that to_unicode is ported"
status: draft
updated: 2026-12-19
rfc: "0300-addressable"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11585 ported `IDNA.to_unicode` and the punycode decoder (`vendor/addressable/addressable-2.10.0/lib/addressable/idna/pure.rb:260,4740`), so the pure-Ruby `idna_spec.rb` examples that test them are now portable, but 15 still sit in the `NOT_CALLED` unported entry for "when using the pure-Ruby implementation" in `packages/addressable/parity.config.ts`:

- `idna_spec.rb:731-758` shared examples "matching display-changing characters" / "matching what a host name can't have" (`DISPLAY_CHANGING`, `NOT_STD3`).
- `idna_spec.rb:773-930` pure-only examples: nameprep tables, bidi tables D.1/D.2, Punycode digit decoding, RFC 3492 sample encodes, empty-string / 256-char / longest-label encodes, decode-what-it-encodes, delimiter as first digit (`idna_spec.rb:932`), "should not blow up inside fibers".
- `idna_spec.rb` "should display a URI whose host has a Punycode digit that isn't alphanumeric" needs `Addressable::URI#display_uri` (`lib/addressable/uri.rb`), not ported.

These reach `pure.rb` internals (`punycode_decode`, `punycode_encode`, `NAMEPREP_PROHIBITED`, `RAND_AL_CAT`, `L_CAT`) via `send`; the TS module-level functions would need exposing on `IDNA` the way Rails exposes them (private class methods).

## Acceptance criteria

- [ ] Port each listed example into `packages/addressable/test/idna-spec.test.ts` under its Rails name, fixing source where it fails.
- [ ] Port `URI#display_uri` (uri.rb) with its test, or leave that one example unported with the reason it is not called.
- [ ] Remove every ported name from the pure-Ruby unported entry in `parity.config.ts`; `pnpm parity:test --package addressable` stays 100%.
