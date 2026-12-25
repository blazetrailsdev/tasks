---
title: "redis-client: port the test server manager and add a CI lane"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-tests
packages: [redis-client]
deps: [redis-client-ruby-connection]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

The gem's tests start their own servers (`test/support/{server_manager,servers,client_test_helper}.rb`): one Redis with TLS and a Unix socket, two replicas, three sentinels, and a toxiproxy in front of each. trails has no toxiproxy. `packages/redis/docker-compose.yml` is the nearest precedent for the servers.

## Acceptance criteria

- [ ] One command starts the servers on the ports the Ruby helper uses; CI runs the package against them in its own job.
- [ ] `Toxiproxy[...]` calls in the tests have a small test-support client over toxiproxy's HTTP API, or an npm client; it is a dev dependency only.
- [ ] `ClientTestHelper` is ported: `new_client`, `travel`, `simulate_network_errors`, and the TCP, TLS and Unix configs.
