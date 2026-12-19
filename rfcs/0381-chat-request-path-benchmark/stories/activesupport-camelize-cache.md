---
title: "activesupport-camelize-cache"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11590
claim: "2026-12-19T22:09:20Z"
assignee: "activesupport-camelize-cache"
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/inflector.ts camelize recomputes its regex pipeline on every call; reading attribute and I18n keys makes it hot. Add a cache that defineAcronymRegexPatterns in inflections.ts resets.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- camelize results are cached per term and per lower/upper, and the cache is cleared when the inflections change.
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
