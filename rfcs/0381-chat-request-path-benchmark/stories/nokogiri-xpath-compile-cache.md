---
title: "nokogiri-xpath-compile-cache"
status: in-progress
updated: 2026-12-19
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11588
claim: "2026-12-19T22:09:12Z"
assignee: "nokogiri-xpath-compile-cache"
blocked-by: null
closed-reason: null
---

## Context

packages/nokogiri/lib/xml/xpath/evaluator.ts evaluate parses the XPath expression again on every call. That is 2% of a chat page.

Measured on the chat bench (RFC 0381): AWS c7i.4xlarge, 15 users. With all the request-path changes together, web CPU per request fell from 174 ms to about 135 ms; Rails is at 57 ms.

## Acceptance criteria

- Compiled expressions are cached in a bounded Map (1024 entries).
- The change carries its @perf or @noRailsEquivalent receipt, and the touched package's tests pass.
