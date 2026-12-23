---
title: "sanitize: port Sanitize and the HTML transformers"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-css"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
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
