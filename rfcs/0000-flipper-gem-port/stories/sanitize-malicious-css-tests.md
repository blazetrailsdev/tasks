---
title: "sanitize: port the malicious CSS tests"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/test_malicious_css.rb` (312 code lines), the security suite for CSS. Its
fixes in 7.0.1 to 7.0.4 rely on the crass bump.

## Acceptance criteria

- [ ] Every test ported by name, none skipped.
