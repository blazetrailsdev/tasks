---
title: "sanitize: port the Sanitize and custom-transformer tests"
status: in-progress
updated: 2026-12-29
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 640
priority: null
pr: trails#12010
claim: "2026-12-29T04:45:59Z"
assignee: "sanitize-entry-and-transformer-tests"
blocked-by: null
closed-reason: null
---

## Context

`test/test_sanitize.rb` (311 code lines) and `test/test_transformers.rb`
(327).

## Acceptance criteria

- [ ] Both files ported by name and passing.
