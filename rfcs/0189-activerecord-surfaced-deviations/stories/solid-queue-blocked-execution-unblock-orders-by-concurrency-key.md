---
title: "BlockedExecution.unblock orders expired keys by concurrency_key"
status: draft
updated: 2026-12-05
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["solid-queue"]
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`BlockedExecution.unblock` in `packages/solid-queue/lib/blocked-execution.ts` (`static async unblock`) drops the ordering Rails applies before `distinct.limit`:

```ruby
# vendor/solid_queue/v1.7.2/app/models/solid_queue/blocked_execution.rb:13-18
def unblock(limit)
  SolidQueue.instrument(:release_many_blocked, limit: limit) do |payload|
    expired.order(:concurrency_key).distinct.limit(limit).pluck(:concurrency_key).then do |concurrency_keys|
      payload[:size] = release_many releasable(concurrency_keys)
    end
  end
end
```

The port reads `this.expired().distinct().limit(limit).pluck("concurrency_key")`. With more expired keys than `limit`, which keys get released is arbitrary instead of ordered by key. Found while investigating trails#11129.

## Acceptance criteria

- [ ] `unblock` is `this.expired().order("concurrency_key").distinct().limit(limit).pluck("concurrency_key")`, as at `blocked_execution.rb:15`.
- [ ] `pnpm parity:api:calls` shows no remaining `order` mismatch for `unblock`.
