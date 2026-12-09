---
title: "Converge OutputBuffer#capture's async-block arm to Rails' ensure shape"
status: blocked
updated: 2026-10-19
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#9088
claim: "2026-10-19T18:34:49Z"
assignee: "nokogiri-xpath-evaluator-behind-searchable-css"
blocked-by: "owner decision: buffers.rb:72-79 capture is sync begin/yield/ensure; a TSE cache block awaits a nested render (writeFragmentFor, cache_helper.rb:292-295) and the compiled template writes through the shared _ob, so a one-arm capture restores @raw_buffer before the awaited writes land. Converging needs either a per-capture output buffer threaded into the compiled block or ratifying the then-arm as @inventedArm then — PERMANENT; repo owner to pick."
closed-reason: null
---

## Context

`OutputBuffer#capture` (`vendor/rails/v8.0.2/actionview/lib/action_view/buffers.rb:72-79`) is a single begin/yield/html_safe/ensure block. trails#9055 gave `packages/actionview/src/buffers.ts` `capture` an extra arm: when the block returns a thenable, `capture` returns a Promise and keeps `_raw` swapped until it settles. `CacheHelper#writeFragmentFor` (`cache_helper.rb:292-295`) depends on that arm, because a TSE `cache` block awaits a nested `render`. While the capture is pending, any other write to the same buffer lands inside it.

The operator ruled (2026-12-08) for the per-capture buffer: each async block captures into its own output buffer, threaded into the compiled block. The `then` arm is not ratified.

## Acceptance criteria

- Converge `capture` to Rails' one-arm shape, with each async block capturing into its own buffer so a concurrent render cannot interleave (operator ruling, 2026-12-08). The `@inventedArm if` / `then — CONVERGEABLE` receipts naming this story are deleted, not made PERMANENT.
- "render cached outer partial with cached inner partial" (`log_subscriber_test.rb:216-235`) keeps passing.
