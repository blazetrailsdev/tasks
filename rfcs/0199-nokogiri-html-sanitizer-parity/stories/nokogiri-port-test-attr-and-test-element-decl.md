---
title: "Port the rest of test_attr.rb"
status: in-progress
updated: 2026-12-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12009
claim: "2026-12-29T03:45:33Z"
assignee: "nokogiri-port-test-attr-and-test-element-decl"
blocked-by: null
closed-reason: null
---

## Context

`packages/nokogiri/test/xml/test-attr.test.ts` holds 2 of the 18 tests of
`vendor/nokogiri/v1.19.7/test/xml/test_attr.rb`: `line` (`:160`) and `line=`
(`:173`), ported in trails#11945. The other 16 are missing. The file is also
excluded from the test comparison by `packages/nokogiri/parity.config.ts:132`
(`NOT_YET_PORTED`), so neither the 2 ported tests nor the gap is scored.

`test_element_decl.rb` is not part of this story, whatever the id says: RFC 0259
scopes it out permanently (`NOT_CALLED`, `parity.config.ts:140`).

Several cases in `packages/nokogiri/test/xml/attr.trails.test.ts` cover the same
behavior as `test_attr.rb` tests under invented names, among them "keeps an
ampersand that starts no entity" (`test_attr.rb:54`) and "serializes a blank
string and nil differently" (`:63-107`).

## Acceptance criteria

- [ ] Every test of `test_attr.rb` is in `test-attr.test.ts` under its upstream
      name, with upstream's assertions.
- [ ] The `test_attr.rb` row is deleted from `parity.config.ts`, and `parity:test`
      and its assertion ratchet pass.
- [ ] A case in `attr.trails.test.ts` that an upstream test now covers is
      deleted.
- [ ] A test that fails is fixed in the implementation, not skipped.
