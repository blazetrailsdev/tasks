---
title: "nokogiri-port-test-html4-document-and-fragment"
status: in-progress
updated: 2026-12-24
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-document-and-fragment"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11806
claim: "2026-12-24T16:16:15Z"
assignee: "nokogiri-html4-document-title-accessors"
blocked-by: null
closed-reason: null
---

## Context

trails#11756 ported `HTML4::Document`, `HTML4::DocumentFragment` and `HTML4::EncodingReader`, with a few of their upstream tests. No story owns the rest:

- `vendor/nokogiri/v1.19.7/test/html4/test_document_fragment.rb`: 4 tests are in `packages/nokogiri/test/html4/test-document-fragment.test.ts`.
- `vendor/nokogiri/v1.19.7/test/html4/test_document.rb`: the empty-string and parse-error tests are in `packages/nokogiri/test/html4/test-document.test.ts`.
- `vendor/nokogiri/v1.19.7/test/html4/test_document_encoding.rb`: not started. `packages/nokogiri/test/html4/document.trails.test.ts` has an ad hoc encoding detection case.

The context arm of `HTML4::DocumentFragment#initialize` (`packages/nokogiri/lib/html4/document-fragment.ts`) parses `<div>input</div>` as a document, because `Node#parse` is not ported. It drops a `<body>` or `<head>` in the input, which Ruby keeps.

## Acceptance criteria

- [ ] The remaining tests of the three files are ported under their names, in `packages/nokogiri/test/html4/`.
- [ ] `title` and `set_metadata_element` tests are left to `nokogiri-html4-document-title-accessors`, `meta_encoding` tests to `nokogiri-html4-document`, and tests of `Node#parse` to `nokogiri-xml-node-parse-in-context`. Each is skipped with a `BLOCKED:` line if its story has not landed.
- [ ] `encoding_with_a_bad_name`, `skips encoding for script tags` and the `emits HTML even when no save options are specified` test pass, or the port is fixed.
- [ ] The ad hoc encoding case in `document.trails.test.ts` is removed once the ported tests cover it.
