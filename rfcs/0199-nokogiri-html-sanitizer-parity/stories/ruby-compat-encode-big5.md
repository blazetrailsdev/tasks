---
title: "ruby-compat: String#encode transcodes UTF-8 to and from Big5"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11157
claim: "2026-12-05T12:24:21Z"
assignee: "live-include-module-sites-after-module-super-conversion"
blocked-by: null
closed-reason: null
---

## Context

`test_serialization_encoding` (`vendor/nokogiri/v1.19.7/test/html5/test_api.rb:110-127`) serializes an HTML5 document with `doc.serialize(encoding: "Big5")` and re-parses it. `HTML5::Node#write_to` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/node.rb:65-66`, ported in `packages/nokogiri/lib/html5/node.ts`) now encodes through ruby-compat's `encode` (`packages/ruby-compat/lib/string/encode.ts`), which has no UTF-8 → Big5 converter and raises `Encoding::ConverterNotFoundError` "code converter not found (UTF-8 to Big5)". The US-ASCII half of the test works. The test is parked in `packages/nokogiri/test/html5/test-api.test.ts` under `BLOCKED: ruby-compat-encode-big5`.

## Notes

WHATWG's `TextDecoder("big5")` decodes Big5-HKSCS, a superset of the Big5 table MRI's `enc/trans/big5.trans` uses; a reverse table built from it maps code points Ruby's Big5 cannot hold. Build the encoder from MRI's table (or filter the WHATWG one to it) so `fallback` fires on the same characters.

## Acceptance criteria

- [ ] ruby-compat's `encode` transcodes UTF-8 to Big5 (and `HTML5.readAndEncode` reads Big5 bytes back), with `fallback` called for characters Big5 cannot hold, as MRI's transcoder does (`vendor/ruby/v3.3.11/transcode.c`).
- [ ] `serialization encoding` in `packages/nokogiri/test/html5/test-api.test.ts` runs un-skipped.
