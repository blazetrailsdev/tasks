---
title: "Chat's message actions partial: form and tag helper cost"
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

`form_with` is 2.6%, `button` 1.3% and `tag_string` 2.1%, almost all of it in chat's `messages/_actions` partial, which is 3.4% (3 ms per post) and renders once per message. The stories `form-with-and-tag-helper-cost` and `button-default-label-translation-cost` (RFC 0404) are done; this is what is left.

- `packages/actionview/lib/helpers/form-helper.ts` (`formWith`, `button`), against `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb`
- `packages/actionview/lib/helpers/tag-helper.ts` (`tagString`), against `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tag_helper.rb`

## Acceptance criteria

- [ ] The functions under `messages/_actions` are ranked, and any work Rails does not do is converged
- [ ] The site's share of a `PASS=cable CPU_PROF=1` profile, or a named micro-benchmark, is quoted before and after
- [ ] Behavior is unchanged, and any code that exists only for speed carries its `@perf` receipt
