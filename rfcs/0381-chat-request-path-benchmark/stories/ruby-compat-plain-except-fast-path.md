---
title: "ruby-compat-plain-except-fast-path"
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
claim: "2026-12-19T22:09:25Z"
assignee: "ruby-compat-plain-except-fast-path"
blocked-by: null
closed-reason: null
---

## Context

packages/ruby-compat/lib/hash.ts except, called on a plain object, goes through the generic path. That is 6% of I18n.t.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- A plain-object receiver takes a direct copy that skips the excluded keys.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
