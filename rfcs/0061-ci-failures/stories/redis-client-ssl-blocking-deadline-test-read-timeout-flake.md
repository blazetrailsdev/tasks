---
title: 'redis-client: "deadline refuses blocking calls that cannot fit" times out over SSL in CI'
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

The Redis Client Tests lane went red on trails#11856 (run 51829880895, job 160241844356, head `6d49d7df56`), a PR that does not touch `packages/redis-client`. The same lane passed on the same head in run 51831886603.

One test failed, in the SSL connection suite: "deadline refuses blocking calls that cannot fit" (`packages/redis-client/test/redis-client/connection.test.ts:241`), at its last blocking call, line 259:

    expect(await t.redis.blockingCall(0.1, "BLPOP", "deadline-queue", 0.1)).toBeNull();

    RedisClient::ReadTimeoutError: Waited 0.2 seconds (rediss://127.0.0.1:26379)

raised by `fillBuffer` (`packages/redis-client/lib/ruby-connection/buffered-io.ts:303`). The same test passed in 111ms in another connection suite of that run.

The test and its timings match the gem (`vendor/redis-client/v0.32.0/test/redis_client/connection_test.rb:214-235`, line 232). The 0.2 seconds is the 0.1 blocking timeout plus `config.read_timeout` (`vendor/redis-client/v0.32.0/lib/redis_client/connection_mixin.rb:142-150`), and `DEFAULT_TIMEOUT` is 0.1 in both (`vendor/redis-client/v0.32.0/test/support/client_test_helper.rb:110`, `packages/redis-client/test/support/client-test-helper.ts:16`). So the nil reply to `BLPOP` has 100ms to arrive after Redis times the command out.

The gem allows for this kind of failure: its suite runs with `--max-retries 1` (`vendor/redis-client/v0.32.0/Rakefile:35`). The trails lane runs `pnpm vitest run --no-file-parallelism packages/redis-client` with no retry (`.github/workflows/ci.yml:2134`).

The cause is not known. Ruled out so far: over plain TCP, `BasicSocket#waitReadable` (`packages/ruby-compat/lib/socket.ts:201`) does not report a timeout when the reply arrives while the event loop is blocked past the timeout. That was tried with the block in a timer, an immediate and a socket callback, on Node 26.13.0. The same was not tried over TLS, which is where the failure happened: the wait is on the socket under the `SSLSocket`.

## Acceptance criteria

- [ ] The cause is identified: either the reply was late (runner or Redis server), or it had arrived and the TLS read path did not see it. Repeating the SSL suite's test under CPU load is a starting point.
- [ ] If the read path missed a reply that had arrived, it is fixed in `packages/redis-client/lib/` or `packages/ruby-compat/lib/` with a regression test that fails before the fix.
- [ ] If the reply was only late, the lane tolerates it, for example with the gem's one retry, without changing the test's name, its assertions or the gem's 0.1 second timeouts in the test body.
- [ ] The test passes 200 repeated runs over SSL under CPU load.
