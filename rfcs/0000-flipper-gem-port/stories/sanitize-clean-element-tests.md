---
title: "sanitize: port the clean_* transformer tests"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 690
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/test_clean_element.rb` (532 code lines), `test_clean_comment.rb` (81),
`test_clean_doctype.rb` (53) and `test_clean_processing_instruction.rb` (24).

## Acceptance criteria

- [ ] All four files ported by name and passing.
