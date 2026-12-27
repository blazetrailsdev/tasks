---
title: "sanitize: port the CSS tests"
status: done
updated: 2026-12-27
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 530
priority: null
pr: trails#11963
claim: "2026-12-27T22:18:24Z"
assignee: "sanitize-css-tests"
blocked-by: null
closed-reason: null
---

## Context

`test/test_sanitize_css.rb` (452 code lines) and `test/test_clean_css.rb`
(76).

## Acceptance criteria

- [ ] Both files ported by name and passing.
