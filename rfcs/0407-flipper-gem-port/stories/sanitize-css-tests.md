---
title: "sanitize: port the CSS tests"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 530
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/test_sanitize_css.rb` (452 code lines) and `test/test_clean_css.rb`
(76).

## Acceptance criteria

- [ ] Both files ported by name and passing.
