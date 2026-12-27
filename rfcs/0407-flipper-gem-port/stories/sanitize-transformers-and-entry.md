---
title: "sanitize: port Sanitize and the HTML transformers"
status: in-progress
updated: 2026-12-27
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-css"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11921
claim: "2026-12-27T02:59:43Z"
assignee: "sanitize-transformers-and-entry"
blocked-by: null
closed-reason: null
---

## Context

`lib/sanitize.rb` (175 code lines) and
`lib/sanitize/transformers/{clean_cdata,clean_comment,clean_doctype,clean_element,clean_processing_instruction}.rb`
(267 together).

## Acceptance criteria

- [ ] All six files ported.
- [ ] `test/test_parser.rb` (61 code lines) ported and passing.
