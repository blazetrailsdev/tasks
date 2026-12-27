---
title: "Port the rest of test_attr.rb and test_element_decl.rb"
status: draft
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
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

`packages/nokogiri/test/xml/test-attr.test.ts` holds 2 of the 18 tests of
`vendor/nokogiri/v1.19.7/test/xml/test_attr.rb`: `line` (`:160`) and `line=`
(`:173`), ported in trails#11945. The other 16 are missing. The file is also
excluded from the test comparison by `packages/nokogiri/parity.config.ts:132`
(`NOT_YET_PORTED`), so neither the 2 ported tests nor the gap is scored.

`vendor/nokogiri/v1.19.7/test/xml/test_element_decl.rb` (10 tests) has no trails
file, and is excluded at `parity.config.ts:140` (`NOT_CALLED`). trails#11945
undefined `line` and `line=` on `ElementDecl`
(`lib/nokogiri/xml/element_decl.rb:8-9`), and `test_line` / `test_line=`
(`test_element_decl.rb:39-49`) are the tests for that.

Several cases in `packages/nokogiri/test/xml/attr.trails.test.ts` cover the same
behavior as `test_attr.rb` tests under invented names, among them "keeps an
ampersand that starts no entity" (`test_attr.rb:54`) and "serializes a blank
string and nil differently" (`:63-107`).

## Acceptance criteria

- [ ] Every test of `test_attr.rb` is in `test-attr.test.ts` under its upstream
      name, with upstream's assertions.
- [ ] `test_element_decl.rb` is ported to `test/xml/test-element-decl.test.ts`.
- [ ] Both rows are deleted from `parity.config.ts`, and `parity:test` and its
      assertion ratchet pass.
- [ ] A case in `attr.trails.test.ts` that an upstream test now covers is
      deleted.
- [ ] A test that fails is fixed in the implementation, not skipped.
