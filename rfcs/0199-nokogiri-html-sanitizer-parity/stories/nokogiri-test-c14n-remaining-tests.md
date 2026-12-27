---
title: "nokogiri: port the remaining test_c14n.rb tests"
status: done
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-node-canonicalize-and-description
deps-rfc: []
est-loc: 220
priority: 9
pr: trails#11624
claim: "2026-12-27T02:18:39Z"
assignee: "nokogiri-gumbo-builds-libxml-tree"
blocked-by: null
closed-reason: null
---

## Context

trails#11011 ported `XML::Document#canonicalize` onto `xmlC14NExecute` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:616-700`) and five of the eleven tests in `vendor/nokogiri/v1.19.7/test/xml/test_c14n.rb` (`test_exclude_block_*`, `:37-97`) as `packages/nokogiri/test/xml/test-c14n.test.ts`. It also deleted the file's `NOT_YET_PORTED` row from `scripts/parity/unported-files/nokogiri.ts`, so the six remaining tests now count as missing: `test_3_1` (`:9`), `test_c14n_node` (`:99`), `test_c14n_modes` (`:106`), `test_raise_on_canonicalization_failure` (`:202`), `test_wrong_params` (`:207`) and `test_inclusive_namespaces_converted_with_to_str` (`:216`).

`test_c14n_node` and `test_c14n_modes` call `Node#canonicalize` (`lib/nokogiri/xml/node.rb:1545-1551`), which `nokogiri-node-canonicalize-and-description` ports. `test_inclusive_namespaces_converted_with_to_str` passes objects answering `to_str`; `canonicalize` already reads each entry through `stringValue` (`StringValueCStr`, `xml_document.c:662`).

The rootless-document child walk in `packages/nokogiri/lib/xml/xpath-context.ts` (`LIBXML_TREE.children`) reads libxml2-wasm's private `_ptr` off its document; replace it with a public accessor if a later libxml2-wasm release has one.

## Acceptance criteria

- [ ] The six remaining `test_c14n.rb` tests are ported into `packages/nokogiri/test/xml/test-c14n.test.ts` under their nokogiri names, with the Ruby assertions.
- [ ] `test_c14n_node` and `test_c14n_modes` run against `Node#canonicalize` (dep: `nokogiri-node-canonicalize-and-description`).
- [ ] `pnpm parity:test` shows `xml/test_c14n.rb` fully matched.
