---
title: "Complete the call-arg descriptor grammar and pin the braced-hash split on both sides"
status: draft
updated: 2026-08-17
rfc: "0332-parity"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`describe_arg` in `packages/parity/lib/api-compare/extract-ruby-api.rb:5829-5871` has no arm for four Ripper node kinds. They fall through to `?`, which makes the comparator skip the whole call site. Counts over `activerecord/lib` when this was filed:

| Ripper node       | count | source form      |
| ----------------- | ----: | ---------------- |
| `:aref`           |   182 | `h[:k]`, `xs[0]` |
| `:regexp_literal` |   130 | `/\A[a-z]/`      |
| `:string_concat`  |    25 | `"a" "b"`        |
| `:args_forward`   |    24 | `...`            |

The other half of this story is done: `extract-ts-api.ts` (`:9093`, `:9104`) gives `hash` for an empty object literal and for one with a computed key, as the Ruby side does.

The `extractor-skew` test pins one vocabulary for both extractors, so both must change in one PR.

## Acceptance criteria

- `:aref` is `aref` on both sides (`ElementAccessExpression` in TypeScript).
- `:regexp_literal` without interpolation is `re:<source>` on both sides.
- `:string_concat` has a descriptor on both sides.
- `:args_forward` sets the existing `splat` flag.
- The PR reports the number of `?` positions over `activerecord/lib` before and after.
- A row that a newly comparable call exposes is converged, or gets its own story. No baseline grows.
