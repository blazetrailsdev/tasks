---
title: "ruby-compat-update-plain-fast-path"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11591
claim: "2026-12-19T22:09:28Z"
assignee: "ruby-compat-update-plain-fast-path"
blocked-by: null
closed-reason: null
---

## Context

packages/ruby-compat/lib/hash.ts update calls hashAset for every key, which repeats ownMethod(hash, 'set') and Object.isFrozen each time. urlFor's merge(defaultUrlOptions, options) puts it under form_with at about 5%.

This is on the chat bench's room page (RFC 0381), where every message renders reaction-button forms through form_with.

## Acceptance criteria

- Those receiver checks run once per call when no block is given; Hash tests pass.
- The change carries its @perf receipt, and the touched package's tests pass.
