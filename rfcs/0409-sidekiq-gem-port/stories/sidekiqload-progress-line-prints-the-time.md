---
title: "sidekiqload's progress line prints the time, not [object Object]"
status: in-progress
updated: 2026-12-29
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["sidekiq"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: sidekiq#16
claim: "2026-12-29T02:45:36Z"
assignee: "sidekiq-parity-closeout-and-publish"
blocked-by: null
closed-reason: null
---

## Context

`bin/sidekiqload.js:89` logs its progress every 100,000 jobs with `${Time.now()}`. The output on
2026-12-28, at sidekiq `ef8d292`, was:

```text
class=LoadWorker: [object Object] Done 300000
```

Upstream interpolates `#{Time.now}` (`vendor/sidekiq/v8.1.8/bin/sidekiqload:75`), which calls
`Time#to_s`. The port's `Time` has `toS` (`packages/date/lib/time.ts:2040` in trails) but a template
literal does not call it.

## Acceptance criteria

- [ ] The progress line prints the time as Ruby's `Time#to_s` does, for example `2026-12-28 03:50:50 +0000`.
- [ ] A search of `lib/` and `bin/` finds no other template literal that interpolates a `Time` directly, or fixes those it finds.
- [ ] A test covers the progress line's format.
