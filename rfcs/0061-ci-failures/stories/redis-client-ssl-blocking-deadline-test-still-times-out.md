---
title: 'redis-client: the SSL "deadline refuses blocking calls that cannot fit" test still times out in CI'
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`redis-client-ssl-blocking-deadline-test-read-timeout-flake` was closed by trails#11962, and the same failure came back with that fix in place. The Redis Client Tests lane went red on trails#12003 (run 52423883804, job 162166944050, head `ae35303989`). That PR changes only `packages/vite-trails/package.json` and two lockfiles, and the same lane passed on the same head in run 52423426265.

One test of 550 failed: `RedisClient > SSLConnectionTest > deadline refuses blocking calls that cannot fit` (`packages/redis-client/test/redis-client/connection.test.ts:241`), again at its last blocking call, line 259:

    expect(await t.redis.blockingCall(0.1, "BLPOP", "deadline-queue", 0.1)).toBeNull();

    RedisClient::ReadTimeoutError: Waited 0.2 seconds (rediss://127.0.0.1:26379)

It is raised at `packages/redis-client/lib/ruby-connection/buffered-io.ts:316`. The test took 215ms.

trails#11962 made an expired socket timeout poll the sockets once more (`_expireAfter`, `packages/ruby-compat/lib/socket.ts`), so a reply that arrived while the event loop was blocked is seen. It did not add a retry to the lane. The cause of this failure is not known: the reply may have been late, or the TLS read path may still miss one that arrived.

The test and its timings match the gem (`vendor/redis-client/v0.32.0/test/redis_client/connection_test.rb:214-235`), whose suite runs with `--max-retries 1` (`vendor/redis-client/v0.32.0/Rakefile:35`). The trails lane runs `pnpm vitest run --no-file-parallelism packages/redis-client` with no retry.

## Acceptance criteria

- [ ] The cause is identified: the reply was late (runner or Redis server), or it had arrived and the TLS read path did not see it.
- [ ] If the read path missed a reply that had arrived, it is fixed with a regression test over TLS that fails before the fix.
- [ ] If the reply was only late, the lane tolerates it, for example with the gem's one retry, without changing the test's name, assertions or 0.1 second timeouts.
