---
title: "transform-keys-direct-assign"
status: draft
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/hash-utils.ts transformKeys writes into a fresh {} through hashAset. stringifyKeys in buttonTag, htmlOptionsForForm and textFieldTag makes it about 2% of form_with.

This is on the chat bench's room page (RFC 0381), where every message renders reaction-button forms through form_with.

## Acceptance criteria

- A fresh plain result is assigned directly, except for a **proto** key.
- The change carries its @perf receipt, and the touched package's tests pass.
