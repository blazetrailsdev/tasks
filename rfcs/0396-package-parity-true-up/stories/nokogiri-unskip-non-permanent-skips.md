---
title: "nokogiri: un-skip 29 non-permanent skipped tests"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: nokogiri-tests
packages:
  - "nokogiri"
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
  - nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset
  - nokogiri-xml-document-subset-version-dup-surface
  - nokogiri-xml-document-url-encoding-from-c-doc
  - nokogiri-xml-node-parse-in-context
  - nokogiri-xml-document-to-html-writes-nothing
  - html5-document-extends-xml-document-chain
deps-rfc: []
est-loc: 435
priority: null
pr: trails#11629
claim: "2026-12-20T18:05:25Z"
assignee: "nokogiri-unskip-non-permanent-skips"
blocked-by: "22 skips wait on the dep stories; trails#11629 shipped 7 of 29"
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package nokogiri` on `3d2c9df2a7`).

- `xml/test_document.rb → packages/nokogiri/test/xml/test-document.test.ts:`
  - L380: strict parsing empty doc should raise exception
  - L402: document with initial space
  - L418: create element with attributes
  - L447: empty node converted to html is not self closing
  - L458: add child fragment with single node
  - L501: prepend child fragment with single node
  - L639: encoding
  - L645: encoding setter raising
  - L677: document errors
  - L910: remove namespaces
  - L1170: manually adding reference entities
  - L1188: create internal subset on existing subset
  - L1196: create internal subset
  - L1208: replacing internal subset
  - L1221: external subset
  - L1230: create external subset fails with existing subset
  - L1241: create external subset
  - L1256: document ${method}
  - L1264: node ownership after document ${method}
  - L1274: document ${method} shallow copy
  - L1394: #dup returns the expected class
  - L1400: #clone returns the expected class
  - L1442: supports moving nodes across documents
  - L1451: raises an exception when assigning a non-element node as the root
- `html5/test_api.rb → packages/nokogiri/test/html5/test-api.test.ts:`
  - L117: parse noscript as text in head
  - L138: parse noscript as text in body
  - L158: parse noscript fragment as text
  - L253: fragment with annotation xml context
  - L325: parse in context of foreign namespace

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package nokogiri` shows no non-permanent skips in these files.
