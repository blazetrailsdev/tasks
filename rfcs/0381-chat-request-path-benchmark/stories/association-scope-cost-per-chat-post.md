---
title: "Association scopes: building cost per chat post"
status: in-progress
updated: 2026-12-30
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12053
claim: "2026-12-30T01:15:36Z"
assignee: "association-scope-cost-per-chat-post"
blocked-by: null
closed-reason: null
---

## Context

Measured by the chat bench's cable pass (`CPU_PROF=1`, 100 sockets, 100 posts; trails `49f7e94eb6`, c7i.4xlarge, 2026-12-29). Shares are of the web core's busy time while posts were handled, 93 ms per post. The profiler raises CPU, so read them as shares.

`Association#scope` is 4.3% (4 ms per post), and `AssociationScope#scope` under it is 2.5%. Posting a message builds the same few association scopes on every request.

- `packages/activerecord/lib/associations/association.ts:115` (`scope`) and `:132` (`associationScope`), against `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/association.rb:107` and `:302`
- `packages/activerecord/lib/associations/association-scope.ts`, against `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/association_scope.rb:21`

## Acceptance criteria

- [ ] The work under `Association#scope` is compared with Rails' methods line by line, and any extra copy, clone or merge is converged
- [ ] The site's share of a `PASS=cable CPU_PROF=1` profile, or a named micro-benchmark, is quoted before and after
- [ ] Behavior is unchanged, and any code that exists only for speed carries its `@perf` receipt
