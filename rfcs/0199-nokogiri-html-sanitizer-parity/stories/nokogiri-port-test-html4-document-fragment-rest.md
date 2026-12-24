---
title: "nokogiri-port-test-html4-document-fragment-rest"
status: done
updated: 2026-12-24
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-port-test-html4-document-and-fragment"]
deps-rfc: []
est-loc: 560
priority: null
pr: trails#11823
claim: "2026-12-24T21:44:29Z"
assignee: "nokogiri-port-test-html4-document-fragment-rest"
blocked-by: null
closed-reason: null
---

## Context

Split from `nokogiri-port-test-html4-document-and-fragment` for the LOC ceiling. 4 tests of
`vendor/nokogiri/v1.19.7/test/html4/test_document_fragment.rb` are in
`packages/nokogiri/test/html4/test-document-fragment.test.ts`; the rest are missing.

A port of the whole file, about 560 changed lines and passing under vitest, is commit ae3d11ef99 on the local branch
`nokogiri-port-test-html4-document-and-fragment-rest-wip` (in the shared trails clone, not pushed).
Cherry-pick it onto `main` once the parent PR has merged. `parse in context` is skipped there, waiting for
`Node#parse` (`nokogiri-xml-node-parse-in-context`).

## Acceptance criteria

- Every test of `test_document_fragment.rb` is ported under its name.
- The `/html4/test_document_fragment.rb` row is deleted from `packages/nokogiri/parity.config.ts`, and
  `pnpm parity:changed` passes. Assertions on `String#encoding` are a `PERMANENT-SKIP` or a receipt
  (docs/porting/strings.md), and so is `assert_pattern`.
