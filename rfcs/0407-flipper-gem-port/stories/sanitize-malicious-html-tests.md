---
title: "sanitize: port the malicious HTML tests"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["sanitize"]
deps: ["sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 430
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/test_malicious_html.rb` (424 code lines), the security suite for markup.

## Acceptance criteria

- [ ] Every test ported by name, none skipped.
- [ ] A failure caused by how `@blazetrails/nokogiri` parses or serializes is
      fixed there or filed as a blocking story, never parked.
