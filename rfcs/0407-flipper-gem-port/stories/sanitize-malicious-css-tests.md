---
title: "sanitize: port the malicious CSS tests"
status: done
updated: 2026-12-27
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11963
claim: "2026-12-27T22:18:24Z"
assignee: "sanitize-css-tests"
blocked-by: null
closed-reason: null
---

## Context

`test/test_malicious_css.rb` (312 code lines), the security suite for CSS. Its
fixes in 7.0.1 to 7.0.4 rely on the crass bump.

## Acceptance criteria

- [ ] Every test ported by name, none skipped.
