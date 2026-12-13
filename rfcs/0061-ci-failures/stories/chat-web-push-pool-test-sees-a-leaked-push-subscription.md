---
title: "Chat Tests: WebPush::PoolTest sees one push subscription too many"
status: done
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11401
claim: "2026-12-13T18:20:52Z"
assignee: "chat-web-push-pool-test-sees-a-leaked-push-subscription"
blocked-by: null
closed-reason: null
---

## Context

The Chat Tests lane fails in `examples/chat/test/lib/web-push/pool.test.ts`, identically in two runs on trails#11396 (jobs 151133807324 and 151134034090), a PR that changes only release tooling and docs:

- line 74, "every notification carries its subscriber's unread room count as the badge": expected `[0, 1, 2]`, got `[0, 0, 1, 2]`.
- line 96, "queueing counts unread rooms per batch, not per subscription": expected `[2, 4]` subscriptions, got `[3, 5]`.

Both see exactly one `push_subscriptions` row more than `examples/chat/test/fixtures/push/subscriptions.yml` holds, for a user with no unread rooms. The lane was skipped on the `main` runs checked (49125459272, 49125420768, 49117466406), so `main` being green does not show it passing. #11396 edits a workflow file, which makes every lane run.

Cause, reproduced: `packages/trailties/lib/test-help.ts` loaded `active_job/test_case` before it included `TestFixtures` into `ActiveSupport::TestCase` (since trails#11389). `ActiveJob::TestHelper#before_setup`'s `super` was seated on `ActionCable::TestHelper`, which turbo had already included, so chat's `ActiveJob::TestCase` subclasses loaded no fixtures and read the rows earlier files had committed. `user.test.ts:112` fails the same way, with one `sessions` row too many. The extra subscription is the one `Users::PushSubscriptionsControllerForeignWriteTest` commits (`push-subscriptions-controller.test.ts:271-330`).

## Acceptance criteria

- The extra row's origin is confirmed by running the two files in the job's order.
- Every chat test case loads its fixtures, so a row an earlier file committed to a fixture table is cleared first. Tables with no fixtures (`bans`, `active_storage_*`) keep such rows, as they do in Rails.
- `pnpm test` in `examples/chat` passes, with `pool.test.ts` unchanged.
